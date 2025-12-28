"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";

const AdminSignUp = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden text-white">
      {/* Glow Blobs */}
      <div className="absolute w-72 h-72 bg-fuchsia-700/40 blur-3xl rounded-full -top-14 left-14"></div>
      <div className="absolute w-72 h-72 bg-blue-700/40 blur-3xl rounded-full bottom-10 right-10"></div>

      {/* Glass Panel */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          relative z-10 max-w-lg w-full
          bg-white/10 backdrop-blur-xl
          border border-white/20 shadow-2xl
          rounded-3xl px-8 py-10
        "
      >
        <h1 className="text-3xl font-extrabold text-pink-200 tracking-wide text-center">
          Create Admin Account
        </h1>

        <p className="text-center text-gray-300 text-sm mt-2 mb-8">
          This section is strictly for authorized administrative usage
        </p>

        <form className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
          />
          <input
            type="text"
            placeholder="Admin Username"
            className="w-full px-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
          />
          <input
            type="password"
            placeholder="Create Password"
            className="w-full px-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
          />

          {/* Sign Up Button */}
          <button
            className="
              mt-3 w-full py-3 rounded-xl
              bg-pink-600 hover:bg-pink-700
              transition-all duration-300
              font-semibold text-white text-lg
              shadow-lg hover:shadow-pink-500/40
            "
          >
            Create Admin Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Already have admin access?{" "}
          <a href="/admin/sign-in" className="text-pink-300 hover:underline">
            Sign In
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default AdminSignUp;
