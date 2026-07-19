import DashboardCard from "@/components/admin/DashboardCard";
import { Pencil, Trash2, Globe, Github } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { canUseTilt } from "@/helpers/cardTiltHandler";
import { usePointerType } from "@/hooks/usePointerType";

export default function ProjectCard({ project, onEdit, onDelete }) {
  // Parsing status
  const isPublished = project.status === "published";
  const { isTouch } = usePointerType();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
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

          {/* Quick Actions Overlay (Visible on Hover or Touch) */}
          <div
            className={cn(
              "absolute inset-0 z-20 flex items-center justify-center gap-4 backdrop-blur-[2px] transition-opacity touch-none",
              isTouch
                ? "opacity-100 pointer-events-auto bg-black/20"
                : "opacity-0 pointer-events-none group-hover:opacity-100 bg-black/60 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto"
            )}
          >
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(project); }}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shadow-2xl backdrop-blur-md active:scale-95"
              title="Edit Project"
              aria-label="Edit Project"
            >
              <Pencil className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(project); }}
              className="p-3 rounded-full bg-red-600/10 hover:bg-red-600/20 text-red-500 transition-colors shadow-2xl backdrop-blur-md active:scale-95"
              title="Delete Project"
              aria-label="Delete Project"
            >
              <Trash2 className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile-only visible actions (fallback if hover doesn't work well) - Actually above tweaks should handle it if user taps card. 
              But for better UX, let's keep them always visible on very small screens if we wanted. 
              However, the 'group-hover' might not trigger on simple tap on some mobile browsers without :focus. 
              Let's add 'focus-within' and also make opacity 100 on standard mobile breakpoint if needed. 
              Actually, for mobile, it's better to show them always or have a dedicated menu. 
              Let's try: opacity-100 lg:opacity-0 lg:group-hover:opacity-100
          */}
          <div hidden={!isTouch} className="absolute  bg-black/50 rounded-full top-3 right-3 lg:hidden z-30 flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(project); }}
              className="p-2 rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(project); }}
              className="p-2 rounded-full bg-red-600/15 hover:bg-red-600/20 text-red-500 transition-colors shadow-2xl backdrop-blur-md active:scale-95"
              title="Delete Project"
              aria-label="Delete Project"
            >
              <Trash2 className="w-4 h-4" />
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
