"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import {
  canUseTilt,
  handleBoxParallaxTilt,
  handleBoxTilt,
  handleMobilePressIn,
  handleMobilePressOut,
  resetParallaxTilt,
  resetTilt,
} from "@/helpers/cardTiltHandler";
import Footer from "../../components/Footer";
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import { getProfile } from "@/lib/firestore/profile";
import WhatIDoSection from "@/components/landing-page/WhatIDoSection";
import FeaturedProjectsSection from "@/components/landing-page/FeaturedProjectsSection";
import SkillsGridSection from "@/components/landing-page/SkillsGridSection";
import JourneySection from "@/components/landing-page/JourneySection";
import PhilosophySection from "@/components/landing-page/PhilosophySection";
import LottieBlobWithPicture from "@/components/LottieBlobWithPicture";
import { ScrollSection } from "@/components/ScrollSection";
import SectionHeading from "@/components/SectionHeading";
import LeetCodeSection from "@/components/landing-page/LeetCodeSection";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";

const page = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const boxRef = useRef(null);

  // ------- SKILL LIST ARRAY --------
  const marqueeSkills = [
    { icon: <FaReact />, label: "React" },
    { icon: <SiNextdotjs />, label: "Next.js" },
    { icon: <SiJavascript />, label: "JavaScript" },
    { icon: <SiTailwindcss />, label: "TailwindCSS" },
    { icon: <FaNodeJs />, label: "Node.js" },
    { icon: <SiExpress />, label: "Express" },
    { icon: <SiMongodb />, label: "MongoDB" },
    { icon: <FaPython />, label: "Python" },
  ];

  const fetchProfile = async () => {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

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

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white">
      <Navbar />

      {/* Decorative blurred blobs (pointer-events-none so they don't capture touches) */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-2xl opacity-70"></div>
      <div className="pointer-events-none absolute top-10 right-8 w-48 h-48 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-2xl opacity-60"></div>
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-pink-600/18 blur-2xl opacity-50"></div>

      <section
        id="hero"
        className="w-full relative min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-12 py-12 items-center"
      >
        {/* ========== LEFT: Text content ========== */}
        <div className="z-20 flex flex-col gap-4 md:gap-6 px-2 md:px-8">
          <div className="flex items-center gap-3 text-sm md:text-base text-gray-300 font-light -mb-3">
            <span>Hello</span>
            <span className="text-purple-400 font-medium">I am</span>
          </div>

          {/* Name - large, responsive */}
          <div className="font-extrabold leading-tight">
            <div className="text-[clamp(2.25rem,4.8vw,5.5rem)] md:text-[clamp(3rem,5.2vw,6.5rem)] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
              ISHAN
            </div>
            <div className="text-[clamp(2.25rem,4.8vw,5.5rem)] md:text-[clamp(3rem,5.2vw,6.5rem)] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
              RASTOGI
            </div>
          </div>

          {/* Tagline */}
          <p className="mt-2 text-[0.95rem] md:text-lg text-gray-300 max-w-xl">
            Full-Stack Developer • MERN • Agentic AI • B.Tech CSE @ IIIT Bhopal
          </p>

          {/* Short micro-bio */}
          <p className="text-sm md:text-base text-gray-400 max-w-xl leading-relaxed">
            I build scalable web apps and intelligent systems — focused on clean
            frontends, robust backends, and practical ML/RL integrations. I love
            transforming ideas into shipping products.
          </p>

          {/* Optional small CTA / skill chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "React",
              "Node.js",
              "MongoDB",
              "Express",
              "TypeScript",
              "Agentic AI",
            ].map((s) => (
              <span
                key={s}
                className="text-xs md:text-sm px-3 py-1 rounded-full bg-white/6 backdrop-blur-sm border border-white/6"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* ========== RIGHT: Lottie blob + Display picture overlay ========== */}
        <div className="relative z-10 flex justify-center items-center py-6 md:py-12">
          {/* container to size the lottie and dp consistently */}
          <LottieBlobWithPicture
            className="w-[460px] h-[460px]"
            dpClassName="w-64 h-64"
          />
        </div>
      </section>

      {/* ====== SKILLS MARQUEE ====== */}
      <div className="relative marquee-wrapper overflow-hidden w-full my-12">
        <div className="marquee flex gap-6">
          {marqueeSkills.concat(marqueeSkills).map((skill, index) => (
            <div
              key={index}
              className="
          flex items-center gap-2 px-5 py-2
          bg-white/5 border border-white/10 backdrop-blur-xl
          rounded-full shadow-md shadow-black/20 hover:bg-white/10 transition-colors
        "
            >
              <span className="text-xl md:text-2xl">{skill.icon}</span>
              <span className="text-gray-200">{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Optional fade edges like TradingView */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0b0f15] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0b0f15] to-transparent"></div>
      </div>

      {/* colour transition layer */}
      {/* <div className="relative w-full pointer-events-none h-4">
        <div
          className="z-50 backdrop-blur-sm
      absolute inset-x-0 -top-1 h-10
      bg-linear-to-b
      from-[#0b0f15]/90
      via-45%
      to-transparent
    "
        />
      </div> */}

      <ScrollSection index={1} type="erect" options={{ end: 0.33 }}>
        <WhatIDoSection />
      </ScrollSection>

      <ScrollSection index={2} type="soft" containerType="full-width-cardless">
        <FeaturedProjectsSection />
      </ScrollSection>

      {/* leetcode */}
      <ScrollSection
        index={1}
        type="flat"
        containerType="full-width-cardless"
        options={{ end: 0.33 }}
      >
        <LeetCodeSection username={username} />
      </ScrollSection>

      {/* entry transitioned */}
      <SkillsGridSection />

      {/* entry has beading transition */}
      {/* <JourneySection /> */}
      <ExperienceTimeline
        experienceData={
          profile?.experience ?? [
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
          ]
        }
      />

      {/* streaming effect wordwise/linewise */}
      <PhilosophySection />

      {/* Final CTAs */}
      <section
        className="
    relative 
    min-h-[calc(100vh-80px)]
    flex items-center justify-center text-center
    bg-cover bg-center bg-no-repeat
    bg-fixed sm:bg-scroll
    px-4
  "
        style={{ backgroundImage: "url('/hero-bg.webp')" }}
      >
        {/* Soft atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40 backdrop-blur-sm" />

        {/* Subtle ambient glow (reduced intensity) */}
        <div className="absolute w-56 h-56 md:w-80 md:h-80 bg-indigo-600/30 blur-[120px] rounded-full bottom-8 right-8" />
        <div className="absolute w-48 h-48 bg-purple-600/20 blur-[100px] rounded-full top-12 left-12" />

        {/* Glass CTA Card */}
        <div
          ref={boxRef}
          onMouseMove={(e) =>
            canUseTilt() && handleBoxParallaxTilt(e, boxRef, 0.6, 6)
          }
          onMouseLeave={() => canUseTilt() && resetParallaxTilt(boxRef)}
          onTouchStart={() => !canUseTilt() && handleMobilePressIn(boxRef)}
          onTouchEnd={() => !canUseTilt() && handleMobilePressOut(boxRef)}
          onTouchCancel={() => !canUseTilt() && handleMobilePressOut(boxRef)}
          style={{
            perspective: "1400px",
            transformStyle: "preserve-3d",
          }}
          className="
      relative z-10 
      w-full max-w-xl sm:max-w-2xl md:max-w-3xl
      p-7 sm:p-10 md:p-12
      rounded-3xl
      bg-white/10 backdrop-blur-2xl
      border border-white/20
      shadow-[0_30px_80px_rgba(0,0,0,0.45)]
      transition-transform duration-200 ease-out
    "
        >
          {/* Inner highlight */}
          <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 pointer-events-none" />

          {/* Heading */}
          <SectionHeading className="mb-4" props={{ "data-depth": "14" }}>
            Let’s Connect
          </SectionHeading>

          {/* Subtext */}
          <p
            data-depth="9"
            className="
        text-base sm:text-lg md:text-xl
        text-slate-200/90
        mb-8 sm:mb-12
        leading-relaxed
      "
          >
            I’d be glad to hear from{" "}
            <span className="text-purple-300 font-semibold">you</span>
          </p>

          {/* CTA Buttons */}
          <div
            data-depth="18"
            style={{ transformStyle: "preserve-3d" }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          >
            {/* Primary CTA – LinkedIn */}
            <Link
              href={profile?.linked_in || "https://linkedin.com"}
              className="
          group inline-flex items-center gap-3
          px-7 py-4 sm:px-9
          rounded-full
          bg-gradient-to-r from-blue-500 to-indigo-500
          text-white font-semibold
          shadow-[0_10px_30px_rgba(59,130,246,0.35)]
          transition-all duration-300 ease-out
          hover:shadow-[0_15px_45px_rgba(59,130,246,0.55)]
          hover:-translate-y-0.5
        "
            >
              View Profile
              <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
                <FaLinkedin />
              </span>
            </Link>

            {/* Secondary CTA – GitHub */}
            <Link
              href={profile?.git_hub || "https://github.com"}
              className="
          group inline-flex items-center gap-3
          px-7 py-3.5 sm:px-9
          rounded-full
          bg-white/10 backdrop-blur-md
          border border-white/25
          text-white font-semibold
          shadow-[0_10px_30px_rgba(0,0,0,0.35)]
          transition-all duration-300 ease-out
          hover:bg-white/20
          hover:-translate-y-0.5
        "
            >
              View Work
              <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
                <FaGithub />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer
        links={{
          linked_in: profile?.linked_in
            ? profile.linked_in
            : "https://linkedin.com",
          git_hub: profile?.git_hub ? profile.git_hub : "https://github.com",
          insta_url: profile?.insta_url
            ? profile.insta_url
            : "https://instagram.com",
        }}
      />
    </div>
  );
};

export default page;
