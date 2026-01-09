"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { useReveal } from "@/hooks/useReveal";
import { useRevealChildren } from "@/hooks/useRevealChildren";

const PROJECTS = [
  {
    title: "Paper Trading Platform",
    desc: "Real-time order simulation platform with secure authentication and role-based access.",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    image: "/projects/trading.webp",
    href: "/projects",
  },
  {
    title: "Admin Dashboard System",
    desc: "Scalable admin panel with RBAC, analytics views, and secure data operations.",
    tech: ["Next.js", "Firebase", "Tailwind", "RBAC"],
    image: "/projects/dashboard.webp",
    href: "/projects",
  },
  {
    title: "AI Workflow Engine",
    desc: "Agentic AI pipelines for controlled generation, preview, and user-approved persistence.",
    tech: ["Python", "LangGraph", "LLMs"],
    image: "/projects/ai.webp",
    href: "/projects",
  },
];

const Card = ({ project, i }) => {
  return (
    <div
      key={i}
      className={`
              group relative
              grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12
              items-center w-full md:justify-between md:items-stretch
              ${i % 2 !== 0 ? "md:flex md:flex-row-reverse" : ""}
            `}
    >
      {/* image */}
      <div className="relative rounded-3xl grow shrink basis-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="
                  w-full h-full object-cover
                  scale-105 group-hover:scale-110
                  transition-transform duration-700
                "
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* content */}
      <div
        className="
                relative grow shrink basis-0
                rounded-3xl
                bg-white/5 backdrop-blur-xl
                border border-white/10
                p-8 md:p-10
                shadow-[0_25px_60px_rgba(0,0,0,0.35)]
                transition-all duration-300
                group-hover:border-white/20
              "
      >
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">
          {project.desc}
        </p>

        {/* tech stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="
                      text-xs md:text-sm
                      px-3 py-1 rounded-full
                      bg-white/10 border border-white/10
                    "
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={project.href}
          className="
                  inline-flex items-center gap-3
                  text-purple-300 font-medium
                  group-hover:text-purple-200
                  transition-colors
                "
        >
          View Project
          <FaArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

const FeaturedProjectsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  useRevealChildren(cardsRef);

  useReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-28 overflow-x-clip"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute right-10 top-0 w-[420px] h-[420px] rounded-full bg-indigo-600/20 blur-[160px]" />

      {/* header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h2
          className="
            text-3xl sm:text-4xl md:text-5xl
            font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
          "
        >
          Selected Work
        </h2>
        <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
          A few projects that represent how I design and engineer real systems.
        </p>
      </div>

      {/* projects */}
      <div ref={cardsRef} className="max-w-6xl mx-auto flex flex-col gap-20">
        {PROJECTS.map((project, i) => (
          <Card key={i} project={project} i={i} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
