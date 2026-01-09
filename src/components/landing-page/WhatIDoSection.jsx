"use client";
import { useReveal } from "@/hooks/useReveal";
import React, { useRef } from "react";
import { FaLayerGroup, FaBrain, FaShieldAlt, FaBolt } from "react-icons/fa";

const FEATURES = [
  {
    icon: <FaLayerGroup />,
    title: "Full-Stack Web Systems",
    desc: "From pixel-perfect frontends to secure, scalable backends built for real users.",
  },
  {
    icon: <FaBrain />,
    title: "AI-Integrated Applications",
    desc: "Practical AI systems using agentic workflows, automation, and intelligent logic.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Auth & Role Systems",
    desc: "JWT, Firebase, RBAC, and admin dashboards designed security-first.",
  },
  {
    icon: <FaBolt />,
    title: "High-Performance UI",
    desc: "Smooth, animated, responsive interfaces with modern frontend architecture.",
  },
];

const WhatIDoSection = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-24 overflow-x-clip"
    >
      {/* Soft ambient background */}
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[160px]" />

      {/* Header */}
      <div className="relative z-10 max-w-3xl mx-auto text-center mb-16">
        <h2
          className="
            text-3xl sm:text-4xl md:text-5xl
            font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
          "
        >
          What I Do
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-400">
          I design, build, and scale production-ready systems — not just demos.
        </p>
      </div>

      {/* Cards */}
      <div
        className="
          relative z-10
          max-w-6xl mx-auto
          grid grid-cols-1 sm:grid-cols-2
          gap-6 md:gap-8
        "
      >
        {FEATURES.map((item, i) => (
          <div
            key={i}
            className="
              group relative
              rounded-3xl
              bg-white/5 backdrop-blur-xl
              border border-white/10
              p-7 md:p-8
              shadow-[0_25px_60px_rgba(0,0,0,0.35)]
              transition-all duration-300 ease-out
              hover:-translate-y-1.5
              hover:border-white/20
            "
          >
            {/* glow on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />

            {/* icon */}
            <div
              className="
                relative z-10
                w-12 h-12 md:w-14 md:h-14
                flex items-center justify-center
                rounded-xl
                bg-white/10
                border border-white/15
                text-purple-300 text-xl md:text-2xl
                mb-6
                transition-transform duration-300
                group-hover:scale-110
              "
            >
              {item.icon}
            </div>

            {/* content */}
            <h3 className="relative z-10 text-lg md:text-xl font-semibold text-white mb-2">
              {item.title}
            </h3>

            <p className="relative z-10 text-sm md:text-base text-gray-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatIDoSection;
