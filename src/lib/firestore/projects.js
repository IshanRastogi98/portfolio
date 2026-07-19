import { collection, onSnapshot, query, orderBy, getDocs } from "firebase/firestore"
import { db, serializeFirestoreDoc } from "./firestore"

export function listenToProjects(
    onData,
    onError = undefined
) {
    const q = query(
        collection(db, "portfolio", "profile", "projects")
        ,
        orderBy("created_at", "desc")
    )

    return onSnapshot(
        q,
        (snapshot) => {
            const projects = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            onData(projects)
        },
        (error) => {
            console.error("Projects listener error:", error)
            onError?.(error)
        }
    )
}

export async function getProjects() {
    const q = query(
        collection(db, "portfolio", "profile", "projects")
        ,
        orderBy("created_at", "desc")
    )
    const snap = await getDocs(q)
    const visibleProjects = snap.docs.filter(doc => doc.data().status === "published");
    const projects = visibleProjects.map(doc => ({
        id: doc.id,
        ...serializeFirestoreDoc(doc.data())
    }))
    return projects
}
export async function getAllProjects() {
    const q = query(
        collection(db, "portfolio", "profile", "projects")
        ,
        orderBy("created_at", "desc")
    )
    const snap = await getDocs(q)
    const projects = snap.docs.map(doc => ({
        id: doc.id,
        ...serializeFirestoreDoc(doc.data())
    }))
    return projects
}
