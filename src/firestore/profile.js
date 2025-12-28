import { doc, getDoc } from "firebase/firestore"
import { db, serializeFirestoreDoc } from "./firestore"

export async function getProfile() {
    const ref = doc(db, "portfolio", "profile")
    const snap = await getDoc(ref)

    if (!snap.exists()) {
        throw new Error("Profile document does not exist")
    }

    return serializeFirestoreDoc(snap.data())
}



