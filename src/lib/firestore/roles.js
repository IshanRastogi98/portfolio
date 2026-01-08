import { doc, getDoc } from "firebase/firestore";
import { db } from "./firestore";


export async function getRole(uid) {
    if (!uid) {
        throw new Error("Unauthenticated");
    }
    const ref = doc(db, "roles", uid)
    const snap = await getDoc(ref)

    if (!snap.exists()) {
        throw new Error("No role assigned")
    }

    const { role, active } = snap.data();

    if (!active) {
        throw new Error("Role inactive");
    }

    if (role !== "admin" && role !== "master") {
        throw new Error("Unauthorized");
    }

    return role; // "admin" | "master"
}
