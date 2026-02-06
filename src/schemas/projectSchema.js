import { z } from "zod"
export const projectIdValidationSchema = z.string().min(1, "Invalid Project Id")

export const ProjectSchema = z.object({
    slug: z
        .string()
        .regex(/^[a-z0-9-]+$/, "Slug must be URL-safe"),

    title: z.string().min(1),

    short_description: z
        .string()
        .min(30)
        .max(120),

    description: z
        .string()
        .min(100)
        .max(2000),

    technologies: z
        .array(z.string())
        .min(1),

    tags: z.array(z.string()).default([]),

    cover_image: z.url(),

    gallery: z.array(z.url()).default([]).optional(),

    git_repo: z.url(),

    live_demo: z.url().nullable(),

    featured: z.boolean().default(false),

    featured_order: z.number().int().nullable(),

    color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .nullable(),

    status: z.enum(["draft", "published"]),

    createdAt: z.number(),
    updatedAt: z.number(),
})
