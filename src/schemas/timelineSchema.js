import z from "zod";

export const TimelineSchema = z.object({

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

    is_part_of_journey: z.boolean().default(true),

    is_part_of_experience: z.boolean().default(true),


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
            'member',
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





