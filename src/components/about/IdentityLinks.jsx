"use client";
import { cn } from "@/lib/utils";
import { useRef } from "react";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "../SectionHeading";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaGlobe,
  FaArrowRight,
} from "react-icons/fa6";

// --- Configuration ---
const SOCIAL_CONFIG = {
  github: {
    icon: FaGithub,
    label: "GitHub",
    colorClass: "text-gray-200 group-hover:text-white",
    bgHover: "group-hover:bg-zinc-500/20",
    borderHover: "group-hover:border-zinc-500/50",
  },
  linkedin: {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    colorClass: "text-gray-200 group-hover:text-blue-300",
    bgHover: "group-hover:bg-blue-500/20",
    borderHover: "group-hover:border-blue-500/50",
  },
  instagram: {
    icon: FaInstagram,
    label: "Instagram",
    colorClass: "text-gray-200 group-hover:text-pink-300",
    bgHover: "group-hover:bg-pink-500/20",
    borderHover: "group-hover:border-pink-500/50",
  },
  generic: {
    icon: FaGlobe,
    colorClass: "text-gray-200 group-hover:text-purple-300",
    bgHover: "group-hover:bg-purple-500/20",
    borderHover: "group-hover:border-purple-500/50",
  },
};

// --- Adaptive Card Component ---
const AdaptiveLinkCard = ({ url, type, index }) => {
  const ref = useRef(null);
  useReveal(ref, { fromY: 30, delay: index * 0.1 });

  if (!url) return null;

  const config = SOCIAL_CONFIG[type];
  const Icon = config.icon;

  return (
    <a
      ref={ref}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative",
        /* Mobile Layout: Row, fixed height */
        "flex flex-row items-center",
        "w-full h-20 px-6",

        /* Desktop Layout: Square, Column */
        "md:flex-col md:justify-center md:w-48 md:h-48 md:px-0",

        "rounded-2xl md:rounded-[30px]",
        "bg-white/5 backdrop-blur-xl",
        "border border-white/10",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 md:hover:-translate-y-3",
        "hover:shadow-lg",
        config.borderHover,
        "overflow-hidden"
      )}
    >
      {/* Background Hover Gradient */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-500 bg-gradient-to-r md:bg-gradient-to-br from-white/5 to-transparent ${config.bgHover}`}
      />

      {/* Icon */}
      <Icon
        className={cn(
          "text-2xl md:text-5xl",
          "mr-4 md:mr-0 md:mb-4",
          "transition-colors duration-300",
          config.colorClass
        )}
      />

      {/* Label */}
      <span
        className={cn(
          "text-base md:text-lg font-medium",
          "transition-colors duration-300",
          config.colorClass
        )}
      >
        {config.label}
      </span>

      {/* Arrow (Mobile: Right side / Desktop: Bottom fade-in) */}
      <div className="ml-auto md:ml-0 md:absolute md:bottom-6 text-white/30 group-hover:text-white transition-all duration-300">
        {/* Mobile Arrow */}
        <FaArrowRight className="block md:hidden -translate-x-2 group-hover:translate-x-0" />

        {/* Desktop Arrow (Fades up) */}
        <FaArrowRight className="hidden md:block opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100" />
      </div>
    </a>
  );
};

// --- Small Pill Component (For additional links) ---
const MiniLinkPill = ({ url, platform, index }) => {
  const ref = useRef(null);
  useReveal(ref, { fromY: 20, delay: 0.3 + index * 0.1 });
  const config = SOCIAL_CONFIG.generic;
  const Icon = config.icon;

  return (
    <a
      ref={ref}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex items-center justify-center gap-3",
        "w-full sm:w-auto px-6 py-3",
        "rounded-xl sm:rounded-full",
        "bg-white/5 backdrop-blur-lg",
        "border border-white/10",
        "transition-all duration-300",
        "hover:bg-white/10 hover:border-purple-500/30"
      )}
    >
      <Icon className={`text-lg text-gray-400 group-hover:text-purple-300`} />
      <span className="text-sm font-medium text-gray-300 group-hover:text-white">
        {platform}
      </span>
      <FaArrowRight className="text-xs opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-purple-300" />
    </a>
  );
};

// --- Main Section ---
const IdentitySection = ({ links }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const data = links || MOCK_LINKS;
  const hasMainLinks = data.git_hub || data.linked_in || data.insta_url;

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-20 md:py-28 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-purple-600/10 blur-[100px] rounded-full" />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center">
        <div className="text-center mb-10 md:mb-20">
          <SectionHeading>Connect With Me</SectionHeading>
          <p className="mt-4 text-gray-400 max-w-md mx-auto text-sm md:text-base">
            Reach out on social media or check out my other profiles.
          </p>
        </div>

        {/* 1. Main Links Container */}
        {hasMainLinks && (
          <div
            className={cn(
              "w-full grid grid-cols-1 gap-4",
              "md:flex md:justify-center md:items-center md:gap-12 lg:gap-16",
              "md:h-[280px]" /* Reserve height for orbit tilt */
            )}
          >
            {/* Left Orbit (GitHub) */}
            <div className="md:mt-12 lg:mt-20 md:-rotate-6 md:hover:rotate-0 transition-transform duration-500">
              <AdaptiveLinkCard url={data.git_hub} type="github" index={0} />
            </div>

            {/* Center Orbit (LinkedIn) */}
            <div className="md:-mt-12 z-20">
              <AdaptiveLinkCard
                url={data.linked_in}
                type="linkedin"
                index={1}
              />
            </div>

            {/* Right Orbit (Instagram) */}
            <div className="md:mt-12 lg:mt-20 md:rotate-6 md:hover:rotate-0 transition-transform duration-500">
              <AdaptiveLinkCard
                url={data.insta_url}
                type="instagram"
                index={2}
              />
            </div>
          </div>
        )}

        {/* 2. Additional Links */}
        {data.additional_links?.length > 0 && (
          <div className="w-full flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-8 md:mt-0 z-10">
            {data.additional_links.map((link, i) => (
              <MiniLinkPill
                key={i}
                url={link.url}
                platform={link.platform}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default IdentitySection;

// Mock Data
const MOCK_LINKS = {
  insta_url: "https://instagram.com",
  linked_in: "https://linkedin.com",
  git_hub: "https://github.com",
  additional_links: [
    { platform: "Portfolio", url: "https://mywebsite.com" },
    { platform: "Twitter", url: "https://twitter.com" },
  ],
};
