"use client";

import { updateProject } from "@/lib/firestore/write/projects";
import { ProjectSchema } from "@/schemas/projectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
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
          slug: "",
          title: "",
          short_description: "",
          description: "",
          technologies: [],
          tags: [],
          cover_image: "",
          gallery: [],
          git_repo: "",
          live_demo: null,
          featured: false,
          featured_order: null,
          color: null,
          status: "draft",
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
    shouldFocusError: true,
  });

  /* ================= Field Arrays ================= */

  const {
    fields: techFields,
    append: appendTech,
    remove: removeTech,
  } = useFieldArray({ control, name: "technologies" });

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag,
  } = useFieldArray({ control, name: "tags" });

  const {
    fields: galleryFields,
    append: appendGallery,
    remove: removeGallery,
  } = useFieldArray({ control, name: "gallery" });

  /* ================= Watches ================= */

  const descriptionValue = useWatch({ control, name: "description" });
  const shortDescValue = useWatch({ control, name: "short_description" });
  const featured = useWatch({ control, name: "featured" });

  /* ================= Submit ================= */

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        updatedAt: Date.now(),
        id: initialData?.id ?? undefined,
      };

      const res = await updateProject(payload);
      onSaved({ ...payload, id: initialData?.id ?? res });

      toast.success("Project saved successfully");
    } catch (err) {
      toast.error(err?.message || "Failed to save project");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 px-4 py-6 overflow-y-auto"
    >
      {/* Header */}
      <header>
        <h2 className="text-xl font-semibold">
          {initialData ? "Edit Project" : "New Project"}
        </h2>
        <p className="text-sm text-zinc-500">
          Manage project content and publishing
        </p>
      </header>

      {/* Slug + Title */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium">Slug</label>
          <input
            {...register("slug")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="my-awesome-project"
          />
          {errors.slug && (
            <p className="text-xs text-red-500 mt-1">{errors.slug.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">Title</label>
          <input
            {...register("title")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
          />
          {errors.title && (
            <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">Project Accent Color</label>
          <div className="flex items-center gap-2 mt-2">
            {/* Visual Color Picker */}
            <input
              type="color"
              {...register("color")}
              className="h-10 w-10 rounded border p-1 cursor-pointer"
            />
            {/* Text Hex Input (Optional, for better UX) */}
            <input
              type="text"
              {...register("color")}
              placeholder="#000000"
              className="flex-1 rounded-xl border px-4 py-2 text-sm"
            />
          </div>
          {errors.color && (
            <p className="text-xs text-red-500 mt-1">{errors.color.message}</p>
          )}
        </div>
      </section>

      {/* Descriptions */}
      <section className="space-y-4">
        <div>
          <label className="text-sm font-medium">Short Description</label>
          <textarea
            {...register("short_description")}
            rows={3}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span className="text-red-500">
              {errors.short_description?.message}
            </span>
            <span>{shortDescValue?.length || 0}/120</span>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Markdown Description</label>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <MarkdownEditor value={field.value} onChange={field.onChange} />
            )}
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span className="text-red-500">{errors.description?.message}</span>
            <span>{descriptionValue?.length || 0}/2000</span>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="space-y-3">
        <label className="text-sm font-medium">Technologies</label>
        {techFields.map((f, i) => (
          <div key={f.id} className="space-y-1">
            <div className="flex gap-2">
              <input
                {...register(`technologies.${i}`)}
                className="flex-1 rounded-xl border px-4 py-2 text-sm"
                placeholder="e.g. React"
              />
              <button
                type="button"
                onClick={() => removeTech(i)}
                className={cn(genericBtn, "px-3")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {/* Error for individual technology item */}
            {errors.technologies?.[i] && (
              <p className="text-xs text-red-500">
                {errors.technologies[i]?.message}
              </p>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendTech("")}
          className={cn(genericBtn, "inline-flex gap-2")}
        >
          <Plus className="h-4 w-4" /> Add Technology
        </button>
        {/* Error for the technology list itself (e.g. min 1 required) */}
        {errors.technologies && !Array.isArray(errors.technologies) && (
          <p className="text-xs text-red-500 mt-1">
            {errors.technologies.message}
          </p>
        )}
      </section>

      {/* Gallery */}
      <section className="space-y-3">
        <label className="text-sm font-medium">Gallery</label>
        {galleryFields.map((f, i) => (
          <div key={f.id} className="space-y-1">
            <div className="flex gap-2">
              <input
                {...register(`gallery.${i}`)}
                className="flex-1 rounded-xl border px-4 py-2 text-sm"
                placeholder="Image URL"
              />
              <button
                type="button"
                onClick={() => removeGallery(i)}
                className={cn(genericBtn, "px-3")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            {errors.gallery?.[i] && (
              <p className="text-xs text-red-500">
                {errors.gallery[i]?.message}
              </p>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => appendGallery("")}
          className={cn(genericBtn, "inline-flex gap-2")}
        >
          <Plus className="h-4 w-4" /> Add Image
        </button>
        {errors.gallery && !Array.isArray(errors.gallery) && (
          <p className="text-xs text-red-500 mt-1">{errors.gallery.message}</p>
        )}
      </section>

      {/* Meta */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm font-medium">Cover Image</label>
          <input
            {...register("cover_image")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="https://..."
          />
          {errors.cover_image && (
            <p className="text-xs text-red-500 mt-1">
              {errors.cover_image.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">Git Repo</label>
          <input
            {...register("git_repo")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="https://github.com/..."
          />
          {errors.git_repo && (
            <p className="text-xs text-red-500 mt-1">
              {errors.git_repo.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">Live Demo</label>
          <input
            {...register("live_demo")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="https://..."
          />
          {errors.live_demo && (
            <p className="text-xs text-red-500 mt-1">
              {errors.live_demo.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium">Status</label>
          <select
            {...register("status")}
            className="mt-2 w-full rounded-xl border px-4 py-3 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          {errors.status && (
            <p className="text-xs text-red-500 mt-1">{errors.status.message}</p>
          )}
        </div>
      </section>

      {/* Featured */}
      <section className="space-y-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...register("featured")} />
          Featured Project
        </label>

        {featured && (
          <div>
            <input
              type="number"
              {...register("featured_order", { valueAsNumber: true })}
              className="w-full rounded-xl border px-4 py-2 text-sm"
              placeholder="Featured order"
            />
            {errors.featured_order && (
              <p className="text-xs text-red-500 mt-1">
                {errors.featured_order.message}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Actions */}
      <footer className="flex justify-end gap-3">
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
          className={cn(genericBtn, "bg-indigo-600 text-white")}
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
