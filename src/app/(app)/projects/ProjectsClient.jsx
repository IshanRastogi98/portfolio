"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProjectTile from "@/components/projects/ProjectTile";
import ProjectFocus from "@/components/projects/ProjectFocus";

export default function ProjectsClient({ projects = [] }) {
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

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white">
      <Navbar />

      <section className="relative w-full px-6 md:px-12 py-28 overflow-x-clip">
        {/* Soft ambient background */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[160px]" />

        <div className="max-w-3xl mx-auto text-center mb-20">
          <h1
            className="
            text-3xl sm:text-4xl md:text-5xl leading-16
            font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
          "
          >
            My Work
          </h1>
          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg">
            A few projects that represent how I design and engineer real
            systems.
          </p>
        </div>
        {/* GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((project) => (
            <ProjectTile
              key={project.id}
              project={project}
              onOpen={() => setActive(project)}
              isDimmed={active && active.id !== project.id}
            />
          ))}
        </motion.div>
      </section>
      {/* EXPANDED VIEW */}
      <AnimatePresence>
        {active && (
          <ProjectFocus project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
