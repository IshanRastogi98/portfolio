import { z } from "zod"

export const ProfileSchema = z.object({
    insta_url: z.string().url("Invalid Instagram URL"),

    linked_in: z.string().url("Invalid LinkedIn URL"),

    git_hub: z.string().url("Invalid GitHub URL"),

    additional_links: z.array(
        z.object({
            platform: z.string().min(1, "Platform name is required"),
            url: z.string().url("Invalid additional link URL"),
        })
    ),

    about_short: z
        .string()
        .min(1, "About section cannot be empty")
        .max(1000, "About section max 1000 characters"),

    about_generated_md: z.string(),
})