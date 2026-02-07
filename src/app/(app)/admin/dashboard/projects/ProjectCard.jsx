import DashboardCard from "@/components/admin/DashboardCard";
import { Pencil, Trash2, Globe, Github } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { canUseTilt } from "@/helpers/cardTiltHandler";

export default function ProjectCard({ project, onEdit, onDelete }) {
  // Parsing status
  const isPublished = project.status === "published";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onEdit(project)}
    >
      <DashboardCard className="h-full flex flex-col p-0 overflow-hidden group border-white/5 bg-black/20 hover:bg-white/3">
        {/* Cover Image Area */}
        <div className="relative h-48 w-full bg-zinc-900/50 overflow-hidden">
          {project.cover_image ? (
            <Image
              src={project.cover_image.url}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-zinc-700">
              <span className="text-xs font-mono uppercase tracking-widest">No Cover</span>
            </div>
          )}

          {/* Status Badge */}
          <div className="absolute top-3 z-20 right-3">
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border",
                isPublished
                  ? "bg-green-500/10 border-green-500/20 text-green-400"
                  : "bg-zinc-500/10 border-zinc-500/20 text-zinc-400"
              )}
            >
              {project.status || "Draft"}
            </span>
          </div>

          {/* Quick Actions Overlay (Visible on Hover) */}
          <div className="absolute inset-0 bg-black/60 opacity-70 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]"
            style={{
              pointerEvents: canUseTilt() ? "auto" : "none",
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(); }}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shadow-2xl"
              title="Edit Project"
            >
              <Pencil className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="p-2 rounded-full bg-red-600/10 hover:bg-red-600/20 text-red-500 transition-colors shadow-2xl"
              title="Delete Project"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="font-bold text-lg text-white leading-tight">
                {project.title}
              </h3>
              <p className="text-xs text-zinc-500 font-mono mt-1 truncate">
                /{project.slug}
              </p>
            </div>

            <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
              {project.short_description || "No description provided."}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.technologies?.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
              {project.technologies?.length > 4 && (
                <span className="px-2 py-0.5 text-[10px] text-zinc-500">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500">
            <div className="flex gap-3">
              {project.live_demo && <Globe className="h-3.5 w-3.5" />}
              {project.git_repo && <Github className="h-3.5 w-3.5" />}
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-zinc-500">
                Created: {new Date(project.created_at).toLocaleDateString()}
              </span>
              {project.updated_at && (
                <span className="text-xs text-zinc-500">
                  Updated: {new Date(project.updated_at).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </DashboardCard>
    </motion.div>
  );
}
