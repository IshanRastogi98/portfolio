import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firestore/firestore";
import { SkillsSchema } from "@/schemas/skillsSchema";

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
    const data = {
        ...parsed.data,
        updated_at: serverTimestamp(),
    };
    const resp = await updateDoc(ref, data);
}
