"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="
        rounded-2xl
        bg-red-500/10
        border border-red-500/20
        p-8 text-center
      "
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20">
        <span className="text-xl">⚠️</span>
      </div>

      <h2 className="text-xl font-semibold text-red-100">
        Something went wrong
      </h2>

      <p className="mt-2 text-sm text-red-200/80 max-w-sm mx-auto">
        We couldn’t load this dashboard section. Please try again.
      </p>

      <div className="mt-6">
        <button
          onClick={() => reset()}
          className="
            rounded-md px-5 py-2 text-sm font-medium
            bg-red-500/20 border border-red-500/30
            text-red-100
            hover:bg-red-500/30 transition
          "
        >
          Try again
        </button>
      </div>
    </div>
  );
}
