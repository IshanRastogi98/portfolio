"use server";

import { getServerUser } from "@/lib/auth/getServerUser";
import { adminAuth, adminDb as db } from "@/lib/firebase-admin/firebase-admin";
import { serializeFirestoreDoc } from "@/lib/firestore/firestore";
import { addProject } from "@/lib/firestore/write/projects";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import crypto from "crypto";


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
        // await adminAuth.revokeRefreshTokens(uid);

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
        if (!uid) {
            return { type: "error", message: "Invalid user id" };
        }

        const master = await getServerUser({ idToken });
        if (!master._claims.role || master._claims.role !== "master") {
            return { type: "error", message: "Unauthorized access" };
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

// /* =========================================================
//    GENERATE THE CLOUDINARY SIGNATURE
// ========================================================= */

export async function getCloudinarySignature({ idToken, type = "default" }) {
    try {
        // 1️⃣ Authentication check
        if (!idToken) {
            return {
                type: "error",
                message: "Missing authentication token",
            };
        }
        // 2️⃣ Verify token with Firebase Admin
        const decoded = await adminAuth.verifyIdToken(idToken);

        // 3️⃣ Authorization (role check)
        if (!decoded.role || decoded.role !== "master") {
            return {
                type: "error",
                message: "Unauthorized access",
            };
        }

        // 4️⃣ Generate timestamp
        const timestamp = Math.floor(Date.now() / 1000);

        // 5️⃣ Params to sign (MUST match upload params)
        let upload_preset = "portfolio_default";
        if (type === "profile") {
            upload_preset = "portfolio_display_picture";
        } else if (type === "project_cover") {
            upload_preset = "project_cover_picture";
        } else if (type === "project_gallery") {
            upload_preset = "project_gallery_picture";
        }
        const paramsToSign = {
            timestamp,
            upload_preset,
        };

        // 6️⃣ Generate signature
        const signature = crypto
            .createHash("sha1")
            .update(
                Object.entries(paramsToSign)
                    .sort()
                    .map(([key, value]) => `${key}=${value}`)
                    .join("&") + process.env.CLOUDINARY_API_SECRET
            )
            .digest("hex");

        // 7️⃣ Return safe data only
        return {
            type: "success",
            timestamp,
            signature,
            apiKey: process.env.CLOUDINARY_API_KEY,
            cloudName: process.env.CLOUDINARY_CLOUD_NAME,
            upload_preset,
        };
    } catch (error) {
        if (DEV) {
            console.error("[getCloudinarySignature]", error);
        }

        return {
            type: "error",
            message: "Failed to generate upload signature",
        };
    }
}








// /* =========================================================
//    CREATE PROJECT
// ========================================================= */
// export async function createProjectAction({ idToken, data }) {
//     try {
//         if (!idToken) {
//             return { type: "error", message: "Missing authentication token" };
//         }

//         const user = await getServerUser({ idToken });

//         if (!user?._claims?.role || user._claims.role !== "admin") {
//             return { type: "error", message: "Unauthorized access" };
//         }

//         const projectId = await addProject(data);

//         return {
//             type: "created",
//             projectId,
//         };
//     } catch (error) {
//         if (DEV) {
//             console.error("[createProjectAction]", error);
//         }

//         return {
//             type: "error",
//             message: error.message || "Failed to create project",
//         };
//     }
// }

// /* =========================================================
//    UPDATE PROJECT
// ========================================================= */
// export async function updateProjectAction({ idToken, data }) {
//     try {
//         if (!idToken) {
//             return { type: "error", message: "Missing authentication token" };
//         }

//         const user = await getServerUser({ idToken });

//         if (!user?._claims?.role || user._claims.role !== "admin") {
//             return { type: "error", message: "Unauthorized access" };
//         }

//         await updateProject(data);

//         return {
//             type: "updated",
//         };
//     } catch (error) {
//         if (DEV) {
//             console.error("[updateProjectAction]", error);
//         }

//         return {
//             type: "error",
//             message: error.message || "Failed to update project",
//         };
//     }
// }


// /* =========================================================
//    DELETE PROJECT
// ========================================================= */
// export async function deleteProjectAction({ idToken, projectId }) {
//     try {
//         if (!idToken) {
//             return { type: "error", message: "Missing authentication token" };
//         }

//         const user = await getServerUser({ idToken });

//         if (!user?._claims?.role || user._claims.role !== "admin") {
//             return { type: "error", message: "Unauthorized access" };
//         }

//         if (!projectId) {
//             return { type: "error", message: "Invalid project id" };
//         }

//         await deleteProject(projectId);

//         return {
//             type: "deleted",
//         };
//     } catch (error) {
//         if (DEV) {
//             console.error("[deleteProjectAction]", error);
//         }

//         return {
//             type: "error",
//             message: error.message || "Failed to delete project",
//         };
//     }
// }

/* =========================================================
   DELETE CLOUDINARY IMAGE
========================================================= */
export async function deleteCloudinaryImage({ idToken, public_id }) {
    try {
        if (!idToken) {
            return { type: "error", message: "Missing authentication token" };
        }

        const decoded = await adminAuth.verifyIdToken(idToken);
        if (!decoded.role || !["admin", "master"].includes(decoded.role)) {
            return { type: "error", message: "Unauthorized access" };
        }

        if (!public_id) {
            return { type: "error", message: "Missing public_id" };
        }

        const timestamp = Math.floor(Date.now() / 1000);

        const paramsToSign = {
            public_id,
            timestamp,
        };

        const signature = crypto
            .createHash("sha1")
            .update(
                Object.entries(paramsToSign)
                    .sort()
                    .map(([key, value]) => `${key}=${value}`)
                    .join("&") + process.env.CLOUDINARY_API_SECRET
            )
            .digest("hex");

        const formData = new FormData();
        formData.append("public_id", public_id);
        formData.append("api_key", process.env.CLOUDINARY_API_KEY);
        formData.append("timestamp", timestamp);
        formData.append("signature", signature);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/destroy`, {
            method: "POST",
            body: formData,
        });

        const data = await res.json();

        if (data.result !== "ok") {
            if (data.result === "not found") {
                return { type: "success", message: "Image not found, considered deleted" };
            }
            throw new Error(data.error?.message || "Failed to delete from Cloudinary");
        }

        return { type: "success", message: "Image deleted" };
    } catch (error) {
        if (DEV) {
            console.error("[deleteCloudinaryImage]", error);
        }
        return {
            type: "error",
            message: error.message || "Failed to delete image",
        };
    }
}
