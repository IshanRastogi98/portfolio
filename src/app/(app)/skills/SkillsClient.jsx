// "use client";
// import React from "react";
// import Navbar from "../../../components/Navbar";
// import SkillCard from "../../../components/SkillCard";

// const SkillsClient = ({ skills }) => {
//   return (
//     <div className="min-h-screen bg-gray-900 text-white">
//       <Navbar />

//       <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-purple-700/40 blur-3xl rounded-full -translate-x-1/3 -translate-y-1/3"></div>
//       <section
//         className="
//           w-full min-h-screen relative flex items-center justify-center
//           overflow-hidden px-6 py-24 md:py-32
//         "
//       >
//         {/* Glow Backgrounds */}
//         <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

//         {/* Glass Card */}
//         <div
//           className="
//             relative z-10 max-w-5xl w-full p-8 sm:p-10 md:p-14
//             rounded-3xl bg-white/10 backdrop-blur-2xl
//             border border-white/20 shadow-2xl
//           "
//         >
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-purple-200 mb-12 drop-shadow-lg text-center">
//             My Skills
//           </h1>

//           {/* SKILL GRID */}
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//             {console.log(skills)}
//             {skills.categories?.map((skill) => (
//               <SkillCard
//                 key={skill.category}
//                 title={skill.category}
//                 skills={skill.skills}
//               />
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default SkillsClient;
"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SkillBadge from "@/components/skills/SkillBadge";

// --- SUB-COMPONENTS ---

const CategoryCard = ({ categoryData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="flex flex-col gap-6"
    >
      {/* Category Header */}
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          {categoryData.category}
        </h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-purple-500/50 to-transparent" />
      </div>

      {/* Skills Grid - BENTO STYLE */}
      <div className="sm:grid flex flex-wrap sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {categoryData.skills.map((skill, idx) => (
          <SkillBadge
            key={`${categoryData.category}-${skill}-${idx}`}
            skill={skill}
            index={idx}
          />
        ))}
      </div>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---

export default function SkillsClient({ skills }) {
  // Pass your Zod-validated data prop here (renamed to skills for clarity)

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white selection:bg-purple-500/30">
      <Navbar />

      <section className="relative w-full px-6 md:px-12 py-28 overflow-hidden">
        {/* Ambient Background (Same as Projects) */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[180px]" />

        {/* Floating Background Particles (Decoration) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-10 w-2 h-2 bg-purple-400 rounded-full blur-[2px] opacity-40 animate-pulse" />
          <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-indigo-400 rounded-full blur-[2px] opacity-30 animate-bounce" />
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-24 relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="
                text-4xl sm:text-5xl md:text-6xl 
                font-extrabold tracking-tight 
                text-transparent bg-clip-text 
                bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
                mb-6
              "
            >
              Tech Arsenal
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
            >
              The tools, languages, and frameworks I use to bring imagination to
              life.
            </motion.p>
          </div>

          {/* Categories Layout */}
          <div className="flex flex-col gap-20 relative z-10">
            {skills.categories.map((cat, index) => (
              <CategoryCard key={index} categoryData={cat} />
            ))}
          </div>

          {/* Bottom CTA (Optional) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-32 text-center p-8 border border-white/5 rounded-2xl bg-white/[0.02] backdrop-blur-sm"
          >
            <p className="text-gray-400">Don't see a specific technology?</p>
            <p className="text-white mt-2 font-medium">
              I'm a fast learner. Let's discuss your stack.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
