"use client";
import { useReveal } from "@/hooks/useReveal";
import { useRevealChildren } from "@/hooks/useRevealChildren";
import { useRef } from "react";

import SectionHeading from "../SectionHeading";
import { SKILL_GROUPS } from "@/configs/data";


const Card = ({ group }) => {
  const ref = useRef(null);
  useRevealChildren(ref, { stagger: 0.1 });
  return (
    <div
      ref={ref}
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
  );
};
const SkillsGridSection = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  useRevealChildren(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-28 overflow-x-clip"
    >
      {/* subtle background glow */}
      <div className="pointer-events-none absolute left-0 top-20 w-[380px] h-[380px] rounded-full bg-purple-600/20 blur-[160px]" />

      {/* header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <SectionHeading>Tech Stack</SectionHeading>

        <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
          Technologies I use to build reliable, scalable products.
        </p>
      </div>

      {/* grid */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {SKILL_GROUPS.map((group) => (
          <Card key={group.title} group={group} />
        ))}
      </div>
    </section>
  );
};

export default SkillsGridSection;
