import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/firestore/firestore";
import {  SkillsSchema } from "@/schemas/skillsSchema";

export async function updateSkills(categories) {
    const parsed = SkillsSchema.safeParse(categories);

    if (!parsed.success) {
        const message = parsed.error.issues
            .map((issue) => issue.message)
            .join(", ");

        throw new Error(message);
    }

    const ref = doc(db, "portfolio", "skills");
    // means portfolio/skills
    await updateDoc(ref, {
        categories: parsed.data,
        updated_at: serverTimestamp(),
    });
}
