"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";
import { generateSoftGradient } from "@/helpers/dynamicGradientGeneration";

const ProjectCard = ({ project, setExpandedProject, expandedProject }) => {
  const boxRef = useRef(null);

  return (
    <div
      onMouseMove={(e) => handleBoxTilt(e, boxRef, 12)}
      onMouseLeave={(e) => resetTilt(boxRef)}
      className="h-56 relative"
    >
      <div
        ref={boxRef}
        className={`h-full w-full ${
          expandedProject?.id === project.id ? "opacity-0" : "opacity-100"
        }`}
      >
        <motion.div
          layoutId={`card-container-${project.id}`}
          onClick={() => {
            if (!expandedProject) setExpandedProject(project);
          }}
          className="
    h-full w-full p-6 rounded-2xl bg-white/5 border border-white/10
    hover:bg-white/10 hover:border-white/20 cursor-pointer transition-colors
    backdrop-blur-sm flex flex-col justify-between group
  "
        >
          <div>
            <motion.div
              layoutId={`card-gradient-${project.id}`}
              className={`w-12 h-12 rounded-lg mb-4 shadow-lg`}
              style={{
                background: generateSoftGradient(project.color),
              }}
            />
            <motion.h2
              layoutId={`card-title-${project.id}`}
              className="text-xl font-bold text-white mb-2"
            >
              {project.title}
            </motion.h2>
            <motion.p
              layoutId={`card-desc-${project.id}`}
              className="text-sm text-gray-400 line-clamp-2"
            >
              {project.short_description}
            </motion.p>
          </div>

          <div className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider">
            View Details
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectCard;
