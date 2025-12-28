"use client";

import Navbar from "@/components/Navbar";
import { useEffect } from "react";

export default function Error({ error, reset }) {
  // Optional: log for debugging / monitoring
  useEffect(() => {
    console.error(error);
  }, [error]);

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

        <div
          className="
            relative z-10 max-w-lg w-full p-8 sm:p-10 md:p-14
            rounded-3xl bg-white/10 backdrop-blur-2xl
            border border-white/20 shadow-2xl
            text-center
          "
        >
          {/* Error Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 border border-white/20">
            <span className="text-3xl">⚠️</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-purple-200">
            Something went wrong
          </h1>

          {/* Description */}
          <p className="mt-3 text-sm md:text-base text-gray-300 max-w-md mx-auto">
            We couldn’t load the projects right now. Please try again, or come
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
    </div>
  );
}
