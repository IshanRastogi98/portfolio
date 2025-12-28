import {z} from "zod";

export const SkillsSchema = z.object({
    categories: z.array(
        z.object({
            category: z.string().min(1, "Category name is required"),

            skills: z
                .array(z.string().min(1, "Skill cannot be empty"))
                .min(1, "Each category must have at least one skill"),
        })
    ),
})
