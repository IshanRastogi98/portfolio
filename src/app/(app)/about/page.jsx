import AboutClient from "./AboutClient";
import { getProfile } from "@/lib/firestore/profile";

export default async function AboutPage() {
  const data = await getProfile(); // direct fetch

  return (
    <AboutClient
      data={{
        ...data,
        additional_links: [
          { platform: "LeetCode", url: "https://leetcode.com/ishan_rastogi__" },
          {
            platform: "Codeforces",
            url: "https://codeforces.com/profile/ishan",
          },
          { platform: "Resume (PDF)", url: "/resume.pdf" },
          { platform: "Blog", url: "https://blog.ishan.dev" },
        ],
        experience: [
          {
            company: "Nebula AI Solutions",
            role: "AI Application Engineer Intern",
            location: "Remote",
            start_date: "2024-09",
            end_date: "Present",
            is_current: true,
            description:
              "Building agentic workflows and integrating LLMs into enterprise web applications.",
            highlights: [
              "Developed a RAG-based chatbot using LangChain and Pinecone",
              "Integrated OpenAI Assistants API with a Next.js frontend",
              "Reduced token usage costs by 30% through prompt engineering optimization",
            ],
            tech_stack: ["Python", "Next.js", "LangChain", "PostgreSQL"],
            timeline: {
              order: 1,
              type: "internship",
              label: "Fall 2024",
            },
          },
          {
            company: "CDAC",
            role: "Software Engineering Intern",
            location: "Noida, India",
            start_date: "2024-06",
            end_date: "2024-08",
            is_current: false,
            description:
              "Worked on backend services and access control for government digital infrastructure.",
            highlights: [
              "Designed secure REST APIs handling 10k+ requests/day",
              "Implemented Role-Based Access Control (RBAC) using JWT",
              "Optimized MongoDB aggregation pipelines, reducing query time by 40%",
            ],
            tech_stack: ["Node.js", "MongoDB", "Express", "Redis"],
            timeline: {
              order: 2,
              type: "internship",
              label: "Summer 2024",
            },
          },
          {
            company: "Freelance",
            role: "Full Stack Developer",
            location: "Remote",
            start_date: "2023-12",
            end_date: "2024-05",
            is_current: false,
            description:
              "Delivered custom web solutions for small businesses and startups.",
            highlights: [
              "Built a custom e-commerce dashboard using React and TailwindCSS",
              "Migrated a legacy PHP site to a modern MERN stack architecture",
              "Achieved 100/100 Lighthouse performance scores on deployed sites",
            ],
            tech_stack: ["React", "Firebase", "Stripe API", "Tailwind"],
            timeline: {
              order: 3,
              type: "freelance",
              label: "Early 2024",
            },
          },
          {
            company: "GDSC IIIT Bhopal",
            role: "Technical Lead",
            location: "Bhopal, India",
            start_date: "2023-08",
            end_date: "2024-04",
            is_current: false,
            description:
              "Leading the technical team and organizing workshops for the student community.",
            highlights: [
              "Conducted workshops on Git, GitHub, and Open Source",
              "Mentored 50+ students during the Hacktoberfest event",
              "Developed the official club website using Next.js",
            ],
            tech_stack: ["Community Building", "Git", "JavaScript"],
            timeline: {
              order: 4,
              type: "leadership",
              label: "2023 - 2024",
            },
          },
        ],
      }}
    />
  );
}
