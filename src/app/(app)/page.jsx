import { getHomeSpecificData, getProfile } from "@/lib/firestore/profile";
import HomeClient from "./HomeClient";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/"];

export const revalidate = 3600;

export default async function HomePage() {
  let data;
  try {
    data = await getHomeSpecificData(); // direct fetch
    if (process.env.NODE_ENV === "development")
      console.log("[Home page data fetch]", Object.keys(data).length !== 0 ? "Success" : "Failed");
    const tech_footprints = Array.from(
      new Set(data?.experience?.flatMap((e) => e.tech_stack) || [])
    ).sort();
    data.tech_footprints = tech_footprints;
  } catch (error) {
    if (process.env.NODE_ENV === "development")
      console.log("[Home page data fetch error]", error);
    // silently suppress
    data = {
      "intro_line": "Full-stack developer experienced in building scalable web applications using React, Next.js, and modern backend systems with a focus on authentication and performance.",
      "display_picture": "https://res.cloudinary.com/dtlb0anet/image/upload/v1770461769/vmqfhh8hk7mh4dkf1ony.webp",
      "insta_url": "https://instagram.com/ishan_rastog__",
      "linked_in": "https://www.linkedin.com/in/ishan-rastogi-303550225",
      "git_hub": "https://github.com/IshanRastogi98",
      "additional_links": [
        {
          "platform": "Leetcode",
          "url": "https://leetcode.com/ishan_rastogi__"
        }
      ],
      "experience": [
        {
          "company": "INSPIRE, IIIT Bhopal",
          "role": "Tech Coordinator",
          "location": "Bhopal, India",
          "start_date": "2024-08",
          "end_date": "",
          "is_current": true,
          "tech_stack": ["Next.js", "React", "Firebase", "Firestore", "Tailwind CSS"],
          "description": "Tech Coordinator for INSPIRE website, responsible for end-to-end development, maintenance, and optimization of the society’s official web platform with a focus on performance, scalability, and user experience.",
          "highlights": [
            "Partnered in the development and maintenance of the club's official web platform using Next.js and React.",
            "Coordinated technical workflows including authentication, database integration, and deployment processes.",
            "Collaborated with core team members to support scalable systems for events, quizzes, and registrations."
          ],
          "is_part_of_experience": true,
          "is_part_of_journey": true,
          "created_at": 1768464747796,
          "updated_at": 1770549784185
        }
      ],
      "featured_projects": [
        {
          "title": "INSPIRE — IIIT Bhopal Official Website",
          "slug": "inspire-iiitb",
          "status": "published",
          "featured": true,
          "featured_order": 1,
          "color": "#e08300",
          "cover_image": {
            "url": "https://inspire-bhopal.vercel.app/og-default.png"
          },
          "short_description": "Official platform for IIITB Inspire initiative to manage events, teams, and student engagement.",
          "live_demo": "https://inspire-bhopal.vercel.app/",
          "git_repo": "",
          "technologies": ["Next.js 16", "React 19", "Firebase", "Firestore", "Tailwind CSS", "Zod", "Framer Motion"],
          "tags": ["Full Stack", "Education", "Auth"],
          "description": "## Overview\nINSPIRE is the official web platform developed for the INSPIRE techno-spiritual club at IIIT Bhopal. The platform supports event hosting, quizzes, registrations, and internal coordination through a secure and scalable system.\n\n## Key Features\n- Secure authentication with role-based access control\n- Event and quiz management with validated submissions\n- Time-bound automated quiz workflows\n- SEO-optimized pages using Next.js metadata and SSR\n- Scalable content and asset management using Firestore and Cloudinary\n\n## Tech Stack\n- Frontend: Next.js 16, React 19, Tailwind CSS, Material UI\n- Backend: Next.js API Routes, Firebase Admin SDK\n- Database: Firestore\n",
          "created_at": 1770458593537,
          "updated_at": 1770458593537
        },
        {
          "title": "Minds ViewMsg",
          "slug": "minds-viewmsg",
          "status": "published",
          "featured": true,
          "featured_order": 2,
          "color": "#3b82f6",
          "cover_image": {
            "url": "https://mindsviewmsg.vercel.app/og-default.png"
          },
          "short_description": "Privacy-first anonymous messaging platform with AI-enhanced capabilities and secure encryption.",
          "live_demo": "https://mindsviewmsg.vercel.app/",
          "git_repo": "https://github.com/IshanRastogi98/mindsviewmsg",
          "technologies": ["Next.js", "TypeScript", "Next Auth.js", "MongoDB", "Google AI SDK", "Zod"],
          "tags": ["Privacy", "AI", "Messaging"],
          "description": "## Overview\nA privacy-centric anonymous messaging platform built with a focus on security and performance.\n\n## Technical Implementation\n- Implemented secure authentication using Next Auth.js with encrypted credential handling via bcrypt.\n- Designed strict server-side validation using Zod to prevent abusive and malformed requests.\n- Optimized backend performance using MongoDB query optimization and LRU caching.\n- Integrated Google AI SDK for intelligent message processing.",
          "created_at": 1770548865831,
          "updated_at": 1770548865831
        }
      ],
      "achievements": [
        {
          "title": "JEE Mains 2024",
          "result": "98.84 Percentile",
          "description": "Achieved a top-tier percentile in one of India's most competitive engineering entrance exams."
        },
        {
          "title": "Academic Excellence",
          "result": "9.60+ CGPA",
          "description": "Maintaining a high academic standing in B.Tech Computer Science and Engineering at IIIT Bhopal."
        }
      ]
    }

  }

  return <HomeClient data={data} />;
}
