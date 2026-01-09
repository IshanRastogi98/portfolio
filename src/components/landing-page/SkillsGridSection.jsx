"use client";
import { useReveal } from "@/hooks/useReveal";
import React, { useRef } from "react";
import { FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiTypescript,
  SiLinux,
} from "react-icons/si";

const SKILL_GROUPS = [
  {
    title: "Frontend",
    skills: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <SiTypescript />, name: "TypeScript" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <SiFirebase />, name: "Firebase" },
    ],
  },
  {
    title: "AI & Tools",
    skills: [
      { icon: <FaPython />, name: "Python" },
      { icon: <FaGitAlt />, name: "Git & GitHub" },
      { icon: <SiLinux />, name: "Linux" },
    ],
  },
];

const SkillsGridSection = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-28 overflow-x-clip"
    >
      {/* subtle background glow */}
      <div className="pointer-events-none absolute left-0 top-20 w-[380px] h-[380px] rounded-full bg-purple-600/20 blur-[160px]" />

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
          Tech Stack
        </h2>
        <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
          Technologies I use to build reliable, scalable products.
        </p>
      </div>

      {/* grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="
              relative
              rounded-3xl
              bg-white/5 backdrop-blur-xl
              border border-white/10
              p-8
              shadow-[0_25px_60px_rgba(0,0,0,0.35)]
              transition-all duration-300
              hover:border-white/20
            "
          >
            {/* group title */}
            <h3 className="text-lg md:text-xl font-semibold text-white mb-6">
              {group.title}
            </h3>

            {/* skills */}
            <div className="flex flex-col gap-4">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="
                    group flex items-center gap-4
                    rounded-xl
                    bg-white/5
                    border border-white/10
                    px-4 py-3
                    transition-all duration-300
                    hover:bg-white/10
                  "
                >
                  <span
                    className="
                      text-xl text-purple-300
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  >
                    {skill.icon}
                  </span>
                  <span className="text-sm md:text-base text-gray-200">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsGridSection;
