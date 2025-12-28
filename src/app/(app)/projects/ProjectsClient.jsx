"use client";
import React, { useState } from "react";
import Navbar from "../../../components/Navbar";
import ProjectCard from "../../../components/ProjectCard";
import { AnimatePresence, motion } from "framer-motion";
import ProjectScreenOverlay from "../../../components/ProjectScreenOverlay";

const ProjectsClient = ({ projects }) => {
  const [expandedProject, setExpandedProject] = useState(null);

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
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        {/* Glow Blobs */}

        <div
          className="
            relative z-10 max-w-6xl w-full p-8 sm:p-10 md:p-14
            rounded-3xl bg-white/10 backdrop-blur-2xl
            border border-white/20 shadow-2xl
          "
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-purple-200 mb-12 drop-shadow-lg text-center">
            My Projects
          </h1>

          {/* PROJECT GRID */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
            {projects.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                expandedProject={expandedProject}
                setExpandedProject={setExpandedProject}
              />
            ))}
          </div>
        </div>
        <AnimatePresence>
          {expandedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10">
              {/* BACKDROP BLUR (Optional - Click to close) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setExpandedProject(null);
                  console.log("object");
                }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />

              <ProjectScreenOverlay
                project={expandedProject}
                setExpandedProject={setExpandedProject}
              />
            </div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default ProjectsClient;
