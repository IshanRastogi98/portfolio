export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export const seoConfig = {
    /* ======================================================
       SITE-LEVEL CONSTANTS
    ====================================================== */
    site: {
        name: "Ishan Rastogi",
        profession: "Full Stack Developer",
        tagline: "Building scalable, performant, modern web applications",
        domain: baseUrl,
        email: "ishanrastogi987654321@gmail.com",
        locale: "en_IN",
        language: "en",
        themeColor: "#0f172a",
    },

    /* ======================================================
       GLOBAL DEFAULT METADATA (BASELINE SEO)
    ====================================================== */
    global: {
        metadataBase: new URL(baseUrl),

        title: {
            default: "Ishan Rastogi | Full Stack Developer Portfolio",
            template: "%s | Ishan Rastogi",
        },

        description:
            "Official portfolio of Ishan Rastogi, a Full Stack Developer specializing in React, Next.js, Node.js, MongoDB, and scalable web architectures.",

        applicationName: "Ishan Rastogi's Portfolio",

        referrer: "origin-when-cross-origin",

        creator: "Ishan Rastogi",
        publisher: "Ishan Rastogi",

        category: "technology",

        keywords: [
            "Ishan Rastogi",
            "Ishan Rastogi Portfolio",
            "Ishan Rastogi Full Stack Developer",
            "Ishan Rastogi Software Engineer",
            "Ishan Rastogi Web Developer",
            "Ishan Rastogi React Developer",
            "Ishan Rastogi Next.js Developer",
            "Ishan Rastogi Node.js Developer",
            "Ishan Rastogi JavaScript Developer",
            "Ishan Rastogi Frontend Developer",
            "Ishan Rastogi Backend Developer",
            "Ishan Rastogi MERN Stack",
            "Ishan Rastogi Web Applications",
            "Ishan Rastogi Software Projects",
            "Full Stack Developer",
            "Software Engineer",
            "Web Developer Portfolio",
            "React Developer",
            "Next.js Developer",
            "Node.js Developer",
            "JavaScript Engineer",
            "Frontend Developer",
            "Backend Developer",
            "MERN Stack",
            "Web Applications",
            "Software Projects",
        ],

        alternates: {
            canonical: baseUrl,
            languages: {
                "en-IN": baseUrl,
                "en-US": baseUrl,
                "x-default": baseUrl,
            },
        },

        robots: {
            index: true,
            follow: true,
            nocache: false,
            googleBot: {
                index: true,
                follow: true,
                noimageindex: false,
                "max-snippet": -1,
                "max-image-preview": "large",
                "max-video-preview": -1,
            },
        },

        openGraph: {
            type: "website",
            siteName: "Ishan Rastogi's Portfolio",
            locale: "en_IN",
            url: baseUrl,
            title: "Ishan Rastogi | Full Stack Developer",
            description:
                "Explore projects, skills, and experience of Ishan Rastogi — Full Stack Developer.",
            images: [
                {
                    url: "https://res.cloudinary.com/dtlb0anet/image/upload/f_auto,q_auto:best,w_1200,h_630,c_fill,g_auto/v1784203510/mtuwys7q4tf93aoixe8n.webp",
                    width: 1200,
                    height: 630,
                    alt: "Ishan Rastogi Portfolio",
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            site: "@Ishan_Rastogi__",
            creator: "@Ishan_Rastogi__",
            title: "Ishan Rastogi | Full Stack Developer",
            description:
                "Portfolio, projects, and technical skills of Ishan Rastogi.",
            images: ["https://res.cloudinary.com/dtlb0anet/image/upload/f_auto,q_auto:best,w_1200,h_630,c_fill,g_auto/v1784203510/mtuwys7q4tf93aoixe8n.webp"],
        },

        icons: {
            icon: [
                { url: "/favicon.ico" },
                { url: "/icon0.svg", type: "image/svg+xml" }
            ],
            apple: [
                { url: "/apple-icon.png", sizes: "180x180" }
            ]
        },


        manifest: "/manifest.webmanifest",
    },

    /* ======================================================
       ROUTE-LEVEL METADATA (HIGHLY TARGETED SEO)
    ====================================================== */
    routes: {
        "/": {
            title: "Ishan Rastogi | Full Stack Developer",
            description:
                "Welcome to the portfolio of Ishan Rastogi. Discover projects, skills, experience, and ways to connect.",
            keywords: [
                "Developer Portfolio",
                "Full Stack Portfolio",
                "Software Engineer Portfolio",
            ],
            openGraph: {
                type: "website",
                siteName: "Ishan Rastogi's Portfolio",
                locale: "en_IN",
                url: `${baseUrl}/`,
                title: "Ishan Rastogi | Full Stack Developer",
                description:
                    "Welcome to the portfolio of Ishan Rastogi. Discover projects, skills, experience, and ways to connect.",
                images: [
                    {
                        url: `${baseUrl}/og-default.webp`,
                        width: 1200,
                        height: 630,
                        alt: "Ishan Rastogi Portfolio",
                    },
                ],
            },
            alternates: {
                canonical: `${baseUrl}/`,
            },
        },

        "/about": {
            title: "About Me",
            description:
                "Detailed background of Ishan Rastogi, including education, experience, and technical journey.",
            keywords: [
                "About Full Stack Developer",
                "Developer Background",
                "Software Engineer Experience",
            ],
            alternates: {
                canonical: `${baseUrl}/about`,
            },
        },

        "/projects": {
            title: "Projects",
            description:
                "A curated list of real-world projects built by Ishan Rastogi using React, Next.js, Node.js, MongoDB, and more.",
            keywords: [
                "Web Development Projects",
                "React Projects",
                "Next.js Projects",
                "Full Stack Case Studies",
            ],
            openGraph: {
                type: "website",
                url: `${baseUrl}/projects`,
            },
            alternates: {
                canonical: `${baseUrl}/projects`,
            },
        },

        "/skills": {
            title: "Skills",
            description:
                "Technical skills of Ishan Rastogi including frontend, backend, databases, DevOps tools, and frameworks.",
            keywords: [
                "Developer Skills",
                "Frontend Skills",
                "Backend Skills",
                "Tech Stack",
            ],
            alternates: {
                canonical: `${baseUrl}/skills`,
            },
        },

        "/contact": {
            title: "Contact",
            description:
                "Contact Ishan Rastogi for job opportunities, collaborations, freelance work, or networking.",
            keywords: [
                "Contact Developer",
                "Hire Full Stack Developer",
                "Software Engineer Contact",
            ],
            alternates: {
                canonical: `${baseUrl}/contact`,
            },
        },

        "/auth": {
            title: "Authentication",
            description:
                "Secure authentication gateway for Ishan Rastogi's portfolio.",
            robots: {
                index: false,
                follow: false,
                googleBot: {
                    index: false,
                    follow: false,
                },
            },
        },

        "/_not-found": {
            title: "404 – Page Not Found",
            description:
                "The requested page could not be found. Please navigate back to the homepage.",
            robots: {
                index: false,
                follow: false,
            },
        },


        /* ================= ADMIN (NO-INDEX ZONE) ================= */
        "/admin/dashboard": {
            title: "Admin Dashboard",
            description:
                "Secure administrative dashboard for managing portfolio content, site analytics, and system configurations.",
            robots: {
                index: false,
                follow: false,
                nocache: true,
            },
        },

        "/admin/dashboard/profile": {
            title: "Admin – Profile Management",
            description:
                "Update personal details, professional bio, and social media links for the portfolio.",
            robots: { index: false, follow: false },
        },

        "/admin/dashboard/projects": {
            title: "Admin – Project Management",
            description:
                "Add, edit, or remove projects from the portfolio, including tech stacks and project media.",
            robots: { index: false, follow: false },
        },

        "/admin/dashboard/skills": {
            title: "Admin – Skill Management",
            description:
                "Manage technical competencies, frameworks, and tools displayed on the skills page.",
            robots: { index: false, follow: false },
        },

        "/admin/dashboard/timeline": {
            title: "Admin – Timeline Management",
            description:
                "Curate professional experience, education, and significant career milestones.",
            robots: { index: false, follow: false },
        },

    },
};
