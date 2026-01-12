"use client";
import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function SkillCategoryFocus({ category, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        layoutId={`skill-${category.category}`}
        className="
          relative z-10 w-full max-w-2xl
          bg-[#11131a] rounded-3xl
          border border-white/10
          p-10
        "
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20"
        >
          <X size={18} />
        </button>

        <motion.h2
          layoutId={`skill-title-${category.category}`}
          className="text-3xl font-bold mb-8"
        >
          {category.category}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
        >
          {category.skills.map((skill) => (
            <div
              key={skill}
              className="
                px-4 py-3 rounded-xl
                bg-white/5 border border-white/10
                text-sm text-center
              "
            >
              {skill}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
