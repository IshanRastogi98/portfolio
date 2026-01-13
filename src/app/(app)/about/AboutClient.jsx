"use client";

import AboutHero from "@/components/about/AboutHero";
import IdentityLinks from "@/components/about/IdentityLinks";
import AboutStory from "@/components/about/AboutStory";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import TechFootprint from "@/components/about/TechFootprint";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import JourneySection from "@/components/landing-page/JourneySection";
import LeetCodeSection from "@/components/landing-page/LeetCodeSection";

const AboutClient = ({ data: profileData }) => {
  const [profile, setProfile] = useState(profileData ?? null);
  const [loading, setLoading] = useState(false);

  const extractUsername = (url) => {
    try {
      return url.split("leetcode.com/")[1].replace("/", "");
    } catch {
      return null;
    }
  };
  const leetcodeLink = profile?.additional_links?.find(
    (l) => l.platform.toLowerCase() === "leetcode"
  );
  const username = leetcodeLink
    ? extractUsername(leetcodeLink.url)
    : "ishan_rastogi__";

  // const fetchProfile = async () => {
  //   try {
  //     const data = await getProfile();
  //     setProfile(data);
  //   } catch (e) {
  //     console.error(e);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchProfile();
  // }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0f15] flex items-center justify-center text-white">
        Loading…
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white overflow-clip">
      <Navbar />

      {/* ===== Ambient background blobs ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-purple-400 rounded-full blur-[2px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-indigo-400 rounded-full blur-[2px] opacity-30 animate-bounce" />
      </div>
      {/* atmospheric blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple-700/25 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-10 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl" />

      {/* ===== HERO ===== */}
      <AboutHero profile={profile} />

      {/* ===== EXPERIENCE ===== */}
      {/* <ExperienceTimeline experience={profile.experience ?? MOCK_EXPERIENCE} /> */}
      <JourneySection
        id="main-content"
        experienceData={profile?.experience ?? MOCK_EXPERIENCE}
      />

      {/* ===== LEETCODE ===== */}
      {/* <LeetCodeSection username={username} /> */}

      {/* ===== STORY ===== */}
      <AboutStory markdown={profile.about_generated_md} />

      {/* ===== TECH ===== */}
      <TechFootprint experience={profile.experience} />

      {/* ===== LINKS ===== */}
      <IdentityLinks profile={profile} />

      <Footer
        links={{
          linked_in: profile.linked_in,
          git_hub: profile.git_hub,
          insta_url: profile.insta_url,
        }}
      />
    </div>
  );
};

export default AboutClient;
const MOCK_EXPERIENCE = [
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
];
