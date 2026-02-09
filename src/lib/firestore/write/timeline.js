import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    updateDoc,
} from "firebase/firestore"
import { db } from "@/lib/firestore/firestore"
import { TimelineSchema } from "@/schemas/timelineSchema"

export async function addTimeline(rawData) {

    const parsed = TimelineSchema.safeParse(rawData)

    if (!parsed.success) {
        const message = parsed.error.issues
            .map(issue => issue.message)
            .join(", ")

        throw new Error(message)
    }

    const data = parsed.data;
    const ref = collection(db, "portfolio", "profile", "timeline")

    const docRef = await addDoc(ref, {
        ...data,
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
    });

    // Return the auto-generated ID
    return docRef.id;
}

export async function updateTimeline(rawData) {
    if (!rawData.id) {
        return await addTimeline(rawData)
    }
    const parsed = TimelineSchema.safeParse(rawData);

    if (!parsed.success) {
        const message = parsed.error.issues
            .map(issue => issue.message)
            .join(", ")

        throw new Error(message);
    }

    const data = parsed.data;
    const timelineId = rawData.id;
    // Remove id from data to avoid overwriting it in the document with the same value or undefined
    delete data.id;

    const timelineRef = doc(
        db,
        "portfolio",
        "profile",
        "timeline",
        timelineId
    );


    await updateDoc(timelineRef, {
        ...data,
        updated_at: serverTimestamp(),
    });

    return timelineId;
}

export async function deleteTimeline(timelineId) {
    if (!timelineId) {
        throw new Error("Timeline ID is required for deletion");
    }

    const ref = doc(db, "portfolio", "profile", "timeline", timelineId)
    await deleteDoc(ref)
}
