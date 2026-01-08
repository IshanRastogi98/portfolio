"use server";

import { getServerUser } from "@/lib/auth/getServerUser";
import { adminAuth, adminDb as db } from "@/lib/firebase-admin/firebase-admin";
import { serializeFirestoreDoc } from "@/lib/firestore/firestore";
import { FieldValue, Timestamp } from "firebase-admin/firestore";

const DEV = process.env.NODE_ENV === "development";


/* ================================
   ROLE ASSIGNMENT
================================ */

export async function setUserRole({
    idToken,
    targetUid,
    role,
}) {
    try {
        /* ---------------- AUTH ---------------- */

        if (!idToken || !targetUid || !role) {
            return {
                type: "error",
                message: "Invalid payload",
            };
        }

        const master = await getServerUser({ idToken });

        if (!master._claims.role || master._claims.role !== "master") {
            return {
                type: "error",
                message: "Unauthorized access",
            };
        }

        /* ---------------- VALIDATION ---------------- */
        if (!["admin", "user"].includes(role)) {
            return {
                type: "error",
                message: "Invalid role",
            };
        }

        /* ---------------- ACTION ---------------- */

        await adminAuth.setCustomUserClaims(targetUid, {
            role,
            isAdmin: role === "admin",
            isMaster: false,
        });
        await adminAuth.revokeRefreshTokens(targetUid,
        );
        return {
            type: "success",
            message: "User role updated successfully",
        };
    } catch (error) {
        if (DEV) {
            console.error("[setUserRole]", error);
        }

        return {
            type: "error",
            message: error?.message ?? "Failed to set user role",
        };
    }
}

export async function getAdmins({ idToken }) {
    try {
        const master = await getServerUser({ idToken });

        if (master.role !== "master") {
            return { type: "error", message: "Unauthorized" };
        }

        const list = await adminAuth.listUsers();
        const admins = list.users
            .filter(
                (u) =>
                    u.customClaims?.role === "admin" ||
                    u.customClaims?.role === "master"
            )
            .map((u) => ({
                uid: u.uid,
                displayName: u.displayName ?? u.email?.split("@")[0] ?? "User",
                email: u.email,
                role: u.customClaims?.role ?? "user",
            }));

        return { type: "success", data: serializeFirestoreDoc(admins) };
    } catch (error) {
        if (DEV) console.error("[getAdmins]", error);

        return {
            type: "error",
            message: "Failed to fetch admins",
        };
    }
}

/* ================================
   ADMIN APPLICATION FLOW
================================ */

// const APPLICATION_EXPIRY = 7 * 24 * 60 * 60 * 1000;
const APPLICATION_EXPIRY = 60 * 1000; // 60 seconds

export async function sendApplicationToMaster({
    idToken,
}) {
    try {
        /* ---------------- AUTH ---------------- */

        if (!idToken) {
            throw new Error("Missing authentication token");
        }
        const { uid, email, _claims } = await getServerUser({ idToken: idToken });
        const role = _claims.role
        if (!email) {
            throw new Error("Email not available for user");
        }

        /* ---------------- REFERENCES ---------------- */

        const applicationRef = db
            .collection("admin_applications")
            .doc(uid);

        const snapshot = await applicationRef.get();

        const now = Timestamp.now();
        const expiryAt = Timestamp.fromMillis(
            now.toMillis() + APPLICATION_EXPIRY
        );

        /* ---------------- EXISTING APPLICATION CHECK ---------------- */

        if (snapshot.exists) {
            const existing = snapshot.data();

            // Approved → no re-apply
            if (existing.status === "APPROVED" && role === "admin") {
                return {
                    type: "already-approved",
                    message: "Admin access already granted",
                };
            }

            // Pending & not expired → block re-apply
            if (
                existing.status === "PENDING" &&
                existing.expiryAt.toMillis() > now.toMillis()
            ) {
                return {
                    type: "already-pending",
                    message: "Application already submitted and under review",
                };
            }

            // Expired and not approved → overwrite safely
            if (existing.expiryAt.toMillis() <= now.toMillis() && existing.status !== "APPROVED") {
                await applicationRef.update({
                    status: "PENDING",
                    createdAt: now,
                    approvedAt: null,
                    expiryAt,
                });

                return {
                    type: "reapplied",
                    message:
                        "Previous application expired. New application submitted.",
                };
            }
            // expired and approved but revoked → overwrite safely
            if (existing.expiryAt.toMillis() <= now.toMillis() && existing.status === "APPROVED" && role !== "admin") {
                await applicationRef.update({
                    status: "PENDING",
                    createdAt: now,
                    approvedAt: null,
                    expiryAt,
                });

                return {
                    type: "reapplied",
                    message:
                        "Previous application expired. New application submitted.",
                };
            }
        }


        /* ---------------- CREATE NEW APPLICATION ---------------- */

        await applicationRef.set({
            uid,
            email,
            status: "PENDING",
            createdAt: now,
            approvedAt: null,
            expiryAt,
        });

        return {
            type: "created",
            message: "Admin application submitted successfully",
        };
    } catch (error) {
        if (process.env.NODE_ENV === "development") {
            console.error("sendApplicationToMaster error:", error);
        }

        return {
            type: "error",
            message:
                error?.message ?? "Failed to submit admin application",
        };
    }
}

/* =========================================================
   GET ADMIN APPLICATIONS (MASTER ONLY)
========================================================= */
export async function getAdminApplications({ idToken }) {
    try {
        if (!idToken) {
            return {
                type: "error",
                message: "Missing authentication token",
            };
        }
        const master = await getServerUser({ idToken });
        if (!master._claims.role || master._claims.role !== "master") {
            throw new Error("Unauthorized access");
        }

        const snap = await db
            .collection("admin_applications")
            .orderBy("createdAt", "desc")
            .get();

        const applications = snap.docs.map((doc) => {
            const data = doc.data();

            return {
                uid: data.uid,
                email: data.email,
                status: data.status,
                createdAt: data.createdAt?.toMillis?.() ?? null,
                approvedAt: data.approvedAt?.toMillis?.() ?? null,
                expiryAt: data.expiryAt?.toMillis?.() ?? null,
            };
        });

        return { type: "success", data: serializeFirestoreDoc(applications) };
    } catch (error) {
        if (DEV) {
            console.error("[getAdminApplications]", error);
        }

        return {
            type: "error",
            message: error.message ?? "Failed to fetch admin applications",
        };
    }
}

/* =========================================================
   APPROVE ADMIN APPLICATION (MASTER ONLY)
========================================================= */
export async function approveAdminApplication({ idToken, uid }) {
    try {
        if (!idToken) {
            return {
                type: "error",
                message: "Missing authentication token",
            };
        }
        const master = await getServerUser({ idToken });

        if (!master._claims.role || master._claims.role !== "master") {
            return { type: "error", message: "Unauthorized access" };
        }

        if (!uid) {
            return { type: "error", message: "Invalid user id" };
        }

        const appRef = db.collection("admin_applications").doc(uid);
        const snap = await appRef.get();

        if (!snap.exists) {
            return { type: "error", message: "Application not found" };
        }

        const data = snap.data();

        if (data.status === "APPROVED") {
            return { type: "already-approved" };
        }

        // 1️⃣ Set role claim
        await adminAuth.setCustomUserClaims(uid, {
            role: "admin",
            isAdmin: true,
            isMaster: false,
        });
        await adminAuth.revokeRefreshTokens(uid);

        // 2️⃣ Update application
        await appRef.update({
            status: "APPROVED",
            approvedAt: Timestamp.now(),
        });

        return { type: "approved" };
    } catch (error) {
        if (DEV) {
            console.error("[approveAdminApplication]", error);
        }

        return {
            type: "error",
            message: "Failed to approve admin application",
        };
    }
}

/* =========================================================
   REJECT ADMIN APPLICATION (MASTER ONLY)
========================================================= */
export async function rejectAdminApplication({ idToken, uid }) {
    try {
        if (!idToken) {
            return {
                type: "error",
                message: "Missing authentication token",
            };
        }
        const master = await getServerUser({ idToken });

        if (!master._claims.role || master._claims.role !== "master") {
            return { type: "error", message: "Unauthorized access" };
        }

        if (!uid) {
            return { type: "error", message: "Invalid user id" };
        }

        const appRef = db.collection("admin_applications").doc(uid);
        const snap = await appRef.get();

        if (!snap.exists) {
            return { type: "error", message: "Application not found" };
        }

        const data = snap.data();

        if (data.status === "REJECTED") {
            return { type: "already-rejected" };
        }

        await appRef.update({
            status: "REJECTED",
            approvedAt: null,
        });

        return { type: "rejected" };
    } catch (error) {
        if (DEV) {
            console.error("[rejectAdminApplication]", error);
        }

        return {
            type: "error",
            message: "Failed to reject admin application",
        };
    }
}