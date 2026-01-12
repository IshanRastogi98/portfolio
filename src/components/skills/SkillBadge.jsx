"use client";
import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import {
  FaCss3,
  FaHtml5,
  FaJs,
  FaReact,
  FaVuejs,
  FaServer,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiFirebase,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFigma,
  SiGit,
  SiDocker,
} from "react-icons/si";

// 1. UPDATED KEYS & ICONS
// I changed keys like "reactjs" -> "react" so inputs like "React" or "React Native" will match.
const LOCAL_ICONS = {
  // Frontend
  react: { icon: <FaReact />, color: "from-cyan-400 to-blue-600" }, // Matches "react", "reactjs", "react native"
  next: { icon: <SiNextdotjs />, color: "from-gray-600 to-gray-400" }, // Matches "next.js", "nextjs"
  vue: { icon: <FaVuejs />, color: "from-emerald-400 to-green-600" },
  tailwind: { icon: <SiTailwindcss />, color: "from-cyan-300 to-blue-400" },
  html: { icon: <FaHtml5 />, color: "from-orange-400 to-red-600" },
  css: { icon: <FaCss3 />, color: "from-blue-400 to-indigo-600" },
  javascript: { icon: <FaJs />, color: "from-yellow-300 to-yellow-500" },
  js: { icon: <FaJs />, color: "from-yellow-300 to-yellow-500" },
  typescript: { icon: <SiTypescript />, color: "from-blue-400 to-blue-600" },
  ts: { icon: <SiTypescript />, color: "from-blue-400 to-blue-600" },

  // Backend
  node: { icon: <SiNodedotjs />, color: "from-green-400 to-emerald-600" },
  python: { icon: <SiPython />, color: "from-yellow-400 to-orange-500" },
  firebase: { icon: <SiFirebase />, color: "from-yellow-400 to-orange-600" },
  mongo: { icon: <SiMongodb />, color: "from-green-400 to-emerald-600" },
  postgres: { icon: <SiPostgresql />, color: "from-blue-300 to-blue-500" },
  sql: { icon: <SiMysql />, color: "from-blue-400 to-orange-400" },

  // Tools
  figma: { icon: <SiFigma />, color: "from-purple-400 to-pink-500" },
  git: { icon: <SiGit />, color: "from-orange-400 to-red-600" },
  docker: { icon: <SiDocker />, color: "from-blue-400 to-cyan-500" },

  // Default fallback
  default: { icon: <FaServer />, color: "from-gray-400 to-gray-600" },
};

const SkillBadge = ({ skill, index }) => {
  // STATE: specific to image loading for dynamic icons
  const [imgError, setImgError] = useState(false);

  // MEMOIZED CONFIG
  const config = useMemo(() => {
    if (!skill) return null;

    // Normalize: "Next.js" -> "nextjs"
    const normalizedKey = skill.toLowerCase().replace(/[^a-z0-9]/g, "");

    // Find Match: checks if "nextjs" includes "next", or "reactnative" includes "react"
    const localMatch = Object.keys(LOCAL_ICONS).find((k) =>
      normalizedKey.includes(k)
    );

    return localMatch ? LOCAL_ICONS[localMatch] : null;
  }, [skill]);

  const renderIcon = () => {
    // Shared classes for responsive sizing
    // w-4 h-4 on mobile, w-5 h-5 on tablet+
    const iconClasses =
      "w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-white transition-colors";

    // A. Local Icon (React Icons / Lucide)
    if (config) {
      return React.cloneElement(config.icon, { className: iconClasses });
    }

    // B. Fallback Generic (If image failed to load)
    if (imgError) {
      return <Cpu className={`${iconClasses} text-gray-500`} />;
    }

    // C. Dynamic Image from SimpleIcons CDN
    const normalizedSlug = skill.toLowerCase().replace(/[^a-z0-9]/g, "");

    // NOTE: Added '/white' to URL so icons are visible on dark mode
    return (
      <img
        src={`https://cdn.simpleicons.org/${normalizedSlug}/white`}
        alt={skill}
        className="w-4 h-4 sm:w-5 sm:h-5 opacity-70 group-hover:opacity-100 transition-opacity"
        onError={() => setImgError(true)}
      />
    );
  };

  // Dynamic Background Color
  const bgGradient = config?.color || "from-indigo-500/50 to-purple-500/50";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      viewport={{ once: true }}
      className="
        group relative 
        flex items-center 
        gap-2 sm:gap-3 
        p-2 sm:p-3 
        rounded-lg sm:rounded-xl 
        bg-white/5 border border-white/10 
        hover:border-white/20 hover:bg-white/10 
        transition-all cursor-default min-w-48 grow
      "
    >
      {/* Dynamic Glow */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r ${bgGradient} blur-xl transition-opacity duration-500`}
      />

      {/* Icon Container - Responsive Size */}
      <div
        className="
        relative z-10 flex-shrink-0 
        flex items-center justify-center 
        w-8 h-8 sm:w-10 sm:h-10 
        rounded-md sm:rounded-lg 
        bg-[#0b0d12] border border-white/10 
        shadow-sm group-hover:shadow-md transition-all
      "
      >
        {renderIcon()}
      </div>

      {/* Text - Responsive Size */}
      <span
        className="
        relative z-10 
        text-gray-300 group-hover:text-white 
        text-xs sm:text-sm 
        font-medium
      "
      >
        {skill}
      </span>
    </motion.div>
  );
};

export default SkillBadge;
