export async function addProject(rawData) {

    const parsed = ProjectSchema.safeParse(rawData)

    if (!parsed.success) {
        const message = parsed.error.issues
            .map(issue => issue.message)
            .join(", ")

        throw new Error(message)
    }

    const data = parsed.data;
    const ref = collection(db, "portfolio", "profile", "projects")

    const docRef = await addDoc(ref, {
        ...data,
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
    });

    // Return the auto-generated ID
    return docRef.id;
}