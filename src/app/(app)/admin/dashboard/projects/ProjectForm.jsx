import { updateProject } from "@/lib/firestore/write/projects";
import { ProjectSchema } from "@/schemas/projectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils"; // shadcn-style cn
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { genericBtn } from "@/configs/uiTokens";
import MarkdownEditor from "@/components/MarkdownEditor";

const ProjectForm = ({ initialData, onCancel, onSaved }) => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ProjectSchema),
    defaultValues: initialData
      ? { ...initialData, id: undefined }
      : {
          title: "",
          short_description: "",
          description: "",
          technologies: [],
          tags: [],
          git_repo: "",
          live_demo: null,
          color: "#0bb2de",
        },
    shouldFocusError: true,
  });

  // 1. Setup for Technologies
  const {
    fields: techFields, // Rename 'fields' to 'techFields'
    append: appendTech, // Rename 'append' to 'appendTech'
    remove: removeTech, // Rename 'remove' to 'removeTech'
  } = useFieldArray({
    control,
    name: "technologies",
  });
  // 2. Setup for Tags
  const {
    fields: techTagFields, // Rename 'fields' to 'techTagFields'
    append: appendTechTag, // Rename 'append' to 'appendTechTag'
    remove: removeTechTag, // Rename 'remove' to 'removeTechTag'
  } = useFieldArray({
    control,
    name: "tags",
  });

  const descriptionValue = useWatch({
    control,
    name: "description",
  });

  const shortDescriptionValue = useWatch({
    control,
    name: "short_description",
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await updateProject({
        ...data,
        id: initialData?.id ?? null,
      });
      // optimistic ui
      onSaved({ ...data, id: initialData?.id ?? response });
    } catch (error) {
      toast.error(error?.message || "Failed to update Projects");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 flex flex-col px-4 py-6 overflow-y-auto"
    >
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            {initialData ? "Edit Project" : "New Project"}
          </h2>
          <p className="text-sm text-zinc-500">
            Manage project details and metadata
          </p>
        </div>
      </header>

      {/* Basic Info */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
        <div>
          <label className="text-sm font-medium">Title</label>
          <input
            {...register("title")}
            className="mt-2 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500"
            placeholder="Project title"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>
          )}
        </div>

        {/* Color */}
        <div>
          <label className="text-sm font-medium">Accent Color</label>
          <input
            type="color"
            {...register("color")}
            className="mt-2 h-12 w-full rounded-xl border border-black/10 dark:border-white/10 bg-transparent"
          />
          {errors.color && (
            <p className="mt-1 text-xs text-red-500">{errors.color.message}</p>
          )}
        </div>
      </section>

      {/* Descriptions */}
      <section className="space-y-4">
        {/* Short description */}
        <div>
          <label className="text-sm font-medium">Short Description</label>
          <textarea
            {...register("short_description")}
            rows={3}
            className="mt-2 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500"
            placeholder="One-line project summary"
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span>{errors.short_description?.message}</span>
            <span>{shortDescriptionValue?.length || 0}/50</span>
          </div>
        </div>

        {/* Full description */}
        <div>
          <label className="text-sm font-medium">Markdown Description</label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <MarkdownEditor
                value={field.value}
                onChange={field.onChange}
                placeholder="## About Me\n\nWrite your markdown here..."
              />
            )}
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span>{errors.description?.message}</span>
            <span>{descriptionValue?.length || 0}/300</span>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="space-y-3">
        <label className="text-sm font-medium">Technologies</label>

        <div className="space-y-3">
          {techFields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <input
                {...register(`technologies.${index}`)}
                className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-2 text-sm"
                placeholder="e.g. React"
              />
              <button
                type="button"
                onClick={() => removeTech(index)}
                className={cn(genericBtn, "px-3")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => appendTech("")}
          className={cn(genericBtn, "inline-flex gap-2")}
        >
          <Plus className="h-4 w-4" />
          Add Technology
        </button>
      </section>

      {/* Tags */}
      <section className="space-y-3">
        <label className="text-sm font-medium">Tags</label>

        <div className="space-y-3">
          {techTagFields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <input
                {...register(`tags.${index}`)}
                className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-2 text-sm"
                placeholder="e.g. Portfolio"
              />
              <button
                type="button"
                onClick={() => removeTechTag(index)}
                className={cn(genericBtn, "px-3")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => appendTechTag("")}
          className={cn(genericBtn, "inline-flex gap-2")}
        >
          <Plus className="h-4 w-4" />
          Add Tag
        </button>
      </section>

      {/* Links */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium">Git Repository</label>
          <input
            {...register("git_repo")}
            className="mt-2 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-3 text-sm"
            placeholder="https://github.com/..."
          />
        </div>

        <div>
          <label className="text-sm font-medium">Live Demo</label>
          <input
            {...register("live_demo")}
            className="mt-2 w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/60 px-4 py-3 text-sm"
            placeholder="https://demo.com (optional)"
          />
        </div>
      </section>

      {/* Actions */}
      <footer className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className={genericBtn}
          disabled={isSubmitting || isLoading}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting || isLoading}
          className={cn(
            genericBtn,
            "bg-indigo-600 text-white hover:bg-indigo-700"
          )}
        >
          {(isSubmitting || isLoading) && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          Save Project
        </button>
      </footer>
    </form>
  );
};

export default ProjectForm;
