"use client";
import { cn } from "@/lib/utils";
import React, { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import {
  canUseTilt,
  handleBoxParallaxTilt,
  handleMobilePressIn,
  handleMobilePressOut,
  resetParallaxTilt,
} from "@/helpers/cardTiltHandler";
import {
  generateSoftGradient,
  getContrastColor,
} from "@/helpers/dynamicGradientGeneration";
import { Code } from "lucide-react";

export default function ProjectTile({ project, onOpen, isDimmed }) {
  const cardRef = useRef(null);
  const contrastColor = useMemo(
    () => getContrastColor(project.colour),
    [project.colour]
  );
  console.log(project.colour);
  return (
    <div
      ref={cardRef}
      onMouseMove={(e) =>
        canUseTilt() && handleBoxParallaxTilt(e, cardRef, 0.4, 5)
      }
      onMouseLeave={() => canUseTilt() && resetParallaxTilt(cardRef)}
      //   onTouchStart={() => !canUseTilt() && handleMobilePressIn(cardRef)}
      //   onTouchEnd={() => !canUseTilt() && handleMobilePressOut(cardRef)}
      //   onTouchCancel={() => !canUseTilt() && handleMobilePressOut(cardRef)}
      style={{
        perspective: "1400px",
        transformStyle: "preserve-3d",
      }}
      className="group"
    >
      <motion.button
        layoutId={`project-${project.id}`}
        className={cn(
          "relative text-left rounded-3xl p-6 w-full",
          "bg-white/5 border border-white/10",
          "backdrop-blur-xl",
          "transition-opacity",
          isDimmed ? "opacity-30" : "opacity-100"
        )}
        whileTap={{ scale: 0.98 }}
        onClick={onOpen}
      >
        <div
          data-depth="16"
          // Added: flex items-center justify-center (to center the icon)
          className={cn(
            "w-12 h-12 rounded-lg mb-4 shadow-lg flex items-center justify-center"
          )}
          style={{
            backgroundImage: generateSoftGradient(project.color),
          }}
        >
          <Code color={contrastColor} size={24} strokeWidth={2} />
        </div>
        <motion.h3
          data-depth="12"
          layoutId={`title-${project.id}`}
          className="text-2xl font-semibold mb-2"
        >
          {project.title}
        </motion.h3>

        <motion.p
          data-depth="6"
          layoutId={`desc-${project.id}`}
          className="text-sm text-gray-400 leading-relaxed"
        >
          {project.short_description}
        </motion.p>

        <div data-depth="8" className="mt-6 flex flex-wrap gap-2">
          {(project.technologies || []).slice(0, 4).map((tech, idx) => (
            <span
              data-depth={`${8 - idx > 1 ? 8 - idx : 1}`}
              key={tech}
              className="text-xs px-3 py-1 rounded-full bg-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex mt-5 items-center text-xs font-medium group-hover:text-purple-200 text-purple-400 uppercase tracking-wider">
          View Details{" "}
          <span className="group-hover:translate-x-2 transition-transform">
            →
          </span>
        </div>
      </motion.button>
    </div>
  );
}
