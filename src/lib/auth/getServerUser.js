import "server-only"
import { adminAuth } from "../firebase-admin/firebase-admin";
import { cookies } from "next/headers";


/**
 * Verifies Firebase ID token and returns
 * a trusted server-side user object
 */
export async function getServerUser({ idToken }) {
    if (!idToken) {
        throw new Error("Authentication required");
    }

    // 🔐 Verify token (cryptographically)
    const decoded = await adminAuth.verifyIdToken(idToken);

    const role =
        decoded.role === "admin" || decoded.role === "master"
            ? decoded.role
            : "user";

    return {
        uid: decoded.uid,
        email: decoded.email ?? null,
        emailVerified: decoded.email_verified ?? false,
        role,

        // convenience flags
        isAdmin: role === "admin" || role === "master",
        isMaster: role === "master",

        // raw token data (optional, for debugging)
        _claims: decoded,
    };
}

