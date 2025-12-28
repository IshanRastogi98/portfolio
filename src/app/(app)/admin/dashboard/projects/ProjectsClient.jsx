"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectDialog from "./ProjectDialog";
import { primaryBtn } from "@/configs/uiTokens";
import { AnimatePresence } from "framer-motion";
import ConfirmDeleteDialog from "../ConfirmDeleteDialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectIdValidationSchema } from "@/schemas/projectSchema";
import { deleteProject } from "@/firestore/write/projects";
import GenericConfirmDialog from "../ConfirmDeleteDialog";
import { toast } from "sonner";

export default function ProjectsClient({ projectsFetched }) {
  const [projects, setProjects] = useState(projectsFetched);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (data) => {
    setIsDeleting(true);
    // console.log("ready to del ", confirmDialogOpen, data);
    //optimistic ui
    setProjects((prev) => prev.filter((p) => p.id !== data));

    try {
      await deleteProject(data);
    } catch (error) {
      toast.error(error?.message || "Failed to delete Projects");
    } finally {
      setIsDeleting(false);
      setConfirmDialogOpen(null);
    }
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-zinc-500">
            Manage your portfolio projects
          </p>
        </div>

        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className={primaryBtn}
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </header>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
            // onDeleteConfirm={(id) => {
            //   onDeleteConfirm(id);
            //   setConfirmDialogOpen(false);
            // }}
          />
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <ProjectDialog
            open={open}
            onClose={() => setOpen(false)}
            project={editing}
            onSaved={(updated) => {
              setProjects((prev) =>
                editing
                  ? prev.map((p) => (p.id === updated.id ? updated : p))
                  : [updated, ...prev]
              );
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {!!confirmDialogOpen && (
          <GenericConfirmDialog
            isOpen={confirmDialogOpen ? true : false}
            onClose={() => setConfirmDialogOpen(null)}
            onConfirm={handleDelete}
            payload={confirmDialogOpen.id} // Pass the ID here
            title="Delete Project?"
            description="This will permanently delete the project and all its data. This action cannot be undone."
            confirmLabel="Delete Project"
            isLoading={isDeleting}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
