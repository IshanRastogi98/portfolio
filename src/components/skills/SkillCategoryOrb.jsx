"use client";
import React from "react";
import { motion } from "framer-motion";

export default function SkillCategoryOrb({ category, onOpen, isDimmed }) {
  const { category: title, skills } = category;

  return (
    <motion.button
      layoutId={`skill-${title}`}
      onClick={onOpen}
      className={`
        relative w-64 h-64 rounded-full
        bg-white/5 border border-white/10
        backdrop-blur-xl
        flex items-center justify-center
        transition-opacity
        ${isDimmed ? "opacity-30" : "opacity-100"}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Orbit ring */}
      <div className="absolute inset-0 rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />

      {/* Category title */}
      <motion.h3
        layoutId={`skill-title-${title}`}
        className="text-lg font-semibold text-center px-6"
      >
        {title}
      </motion.h3>

      {/* Orbiting skills */}
      <div className="absolute inset-0 pointer-events-none">
        {skills.slice(0, 6).map((skill, i) => {
          const angle = (360 / skills.length) * i;
          return (
            <span
              key={skill}
              className="absolute text-[10px] px-2 py-1 rounded-full bg-white/10"
              style={{
                top: "50%",
                left: "50%",
                transform: `
                  rotate(${angle}deg)
                  translate(110px)
                  rotate(-${angle}deg)
                `,
              }}
            >
              {skill}
            </span>
          );
        })}
      </div>
    </motion.button>
  );
}
