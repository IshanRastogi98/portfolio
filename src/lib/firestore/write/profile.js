import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firestore/firestore";
import { ProfileSchema } from "@/schemas/profileSchema";

export async function updateProfile(rawData) {
    const parsed = ProfileSchema.safeParse(rawData);

    if (!parsed.success) {
        const message = parsed.error.issues
            .map((issue) => issue.message)
            .join(", ");

        throw new Error(message);
    }

    const data = parsed.data;

    const ref = doc(db, "portfolio", "profile");

    return await updateDoc(ref, {
        ...data,
        updated_at: serverTimestamp(),
    });
}
