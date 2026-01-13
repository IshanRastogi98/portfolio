"use client";
import React, { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import { useStreamText } from "@/hooks/useStreamText";

const PhilosophySection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  // 1. Create stable, individual refs for the paragraphs
  const p1Ref = useRef(null);
  const p2Ref = useRef(null);
  const p3Ref = useRef(null);

  // 2. Use 'useReveal' for the Gradient Title
  // Splitting text (useStreamText) breaks 'bg-clip-text', so we animate the whole block instead.
  useReveal(titleRef, {
    start: "top 85%",
    duration: 1.2,
    preset: "blur-in",
  });

  // 3. Apply 'useStreamText' to each paragraph
  useStreamText(p1Ref, { type: "words", start: "top 90%", delay: 0.2 });
  useStreamText(p2Ref, { type: "words", start: "top 90%", delay: 0.3 });
  useStreamText(p3Ref, { type: "words", start: "top 90%", delay: 0.4 });

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-32 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[180px]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* HEADING: Uses useReveal to preserve the gradient */}
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl md:text-5xl leading-tight font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500 mb-14"
        >
          How I Think About Engineering
        </h2>

        {/* STATEMENTS: Use useStreamText for word-by-word reveal */}
        <div className="flex flex-col gap-10">
          <p
            ref={p1Ref}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug"
          >
            Clean architecture <span className="text-purple-300">over</span>{" "}
            clever hacks.
          </p>

          <p
            ref={p2Ref}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug"
          >
            Shipping real products <span className="text-purple-300">over</span>{" "}
            endless refactors.
          </p>

          <p
            ref={p3Ref}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug"
          >
            Security and performance are{" "}
            <span className="text-purple-300">defaults</span>, not features.
          </p>
        </div>

        {/* Divider */}
        <div className="mt-16 w-24 h-px mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>
    </section>
  );
};

export default PhilosophySection;
