"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectDialog from "./ProjectDialog";
import { AnimatePresence, motion } from "framer-motion";
import GenericConfirmDialog from "../GenericConfirmDialog";
import { toast } from "sonner";
import { deleteProject, updateProject } from "@/lib/firestore/write/projects";
import DashboardHeader from "@/components/admin/DashboardHeader";

export default function ProjectsClient({ projectsFetched }) {
  const [projects, setProjects] = useState(projectsFetched);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);


  const handleSave = async (updated) => {
    // optimistic ui
    const previousProjects = [...projects];
    setProjects((prev) =>
      editing
        ? prev.map((p) => (p.id === updated.id ? updated : p))
        : [updated, ...prev]
    );

    try {
      await updateProject(updated);
      toast.success("Project saved successfully");
    } catch (error) {
      // revert
      setProjects(previousProjects);
      toast.error(error?.message || "Failed to save Project");
    }
  };

  const handleDelete = async (data) => {
    setIsDeleting(true);
    // optimistic ui
    const previousProjects = [...projects];
    setProjects((prev) => prev.filter((p) => p.id !== data));

    try {
      await deleteProject(data);
      toast.success("Project deleted successfully");
    } catch (error) {
      // revert
      setProjects(previousProjects);
      toast.error(error?.message || "Failed to delete Project");
    } finally {
      setIsDeleting(false);
      setConfirmDialogOpen(null);
    }
  };

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Projects"
        description="Manage your portfolio projects. Showcase your best work to the world."
        backUrl="/admin/dashboard"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold shadow-[0_10px_20px_rgba(168,85,247,0.2)] hover:shadow-[0_15px_30px_rgba(168,85,247,0.3)] transition-all"
        >
          <Plus className="h-5 w-5" />
          Add Project
        </motion.button>
      </DashboardHeader>

      {/* List */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/2 border border-white/5 rounded-3xl">
          <div className="h-20 w-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <Plus className="h-10 w-10 text-white/20" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Projects Found</h3>
          <p className="text-gray-400">Get started by creating your first project.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() => {
                  setEditing(project);
                  setOpen(true);
                }}
                onDelete={() => {
                  setConfirmDialogOpen(project);
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Sheet / Dialog */}
      <AnimatePresence>
        {open && (
          <ProjectDialog
            open={open}
            onClose={() => setOpen(false)}
            project={editing}
            onSaved={(updated) => handleSave(updated)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!!confirmDialogOpen && (
          <GenericConfirmDialog
            isOpen={confirmDialogOpen ? true : false}
            onClose={() => setConfirmDialogOpen(null)}
            onConfirm={handleDelete}
            payload={confirmDialogOpen.id}
            title="Delete Project?"
            description={`Are you sure you want to delete "${confirmDialogOpen.title}"? This action cannot be undone.`}
            confirmLabel="Delete Project"
            isLoading={isDeleting}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
