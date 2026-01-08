import { getApps, initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// Converts escaped newlines back to real ones
// Firebase will fail silently without this
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (
    !process.env.FIREBASE_PROJECT_ID ||
    !process.env.FIREBASE_CLIENT_EMAIL ||
    !privateKey
) {
    throw new Error("Firebase Admin env vars are missing");
}

// Prevents re-initialization on hot reload
// Required in Next.js
const app =
    getApps().length === 0
        ? initializeApp({
            // Creates trusted credentials
            // Only valid on server
            credential: cert({
                projectId: process.env.FIREBASE_PROJECT_ID,
                clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                privateKey,
            }),
        })
        : getApps()[0];

// Used to verify user tokens
// Create sessions later
export const adminAuth = getAuth(app);

// Full Firestore access (bypasses rules)
export const adminDb = getFirestore(app);