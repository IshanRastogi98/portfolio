import { z } from "zod";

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

    experience: z.array(
        z.object({
            /* ===== Core Info ===== */
            company: z.string().min(1, "Company name is required"),
            role: z.string().min(1, "Role is required"),
            location: z.string().optional(),

            /* ===== Dates ===== */
            start_date: z.string().min(1, "Start date is required"),
            end_date: z.string().optional(),
            is_current: z.boolean(),

            /* ===== Content ===== */
            description: z.string().min(1, "Description is required"),

            highlights: z.array(
                z.string().min(1, "Highlight cannot be empty")
            ),

            tech_stack: z.array(
                z.string().min(1, "Tech stack item cannot be empty")
            ),

            /* ===== Timeline Support ===== */
            timeline: z.object({
                order: z.number().int(),
                type: z.enum([
                    "internship",
                    "job",
                    "freelance",
                    "research",
                    "other",
                ]),
                label: z.string().min(1, "Timeline label required"),
            }),
        })
        //     eg: 
        //     {
        //          "company": "CDAC",
        //          "role": "Software Engineering Intern",
        //          "location": "India",
        //          "start_date": "2024-06",
        //          "end_date": "2024-08",
        //          "is_current": false,
        //          "description": "Worked on backend services and access control.",
        //          "highlights": [
        //              "Designed secure REST APIs",
        //              "Implemented JWT authentication",
        //              "Optimized MongoDB queries"
        //          ],
        //          "tech_stack": ["Node.js", "MongoDB", "JWT"],
        //          "timeline": {
        //              "order": 1,
        //              "type": "internship",
        //              "label": "Summer 2024"
        //          }
        //     }

    ),
});
