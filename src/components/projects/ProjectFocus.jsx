"use client";

import React, { useMemo, useState, useEffect } from "react";
// 1. Import createPortal
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  Layers,
  Tag,
  ImageIcon,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Lock,
  Star,
} from "lucide-react";

// ... (keep your helper formatDate function here) ...
const formatDate = (timestamp) => {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    day: "numeric",
  });
};

export default function ProjectFocus({ project, onClose }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [galleryPage, setGalleryPage] = useState(1);
  const [mounted, setMounted] = useState(false); // 2. Add mounted state

  // 3. Handle mounting to ensure document.body exists (Client-side only)
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const ITEMS_PER_PAGE = 4;

  useEffect(() => {
    setIsExpanded(false);
    setGalleryPage(1);
  }, [project]);

  const accent = useMemo(() => project.color || "#6366f1", [project.color]);
  const DESCRIPTION_LIMIT = 280;
  const isLongDescription = project?.description?.length > DESCRIPTION_LIMIT;

  const totalGalleryItems = project.gallery?.length || 0;
  const totalGalleryPages = Math.ceil(totalGalleryItems / ITEMS_PER_PAGE);
  const currentGalleryImages = project.gallery?.slice(
    (galleryPage - 1) * ITEMS_PER_PAGE,
    galleryPage * ITEMS_PER_PAGE
  );

  const handleNextPage = () => {
    if (galleryPage < totalGalleryPages) setGalleryPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (galleryPage > 1) setGalleryPage((prev) => prev - 1);
  };

  // If not mounted yet (SSR), return null
  if (!mounted) return null;

  // 4. Wrap the entire JSX in createPortal targeting document.body
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6" // Increased z-index
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* BACKDROP */}
      <motion.div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* MODAL CONTAINER */}
      <motion.div
        layoutId={`project-${project.id}`}
        className="
            relative z-10 w-full max-w-5xl 
            max-h-[85vh] md:max-h-[90vh]
            rounded-2xl md:rounded-3xl 
            bg-[#0e1016] border border-white/10
            flex flex-col overflow-hidden shadow-2xl
          "
      >
        {/* HEADER / COVER IMAGE AREA */}
        <div className="relative h-48 md:h-72 w-full shrink-0 group">
          <img
            src={project.cover_image?.url}
            alt={project.title || "Project Cover Image"}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e1016] via-[#0e1016]/20 to-transparent" />

          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="
                absolute top-4 right-4 z-20
                p-2 rounded-full
                bg-black/60 hover:bg-black/80
                border border-white/10
                transition-all
                hover:rotate-90
                cursor-pointer
              "
          >
            <X size={20} className="text-white" />
          </button>

          {/* STATUS & FEATURED */}
          <div className="absolute bottom-4 left-4 md:left-8 flex gap-2">
            <span
              className={`
                px-3 py-1 rounded-full text-xs font-medium tracking-wide uppercase
                border
                ${project.status === "published"
                  ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-200"
                  : "bg-yellow-950/60 border-yellow-500/30 text-yellow-200"
                }
              `}
            >
              {project.status}
            </span>

            {project.featured && (
              <span
                className="
                  flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium 
                  bg-amber-950/60 border border-amber-500/30 text-amber-200
                "
              >
                <Star size={10} fill="currentColor" /> Featured
              </span>
            )}
          </div>
        </div>

        {/* SCROLLABLE CONTENT AREA */}
        <div className="overflow-y-auto custom-scrollbar flex-1 p-6 md:p-10 bg-[#0e1016]">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
            <div className="flex-1">
              <motion.h2
                layoutId={`title-${project.id}`}
                className="text-3xl md:text-5xl font-bold text-white mb-3 leading-tight"
              >
                {project.title}
              </motion.h2>

              <motion.p
                layoutId={`desc-${project.id}`}
                className="text-lg md:text-xl text-gray-400 font-light leading-relaxed"
              >
                {project.short_description}
              </motion.p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              {project.git_repo ? (
                <a
                  href={project.git_repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
      flex items-center gap-2 px-5 py-2.5 rounded-xl
      bg-white text-black font-semibold text-sm
      hover:bg-gray-200 transition-transform active:scale-95
    "
                >
                  <Github size={18} /> Code
                </a>
              ) : (
                <div
                  className="
      flex items-center gap-2 px-5 py-2.5 rounded-xl
      bg-zinc-800/50 text-zinc-400 font-semibold text-sm
      border border-white/5 cursor-not-allowed
    "
                >
                  <Lock size={18} /> Private
                </div>
              )}

              {project.live_demo && (
                <a
                  href={project.live_demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                      flex items-center gap-2 px-5 py-2.5 rounded-xl
                      bg-white/5 border border-white/10 text-white font-medium text-sm
                      hover:bg-white/10 transition-colors
                    "
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* DESCRIPTION SECTION */}
            <div className="md:col-span-2 space-y-6">
              <div className="prose prose-invert max-w-none">
                <motion.div>
                  <p className="text-gray-300 text-base md:text-lg leading-7 whitespace-pre-wrap">
                    {isExpanded || !isLongDescription
                      ? project.description
                      : `${project.description.slice(0, DESCRIPTION_LIMIT)}...`}
                  </p>
                </motion.div>

                {isLongDescription && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-2 flex items-center gap-1 text-sm font-medium hover:underline focus:outline-none"
                    style={{ color: accent }}
                  >
                    {isExpanded ? (
                      <>
                        Read Less <ChevronUp size={16} />
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown size={16} />
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500 pt-4 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} /> Created:{" "}
                  {formatDate(project.created_at)}
                </div>
                {project.updated_at && (
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} /> Updated: {formatDate(project.updated_at)}
                  </div>
                )}
              </div>
            </div>

            {/* META INFO */}
            <div className="space-y-6">
              <motion.div layoutId={`tech-${project.id}`}>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                  <Layers size={14} className="text-indigo-400" /> Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="
                          px-2.5 py-1 text-xs font-medium rounded-md
                          bg-indigo-500/10 text-indigo-200 border border-indigo-500/20
                        "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {project.tags?.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                    <Tag size={14} className="text-emerald-400" /> Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-400 border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* --- PAGINATED GALLERY SECTION --- */}
          {totalGalleryItems > 0 && (
            <div className="pt-8 border-t border-white/5">
              <div className="flex items-center justify-between mb-6">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500">
                  <ImageIcon size={16} /> Project Gallery
                </h4>

                {/* Pagination Controls */}
                {totalGalleryPages > 1 && (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handlePrevPage}
                      disabled={galleryPage === 1}
                      className="p-1 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <span className="text-xs font-medium text-gray-400">
                      {galleryPage} / {totalGalleryPages}
                    </span>
                    <button
                      onClick={handleNextPage}
                      disabled={galleryPage === totalGalleryPages}
                      className="p-1 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </div>

              <div className="relative min-h-[200px] md:min-h-[250px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={galleryPage}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {currentGalleryImages.map((img, i) => (
                      <div
                        key={`${galleryPage}-${i}`}
                        className="group relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5"
                      >
                        <img
                          src={img}
                          alt={`Gallery Image`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body // TARGET
  );
}
