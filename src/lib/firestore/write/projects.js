import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore"
import { db } from "@/lib/firestore/firestore"
import { projectIdValidationSchema, ProjectSchema } from "@/schemas/projectSchema"



export async function addProject(rawData) {

    const parsed = ProjectSchema.safeParse(rawData)
    
    if (!parsed.success) {
        const message = parsed.error.issues
            .map(issue => issue.message)
            .join(", ")

        throw new Error(message)
    }

    const data = {
        ...parsed.data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    };
    console.log(data)
    const ref = collection(db, "portfolio", "profile", "projects")

    const docRef = await addDoc(ref, {
        ...data,
    });

    // Return the auto-generated ID
    return docRef.id;
}

export async function updateProject(rawData) {
    if (!rawData.id) {
        return await addProject(rawData)
    }
    const parsed = ProjectSchema.safeParse(rawData);
    const parsedId = projectIdValidationSchema.safeParse(rawData.id)
    if (!parsed.success || !parsedId.success) {
        let message = ""
        if (parsedId.error)
            message += parsedId.error.issues
                .map((issue) => issue.message)
                .join(", ")

        if (parsed.error)
            message += ", " + parsed.error.issues
                .map((issue) => issue.message)
                .join(", ")

        throw new Error(message);
    }

    const data = parsed.data;
    const projectId = parsedId.data
    const projectRef = doc(
        db,
        "portfolio",
        "profile",
        "projects",
        projectId
    );


    await updateDoc(projectRef, {
        ...data,
        live_demo: data.live_demo?.length > 0 ? data.live_demo : null,
        updated_at: serverTimestamp(),
    });
}

export async function deleteProject(rawData) {
    const parsed = projectIdValidationSchema.safeParse(rawData)

    if (!parsed.success) {
        const message = parsed.error.issues
            .map(issue => issue.message)
            .join(", ")

        throw new Error(message)
    }

    const projectId = parsed.data;
    const ref = doc(db, "portfolio", "profile", "projects", projectId)
    await deleteDoc(ref)
}
