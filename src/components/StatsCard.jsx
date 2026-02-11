"use client";
import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";

const colorMap = {
  purple: "from-purple-500/30 via-purple-700/20 to-purple-900/10",
  blue: "from-blue-500/30 via-blue-700/20 to-blue-900/10",
  pink: "from-pink-500/30 via-pink-700/20 to-pink-900/10",
};

const StatsCard = ({ title, value, color }) => {
  const ref = useRef(null);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => handleBoxTilt(e, ref, 5, 1)}
      onMouseLeave={() => resetTilt(ref)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "p-6 rounded-2xl",
        "bg-gradient-to-br",
        colorMap[color],
        "backdrop-blur-lg border border-white/20 shadow-xl",
        "hover:bg-white/10 transition-all cursor-pointer"
      )}
    >
      <p className="text-gray-300 text-sm">{title}</p>
      <h3 className="text-4xl font-extrabold text-white mt-2">{value}</h3>
    </motion.div>
  );
};

export default StatsCard;
