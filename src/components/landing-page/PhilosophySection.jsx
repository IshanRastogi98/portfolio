"use client";
import { useReveal } from "@/hooks/useReveal";
import React, { useRef } from "react";

const PhilosophySection = () => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-32 overflow-hidden"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[180px]" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* heading */}
        <h2
          className="
            text-3xl sm:text-4xl md:text-5xl leading-16
            font-extrabold tracking-tight
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500
            mb-14
          "
        >
          How I Think About Engineering
        </h2>

        {/* philosophy statements */}
        <div className="flex flex-col gap-10">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug">
            Clean architecture <span className="text-purple-300">over</span>{" "}
            clever hacks.
          </p>

          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug">
            Shipping real products <span className="text-purple-300">over</span>{" "}
            endless refactors.
          </p>

          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-white leading-snug">
            Security and performance are{" "}
            <span className="text-purple-300">defaults</span>, not features.
          </p>
        </div>

        {/* subtle divider */}
        <div className="mt-16 w-24 h-px mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>
    </section>
  );
};

export default PhilosophySection;
