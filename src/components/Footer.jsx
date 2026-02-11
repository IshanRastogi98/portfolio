"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { canUseTilt, handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Footer = ({
  links = {
    linked_in: "https://linkedin.com",
    git_hub: "https://github.com",
    insta_url: "https://instagram.com",
  },
}) => {
  const boxRef = useRef(null);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <footer className="relative bg-transparent w-full px-4 sm:px-10 py-10  text-white overflow-hidden">
      {/* Floating Glow Blobs */}
      <div className="absolute w-40 h-40 bg-purple-800/40 blur-3xl rounded-full top-60 -left-10"></div>
      <div className="absolute w-40 h-40 bg-blue-800/40 blur-3xl rounded-full bottom-0 right-0"></div>

      {/* Glass Panel Footer Box */}
      <motion.div
        ref={boxRef}
        onMouseMove={(e) => canUseTilt(boxRef) && handleBoxTilt(e, boxRef, 4, 1)}
        onMouseLeave={() => canUseTilt(boxRef) && resetTilt(boxRef)}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className={cn(
          "relative mx-auto w-full",
          "bg-white/10 backdrop-blur-xl",
          "border border-white/20 shadow-2xl",
          "rounded-2xl p-8 sm:p-10",
          "transition-transform duration-200 ease-out"
        )}
      >
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Text */}
          <motion.div
            whileHover={{ y: -5 }}
            className="text-center md:text-left"
          >
            <h1 className="text-2xl sm:text-3xl font-extrabold text-purple-200 tracking-wide">
              Ishan Rastogi
            </h1>

            <p className="text-gray-300 text-sm sm:text-base mt-2">
              Full-Stack Developer • Designer • Tech Enthusiast
            </p>

            <p className="text-gray-400 text-xs mt-1">
              Crafting modern & interactive digital experiences
            </p>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className={cn(
              "flex gap-5 p-4 rounded-2xl flex-wrap items-center justify-center",
              "bg-white/10 border border-white/20",
              "backdrop-blur-lg shadow-lg"
            )}
          >
            {/* Instagram */}
            <Link href={links.insta_url} target="_blank">
              <div className="group p-3 rounded-xl bg-white/5 hover:bg-purple-600/20 transition-all duration-300">
                <FaInstagram className="text-xl text-gray-300 group-hover:text-pink-400 transition-all" />
              </div>
            </Link>

            {/* LinkedIn */}
            <Link href={links.linked_in} target="_blank">
              <div className="group p-3 rounded-xl bg-white/5 hover:bg-blue-600/20 transition-all duration-300">
                <FaLinkedin className="text-xl text-gray-300 group-hover:text-blue-400 transition-all" />
              </div>
            </Link>

            {/* GitHub */}
            <Link href={links.git_hub} target="_blank">
              <div className="group p-3 rounded-xl bg-white/5 hover:bg-purple-500/20 transition-all duration-300">
                <FaGithub className="text-xl text-gray-300 group-hover:text-purple-300 transition-all" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-white/10 mt-6 mb-4"></div>

        {/* Bottom Text */}
        <div className="text-center text-gray-400 text-xs tracking-wide">
          © {new Date().getFullYear()} Ishan Rastogi — All Rights Reserved
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
