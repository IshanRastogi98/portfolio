"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { useReveal } from "@/hooks/useReveal";
import { useRevealChildren } from "@/hooks/useRevealChildren";
import ProjectFocus from "../projects/ProjectFocus";
import { AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: "1", // Optional, but good for react keys
    slug: "paper-trading-platform",
    title: "Paper Trading Platform",
    short_description:
      "Real-time order simulation platform with secure authentication and role-based access.",
    description:
      "A comprehensive financial simulation environment designed for traders to practice strategies without financial risk. The platform features real-time stock data integration, portfolio tracking, and a complex order execution engine. It includes secure JWT-based authentication and role-based access control to differentiate between standard users and admin capabilities, ensuring a secure and realistic trading experience.",
    technologies: ["React", "Node.js", "MongoDB", "JWT"],
    tags: ["FinTech", "Simulation", "Full Stack", "Real-time"],
    cover_image: "https://yourdomain.com/projects/trading.webp",

    git_repo: "https://github.com/yourusername/paper-trading",
    live_demo: "https://paper-trading-demo.vercel.app",
    featured: true,
    featured_order: 1,
    color: "#10b981", // Emerald Green
    status: "published",
    createdAt: 1715421234000,
    updatedAt: 1715421234000,
  },
  {
    id: "2",
    slug: "admin-dashboard-system",
    title: "Admin Dashboard System",
    short_description:
      "Scalable admin panel with RBAC, analytics views, and secure data operations.",
    description:
      "A high-performance administrative interface built for scalability and security. This system centralizes data management with intuitive analytics visualizations and strict Role-Based Access Control (RBAC). It leverages Firebase for real-time data syncing and Tailwind CSS for a responsive, accessible UI. The architecture supports complex data operations, including bulk exports, user management, and audit logging.",
    technologies: ["Next.js", "Firebase", "Tailwind", "RBAC"],
    tags: ["Dashboard", "Management", "SaaS", "Analytics"],
    cover_image: "https://yourdomain.com/projects/dashboard.webp",
    gallery: [],
    git_repo: "https://github.com/yourusername/admin-dashboard",
    live_demo: null,
    featured: false,
    featured_order: null,
    color: "#6366f1", // Indigo
    status: "published",
    createdAt: 1712829234000,
    updatedAt: 1712829234000,
  },
  {
    id: "3",
    slug: "ai-workflow-engine",
    title: "AI Workflow Engine",
    short_description:
      "Agentic AI pipelines for controlled generation, preview, and user-approved persistence.",
    description:
      "An advanced orchestration engine for Large Language Models (LLMs) built using Python and LangGraph. This tool allows users to define agentic pipelines where AI outputs are generated, previewed for quality assurance, and only persisted to the database upon explicit user approval. It solves the problem of hallucination in automated workflows by introducing a 'human-in-the-loop' verification step.",
    technologies: ["Python", "LangGraph", "LLMs", "FastAPI"],
    tags: ["AI", "Automation", "Python", "Machine Learning"],
    cover_image: "https://yourdomain.com/projects/ai.webp",
    gallery: [
      "https://yourdomain.com/projects/ai-flow.webp",
      "https://yourdomain.com/projects/ai-result.webp",
    ],
    git_repo: "https://github.com/yourusername/ai-workflow",
    live_demo: "https://ai-workflow.demo.com",
    featured: true,
    featured_order: 2,
    color: "#f59e0b", // Amber/Orange
    status: "draft",
    createdAt: 1709920234000,
    updatedAt: 1710020234000,
  },
];

const Card = ({ project, i, onOpen, isDimmed }) => {
  return (
    <div
      key={project.slug}
      className={`
        group relative
        grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12
        items-center w-full md:justify-between md:items-stretch
        ${i % 2 !== 0 ? "md:flex md:flex-row-reverse" : ""}
        ${isDimmed ? "opacity-30 pointer-events-none" : "opacity-100"}
      `}
      onClick={onOpen}
    >
      {/* IMAGE */}
      <div className="relative rounded-3xl grow shrink basis-0 overflow-hidden">
        <img
          src={project.cover_image}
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

      {/* CONTENT */}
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
          {project.short_description}
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(project.technologies || []).map((tech) => (
            <span
              key={tech}
              className="
                text-xs md:text-sm
                px-3 py-1 rounded-full
                bg-white/10 border border-white/10
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA (visual only, actual open handled by card click) */}
        <div
          className="
            inline-flex items-center gap-3
            text-purple-300 font-medium
            group-hover:text-purple-200
            transition-colors
          "
        >
          View Project
          <FaArrowRight className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
};

const FeaturedProjectsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);
  useRevealChildren(cardsRef);

  const [active, setActive] = useState(null);
  // Lock body scroll when modal is open
  useEffect(() => {
    if (active) {
      document.body.style.overflow = "clip";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [active]);

  useReveal(sectionRef);
  return (
    <>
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
            text-3xl sm:text-4xl md:text-5xl leading-16
            font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
          "
          >
            Selected Work
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
            A few projects that represent how I design and engineer real
            systems.
          </p>
        </div>

        {/* projects */}
        <div ref={cardsRef} className="max-w-6xl mx-auto flex flex-col gap-20">
          {PROJECTS.map((project, i) => (
            <Card
              key={i}
              project={project}
              onOpen={() => setActive(project)}
              isDimmed={active && active.id !== project.id}
              i={i}
            />
          ))}
        </div>
      </section>
      {/* EXPANDED VIEW */}
      <AnimatePresence>
        {active && (
          <ProjectFocus project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default FeaturedProjectsSection;
