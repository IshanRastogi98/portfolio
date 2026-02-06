import { z } from "zod";

export const ProfileSchema = z.object({

    display_picture: z.url("Invalid display picture URL"),
    display_picture_public_id: z.string().min(1, "Display picture public ID is required"),


    insta_url: z.url("Invalid Instagram URL"),

    linked_in: z.url("Invalid LinkedIn URL"),

    git_hub: z.url("Invalid GitHub URL"),

    additional_links: z.array(
        z.object({
            platform: z.string().min(1, "Platform name is required"),
            url: z.url("Invalid additional link URL"),
        })
    ),

    intro_line: z
        .string()
        .min(1, "About section cannot be empty")
        .max(500, "About section max 500 characters"),

    about_short: z
        .string()
        .min(1, "About section cannot be empty")
        .max(1000, "About section max 1000 characters"),

    about_generated_md: z.string(),

});
