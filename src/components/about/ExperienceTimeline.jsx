"use client";
import { useReveal } from "@/hooks/useReveal";
import React, { useRef } from "react";
import SectionHeading from "../SectionHeading";

// Helper to format dates (e.g., "2024-06" -> "Jun 2024")
const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

const ExperienceCard = ({ item, i }) => {
  const ref = useRef(null);
  useReveal(ref, { fromY: 60, ease: "power3.out" });

  const startDate = formatDate(item.start_date);
  const endDate = item.is_current ? "Present" : formatDate(item.end_date);

  return (
    <div
      ref={ref}
      key={i}
      className={`relative flex flex-col md:flex-row gap-16 ${
        i % 2 === 0 ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Timeline Dot */}
      <div
        className="
          absolute -left-6 md:left-1/2
          -translate-x-1/2
          w-4 h-4
          rounded-full
          bg-purple-400
          shadow-[0_0_20px_rgba(168,85,247,0.8)]
          z-10
          mt-1.5
        "
      />

      {/* Spacer for alternating layout */}
      <div className="hidden md:block md:w-1/2" />

      {/* Card Content */}
      <div
        className="
          relative
          md:w-1/2
          rounded-3xl
          bg-white/5 backdrop-blur-xl
          border border-white/10
          p-7 md:p-8
          shadow-[0_25px_60px_rgba(0,0,0,0.35)]
          group
          hover:border-purple-500/30 transition-colors duration-300
        "
      >
        {/* Header: Date & Type Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs text-purple-300 font-medium tracking-wide">
            {startDate} – {endDate}
          </span>
          <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
            {item.timeline.type}
          </span>
        </div>

        {/* Role & Company */}
        <h3 className="text-lg md:text-xl font-semibold text-white">
          {item.role}
        </h3>
        <p className="text-sm text-gray-400 font-medium mt-1">
          {item.company} <span className="text-gray-600">•</span>{" "}
          {item.location}
        </p>

        {/* Description */}
        <p className="text-sm md:text-base text-gray-300 mt-4 leading-relaxed">
          {item.description}
        </p>

        {/* Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-4 space-y-2">
            {item.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-400">
                <span className="mr-2 mt-1.5 w-1 h-1 rounded-full bg-purple-400 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {/* Tech Stack Tags */}
        {item.tech_stack && item.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-white/5">
            {item.tech_stack.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs px-2.5 py-1 rounded-md bg-purple-900/20 text-purple-200 border border-purple-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ExperienceTimeline = ({ experienceData = [] }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  // Fallback if no data is passed (or use this as the example usage)
  const dataToRender =
    experienceData.length > 0 ? experienceData : MOCK_EXPERIENCE;

  return (
    <section
      ref={sectionRef}
      className="relative w-full pl-4 md:px-12 py-28 mb-10 overflow-x-hidden"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute left-0 bottom-1/3 w-[420px] h-[420px] rounded-full bg-indigo-600/20 blur-[160px]" />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <SectionHeading>Professional Experience</SectionHeading>
        <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
          My professional timeline and key contributions to the industry.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative max-w-5xl mx-auto">
        {/* Vertical Center Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/5 via-white/15 to-white/5" />

        <div className="flex flex-col gap-20 md:gap-24 px-10 py-10">
          {dataToRender.map((item, i) => (
            <ExperienceCard key={i} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;

// --- Mock Data matching your Schema for preview ---
const MOCK_EXPERIENCE = [
  {
    company: "CDAC",
    role: "Software Engineering Intern",
    location: "Noida, India",
    start_date: "2024-06",
    end_date: "2024-08",
    is_current: false,
    description:
      "Collaborated with the R&D team to optimize backend services and implement strict access control protocols for government-grade software.",
    highlights: [
      "Designed secure REST APIs using Node.js/Express",
      "Implemented JWT authentication flows",
      "Optimized MongoDB queries reducing latency by 20%",
    ],
    tech_stack: ["Node.js", "MongoDB", "JWT", "Express"],
    timeline: {
      order: 1,
      type: "internship",
      label: "Summer 2024",
    },
  },
  {
    company: "TechNova Solutions",
    role: "Full Stack Developer",
    location: "Remote",
    start_date: "2024-09",
    is_current: true,
    description:
      "Leading the frontend architecture migration to Next.js 14 while maintaining legacy backend systems.",
    highlights: [
      "Built a component library using Tailwind CSS",
      "Integrated Stripe for payment processing",
    ],
    tech_stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    timeline: {
      order: 2,
      type: "job",
      label: "Current",
    },
  },
];
