import { doc, getDoc } from "firebase/firestore"
import { db, serializeFirestoreDoc } from "./firestore"

export async function getSkills() {
    const ref = doc(db, "portfolio", "skills")
    const snap = await getDoc(ref)

    if (!snap.exists()) {
        throw new Error("Skills document missing")
    }
    
    return serializeFirestoreDoc(snap.data())
}