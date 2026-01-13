"use client";
import { useReveal } from "@/hooks/useReveal";
import React, { useRef } from "react";
import SectionHeading from "../SectionHeading";

const JOURNEY = [
  {
    year: "2024 – Present",
    title: "B.Tech in Computer Science",
    place: "IIIT Bhopal",
    desc: "Building strong fundamentals in computer science while working on real-world projects.",
  },
  {
    year: "2024 – 2025",
    title: "Full-Stack Development",
    place: "MERN & Next.js",
    desc: "Designed and built multiple production-grade web apps with authentication and dashboards.",
  },
  {
    year: "2025 – Present",
    title: "AI & System Design Focus",
    place: "Agentic AI & Backend Systems",
    desc: "Exploring intelligent workflows, automation, and scalable backend architectures.",
  },
];

// Helper to format dates (e.g., "2024-06" -> "Jun 2024")
const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};
const Card = ({ item, i }) => {
  const ref = useRef(null);
  useReveal(ref, { fromY: 60, ease: "power3.out" });
  const startDate = formatDate(item.start_date);
  const endDate = item.is_current ? "Present" : formatDate(item.end_date);

  return (
    <div
      ref={ref}
      key={i}
      className={`relative flex flex-col md:flex-row gap-6 ${
        i % 2 === 0 ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* dot */}
      <div
        className="
                  absolute -left-6 md:left-1/2
                  -translate-x-1/2
                  w-4 h-4
                  rounded-full
                  bg-purple-400
                  shadow-[0_0_20px_rgba(168,85,247,0.8)]
                "
      />

      {/* spacer */}
      <div className="hidden md:block md:w-1/2" />

      {/* card */}
      <div
        className="
                  relative
                  md:w-1/2
                  rounded-3xl
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  p-7 md:p-8
                  shadow-[0_25px_60px_rgba(0,0,0,0.35)]
                "
      >
        <span className="text-xs text-purple-300 font-medium">{item.year}</span>

        <h3 className="mt-2 text-lg md:text-xl font-semibold text-white">
          {item.role}
        </h3>

        <span className="text-xs text-purple-300 font-medium tracking-wide">
          {startDate} – {endDate}
        </span>
        <p className="text-sm md:text-base text-gray-300 mt-4 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};

const JourneySection = ({ experienceData }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-28 mb-10"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute right-0 top-1/3 w-[420px] h-[420px] rounded-full bg-indigo-600/20 blur-[160px]" />

      {/* header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <SectionHeading>My Journey</SectionHeading>
        <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
          A snapshot of my growth as an engineer and problem solver.
        </p>
      </div>

      {/* timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/15" />

        <div className="flex flex-col gap-20 md:gap-16 px-10 py-10">
          {experienceData.map((item, i) => (
            <Card key={i} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
