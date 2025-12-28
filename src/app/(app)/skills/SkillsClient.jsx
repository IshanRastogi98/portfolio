"use client";
import React from "react";
import Navbar from "../../../components/Navbar";
import SkillCard from "../../../components/SkillCard";

const SkillsClient = ({ skills }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-purple-700/40 blur-3xl rounded-full -translate-x-1/3 -translate-y-1/3"></div>
      <section
        className="
          w-full min-h-screen relative flex items-center justify-center 
          overflow-hidden px-6 py-24 md:py-32
        "
      >
        {/* Glow Backgrounds */}
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        {/* Glass Card */}
        <div
          className="
            relative z-10 max-w-5xl w-full p-8 sm:p-10 md:p-14 
            rounded-3xl bg-white/10 backdrop-blur-2xl 
            border border-white/20 shadow-2xl
          "
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-purple-200 mb-12 drop-shadow-lg text-center">
            My Skills
          </h1>

          {/* SKILL GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {console.log(skills)}
            {skills.categories?.map((skill) => (
              <SkillCard
                key={skill.category}
                title={skill.category}
                skills={skill.skills}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkillsClient;
