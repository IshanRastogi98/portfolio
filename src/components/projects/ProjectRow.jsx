"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import {
  canUseTilt,
  handleBoxParallaxTilt,
  resetParallaxTilt,
  handleMobilePressIn,
  handleMobilePressOut,
} from "@/helpers/cardTiltHandler";

const ProjectRow = ({ project = {}, i = 0, onSelect, expandedProject }) => {
  const imageRef = useRef(null);

  const {
    id,
    image,
    title = "Untitled",
    short_description = "",
    technologies = [],
    git_repo = "#",
    live_demo = null,
    color,
  } = project;

  return (
    <div
      className={`
        group relative
        grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12
        items-center w-full md:justify-between md:items-stretch
        ${i % 2 !== 0 ? "md:flex md:flex-row-reverse" : ""}
      `}
    >
      {/* IMAGE BLOCK */}
      <div
        ref={imageRef}
        onMouseMove={(e) =>
          canUseTilt() && handleBoxParallaxTilt(e, imageRef, 10)
        }
        onMouseLeave={() => resetParallaxTilt(imageRef)}
        onTouchStart={(e) => handleMobilePressIn(e, imageRef)}
        onTouchEnd={() => handleMobilePressOut(imageRef)}
        className="relative rounded-3xl grow shrink basis-0 overflow-hidden cursor-pointer"
        onClick={() => onSelect && onSelect(project)} // Clicking image also opens it
      >
        {/* Give image the same layoutId used by overlay for shared animation */}
        <motion.div
          layoutId={`image-container-${id}`}
          className="w-full h-full"
        >
          {image ? (
            // prefer next/image if available in your project; using <img> for simplicity
            <img
              src={image}
              alt={title}
              className="
                w-full h-full object-cover
                scale-105 group-hover:scale-110
                transition-transform duration-700
              "
            />
          ) : (
            <div className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </motion.div>

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

        {/* subtle accent glow */}
        {color && (
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[140px] opacity-40"
            style={{ background: color }}
          />
        )}
      </div>

      {/* CONTENT BLOCK */}
      <motion.div
        layoutId={`card-container-${id}`}
        className="
          relative grow shrink basis-0
          rounded-3xl
          bg-white/5 backdrop-blur-xl
          border border-white/10
          p-8 md:p-10
          shadow-[0_25px_60px_rgba(0,0,0,0.35)]
          transition-all duration-300
          group-hover:border-white/20
        "
      >
        {/* Title with layoutId to morph into the modal title */}
        <motion.h3
          layoutId={`card-title-${id}`}
          className="text-2xl md:text-3xl font-semibold text-white mb-4"
        >
          {title}
        </motion.h3>

        <motion.p
          layoutId={`card-desc-${id}`}
          className="text-gray-400 text-sm md:text-base leading-relaxed mb-6"
        >
          {short_description}
        </motion.p>

        {/* tech stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(technologies || []).map((t) => (
            <span
              key={t}
              className="
                text-xs md:text-sm
                px-3 py-1 rounded-full
                bg-white/10 border border-white/10
              "
            >
              {t}
            </span>
          ))}
        </div>

        {/* actions */}
        <div className="flex flex-wrap gap-6 items-center">
          <button
            onClick={() => {
              if (!expandedProject && onSelect) onSelect(project);
            }}
            className="
              inline-flex items-center gap-3
              text-purple-300 font-medium
              hover:text-purple-200 transition-colors
              bg-transparent border-none cursor-pointer
            "
            aria-label={`View details for ${title}`}
          >
            View Details
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </button>

          <div className="flex gap-4 text-gray-400">
            <Link
              href={git_repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub className="hover:text-white transition" />
            </Link>

            {live_demo && (
              <Link
                href={live_demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Demo"
              >
                <FaExternalLinkAlt className="hover:text-white transition" />
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectRow;
