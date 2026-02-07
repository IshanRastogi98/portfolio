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

    tags: z.array(z.string()).default([]).optional(),

    cover_image: z.object({ url: z.url(), public_id: z.string() }),

    gallery: z.array(z.object({ url: z.url(), public_id: z.string() })).or(z.array([])).optional(),

    git_repo: z.url().or(z.literal("")).optional(),

    live_demo: z.url().or(z.literal("")).optional(),

    featured: z.boolean().default(false),

    featured_order: z.number().int().min(0).default(0).optional(),

    color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .or(z.literal("")).optional(),

    status: z.enum(["draft", "published"]).default("draft"),

})
