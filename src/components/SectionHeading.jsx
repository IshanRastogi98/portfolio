"use client";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";
import { useRef } from "react";

const SectionHeading = ({ children, className = "", props = {} }) => {
  const ref = useRef(null);
  useReveal(ref, {
    preset: "blur-in",
  });

  return (
    <h2
      ref={ref}
      className={cn(
        `
            text-3xl sm:text-4xl md:text-5xl
            font-extrabold tracking-tight
            text-transparent bg-clip-text leading-16
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
          `,
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
};

export default SectionHeading;
