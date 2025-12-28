"use client";

import Navbar from "@/components/Navbar";
import { useEffect } from "react";

export default function Error({ error, reset }) {
  // Optional: log for debugging / monitoring
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen relative bg-[#0b0f15] text-white">
      <Navbar />

      {/* ===== Ambient background blobs ===== */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute top-32 right-12 w-72 h-72 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-3xl" />

      {/* ================================================= */}
      {/* ERROR CARD                                       */}
      {/* ================================================= */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24">
        <div
          className="
            rounded-[28px]
            bg-gradient-to-br from-white/12 via-white/6 to-white/3
            backdrop-blur-md
            border border-white/20
            shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
            shadow-[0_8px_40px_rgba(0,0,0,0.35)]
            px-6 md:px-10 py-14
            text-center
          "
        >
          {/* Error Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 border border-white/20">
            <span className="text-3xl">⚠️</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Something went wrong
          </h1>

          {/* Description */}
          <p className="mt-3 text-sm md:text-base text-gray-300 max-w-md mx-auto">
            We couldn’t load this section right now. Please try again, or come
            back in a moment.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => reset()}
              className="
                rounded-full px-6 py-2 text-sm font-medium
                bg-white/10 border border-white/20
                hover:bg-white/20 transition
              "
            >
              Try again
            </button>

            <a
              href="/"
              className="
                rounded-full px-6 py-2 text-sm font-medium
                bg-white/5 border border-white/10
                hover:bg-white/10 transition
              "
            >
              Go home
            </a>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FOOTER PLACEHOLDER                               */}
      {/* ================================================= */}
      <footer className="relative z-10 mt-24 border-t border-white/10">
        <div className="h-40" />
      </footer>
    </div>
  );
}
