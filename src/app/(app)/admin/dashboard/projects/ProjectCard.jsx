import { dangerBtn, genericBtn } from "@/configs/uiTokens";
import { Pencil, Trash2 } from "lucide-react";

export default function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <div
      className="
        rounded-2xl p-6
        bg-white/60 dark:bg-zinc-900/60
        backdrop-blur
        border border-black/10 dark:border-white/10
        shadow-sm
        flex flex-col justify-between
      "
    >
      <div>
        <h3 className="font-semibold text-lg">{project.title}</h3>
        <p className="text-sm text-zinc-500 mt-1">
          {project.short_description}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-1 rounded-full bg-black/5 dark:bg-white/10"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <button onClick={onEdit} className={genericBtn}>
          <Pencil className="h-4 w-4" />
        </button>

        <button onClick={onDelete} className={dangerBtn}>
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
