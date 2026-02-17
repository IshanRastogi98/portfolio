// components/ScrollSection.jsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const ScrollSection = ({
  children,
  className,
  index = 0,
  type = "tumble",
  containerType = "default",
  options = {},
}) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const TYPES = {
    tumble: {
      scale: [0.85, 1],
      opacity: [0, 1],
      rotateY: 65,
      rotateZ: -15,
      useIndexDirection: true,
    },
    soft: {
      scale: [0.92, 1],
      opacity: [0, 1],
      rotateY: 25,
      rotateZ: 0,
      useIndexDirection: false,
    },
    flat: {
      scale: [1, 1],
      opacity: [0, 1],
      rotateY: 0,
      rotateZ: 0,
      useIndexDirection: false,
    },
    dramatic: {
      scale: [0.75, 1],
      opacity: [0, 1],
      rotateY: 85,
      rotateZ: -25,
      useIndexDirection: true,
    },
    stack: {
      scale: [0.9, 1],
      opacity: [0, 1],
      rotateY: 40,
      rotateZ: 8,
      useIndexDirection: true,
    },
    erect: {
      scale: [0.8, 1],
      opacity: [0, 1],
      rotateX: 85,
      rotateY: 0,
      rotateZ: 0,
      useIndexDirection: false,
    },
    erectTumble: {
      scale: [0.8, 1],
      opacity: [0, 1],
      rotateX: 65,
      rotateY: 0,
      rotateZ: 0,
      rotateY: 65,
      useIndexDirection: true,
    },
  };

  const preset = TYPES[type] || TYPES.tumble;

  const rotateDirection = preset.useIndexDirection
    ? index % 2 === 0
      ? 1
      : -1
    : 1;

  const scale = useTransform(
    scrollYProgress,
    [0, options.end ?? 0.3],
    preset.scale
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, options.end ?? 0.3],
    preset.opacity
  );

  const rotateXValue = preset.rotateX ?? 0;

  const rotateX = useTransform(
    scrollYProgress,
    [-0.2, options.end ?? 0.25],
    [rotateXValue, 0]
  );

  const rotateY = useTransform(
    scrollYProgress,
    [0, options.end ?? 0.25],
    [preset.rotateY * rotateDirection, 0]
  );

  const rotateZ = useTransform(
    scrollYProgress,
    [0, options.end ?? 0.25],
    [preset.rotateZ * rotateDirection, 0]
  );
  switch (containerType) {
    case "full-width-card":
      return (
        <div
          ref={containerRef}
          className="relative min-h-[80vh] w-full flex items-center justify-center overflow-x-clip"
        >
          <div className="perspective-[1200px] w-full flex justify-center overflow-visible">
            <motion.div
              style={{ scale, opacity, rotateY, rotateZ, rotateX }}
              className={cn(
                "w-full bg-neutral-900/50 backdrop-blur-xl border p-8 border-white/10 md:p-6 rounded-3xl shadow-2xl origin-center",
                className
              )}
            >
              {children}
            </motion.div>
          </div>
        </div>
      );
    case "full-width-cardless":
      return (
        <div
          ref={containerRef}
          className="relative perspective-[1200px] w-full flex justify-center overflow-visible"
        >
          <motion.div
            style={{ scale, opacity, rotateY, rotateZ, rotateX }}
            className={cn(
              "w-full static overflow-visible origin-center",
              className
            )}
          >
            {children}
          </motion.div>
        </div>
      );
    default:
      return (
        <div
          ref={containerRef}
          className="relative min-h-screen w-full flex items-center justify-center overflow-x-clip"
        >
          <div className="perspective-[1200px] w-full px-4 flex justify-center overflow-visible">
            <motion.div
              style={{ scale, opacity, rotateY, rotateZ, rotateX }}
              className={cn(
                "w-full max-w-[780px] bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-6 rounded-3xl shadow-2xl origin-center",
                className
              )}
            >
              {children}
            </motion.div>
          </div>
        </div>
      );
  }
};
