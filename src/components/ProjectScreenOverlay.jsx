"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { X, ExternalLink, Github } from "lucide-react";
import { generateSoftGradient } from "@/helpers/dynamicGradientGeneration";

const ProjectScreenOverlay = ({ project = {}, setExpandedProject }) => {
  // Defensive defaults so any missing fields won't crash
  const {
    id,
    color,
    tags = [],
    title = "Untitled",
    short_description = "",
    description = "",
    technologies = [],
    git_repo = "#",
    live_demo = null,
  } = project;

  return (
    <motion.div
      layoutId={`card-container-${id}`}
      className="
        relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl
        pointer-events-auto flex flex-col md:flex-row
      "
      style={{ maxHeight: "80vh" }}
    >
      {/* left - uses same layoutId as the image container for shared animation */}
      <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden">
        <motion.div
          layoutId={`image-container-${id}`}
          className={`absolute inset-0`}
          style={{
            background: generateSoftGradient(color),
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center text-white/20 pointer-events-none">
          <Github size={120} strokeWidth={1} />
        </div>

        {/* Floating Tags Overlay */}
        <div className="absolute bottom-4 left-4 text-[10px] hidden sm:flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-black/20 backdrop-blur-md rounded font-bold text-white uppercase tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE: Content */}
      <div className="w-full md:w-3/5 p-8 flex flex-col">
        <div className="flex justify-between items-start mb-4 relative">
          <div>
            <motion.h2
              layoutId={`card-title-${id}`}
              className="sm:text-3xl text-lg font-bold text-gray-900 mb-1"
            >
              {title}
            </motion.h2>

            <motion.p
              layoutId={`card-desc-${id}`}
              className="sm:text-sm text-xs font-medium text-gray-500"
            >
              {short_description}
            </motion.p>
          </div>

          <button
            onClick={() => setExpandedProject(null)}
            aria-label="Close project"
            className="p-2 absolute top-3 right-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X size={16} className="text-gray-600" />
          </button>
        </div>

        {/* Detailed Content (Fades in) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.1 }}
          className="grow overflow-auto"
        >
          <p className="text-gray-600 leading-relaxed text-xs mb-6">
            {description}
          </p>

          <div className="sm:mb-8 mb-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Footer Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 mt-auto sm:pt-4 pt-1 border-t border-gray-100"
        >
          <a
            href={git_repo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-transform active:scale-95"
          >
            <Github size={16} /> Source Code
          </a>

          {live_demo ? (
            <a
              href={live_demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-transform active:scale-95"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : (
            <button
              disabled
              aria-disabled
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-700 text-white rounded-xl text-sm font-medium opacity-60 cursor-not-allowed"
            >
              <ExternalLink size={16} /> Live Demo
            </button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectScreenOverlay;
