import { z } from "zod"
export const projectIdValidationSchema = z.string().min(1, "Invalid Project Id")

export const ProjectSchema = z.object({
    title: z.string().min(1, "Title is required"),

    short_description: z
        .string()
        .max(50, "Short description max 50 characters"),

    description: z
        .string()
        .max(300, "Description max 300 characters"),

    technologies: z
        .array(z.string())
        .min(1, "At least one technology is required"),

    tags: z.array(z.string()),

    git_repo: z.string().url("Invalid GitHub repo URL"),

    live_demo: z.string().url().nullable(),

    color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/, "Invalid hex colour"),
})
