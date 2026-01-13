"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "../SectionHeading";

const TechFootprint = ({ experience }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  // 1. Extract unique tech from experience
  // Sort them alphabetically for a cleaner look
  const tech = Array.from(
    new Set(experience?.flatMap((e) => e.tech_stack) || [])
  ).sort();

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-20 md:py-24"
    >
      {/* Background Decor */}
      <div className="pointer-events-none absolute left-10 bottom-10 w-[200px] h-[200px] bg-purple-600/10 blur-[100px] rounded-full" />

      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <SectionHeading>Tech Footprint</SectionHeading>
          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-lg mx-auto">
            Technologies I have wielded in production environments and
            professional projects.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
          {tech.map((t, i) => (
            <span
              key={t}
              className="
                relative group
                px-4 md:px-6 py-2 md:py-2.5
                rounded-xl
                bg-white/5 hover:bg-white/10
                border border-white/10 hover:border-purple-500/30
                backdrop-blur-md
                text-sm md:text-base font-medium text-gray-300 hover:text-white
                transition-all duration-300 ease-out
                cursor-default
                hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(168,85,247,0.15)]
              "
              style={{ transitionDelay: `${i * 20}ms` }} // Subtle ripple entrance if desired
            >
              {t}
              {/* Internal glow on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </span>
          ))}
        </div>

        {/* CTA / Teaser Button */}
        <div className="relative inline-block group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-20 group-hover:opacity-50 transition duration-500" />

          <Link
            href="/skills"
            className="
              relative flex items-center gap-3
              px-8 py-4
              rounded-full
              bg-[#0b0f15] 
              border border-white/10 group-hover:border-purple-500/50
              text-gray-200 group-hover:text-white
              font-semibold tracking-wide
              transition-all duration-300
            "
          >
            <Sparkles className="w-4 h-4 text-purple-400 group-hover:text-yellow-300 transition-colors" />
            <span>View Full Arsenal</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
            Explore all languages, tools & frameworks
          </p>
        </div>
      </div>
    </section>
  );
};

export default TechFootprint;
