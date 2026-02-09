"use client";

import { updateProject } from "@/lib/firestore/write/projects";
import { ProjectSchema } from "@/schemas/projectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Loader2, Plus, Trash2, X, Save, Layout, Image as ImageIcon, Code, Tag, Link as LinkIcon, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import MarkdownEditor from "@/components/MarkdownEditor";
import DashboardCard from "@/components/admin/DashboardCard";
import ImageUploader from "@/components/admin/ImageUploader";
import { motion, AnimatePresence } from "framer-motion";
import { deleteField, serverTimestamp } from "firebase/firestore";

const ProjectForm = ({ initialData, onCancel, onSaved }) => {
  const [isLoading, setIsLoading] = useState(false);

  // Styling constants
  const inputStyle = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-gray-200 outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all placeholder:text-zinc-600";
  const labelStyle = "text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 block";
  const errorStyle = "text-[10px] font-medium text-red-400 mt-1 flex items-center gap-1";

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    watch,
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
        featured_order: 0,
        color: null,
        status: "draft",
      },
  });

  /* ================= Field Arrays ================= */
  const { fields: techFields, append: appendTech, remove: removeTech } = useFieldArray({ control, name: "technologies" });
  const { fields: tagFields, append: appendTag, remove: removeTag } = useFieldArray({ control, name: "tags" });
  const { fields: galleryFields, append: appendGallery, remove: removeGallery } = useFieldArray({ control, name: "gallery" });

  /* ================= Watches ================= */
  const descriptionValue = useWatch({ control, name: "description" });
  const shortDescValue = useWatch({ control, name: "short_description" });
  const featured = useWatch({ control, name: "featured" });
  const gallery = useWatch({ control, name: "gallery" }); // Watch gallery for debugging/conditional rendering

  /* ================= Submit ================= */
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const payload = {
        ...data,
        id: initialData?.id ?? undefined,
        updated_at: serverTimestamp(),
        created_at: initialData?.created_at ?? serverTimestamp(),
        // sanitize gallery (remove empty strings)
        gallery: data.gallery.filter(data => data.url && data.public_id && data.url.trim() !== "" && data.public_id.trim() !== ""),
        technologies: data.technologies.filter(t => t && t.trim() !== ""),
        tags: data.tags.filter(t => t && t.trim() !== ""),
      };
      const optionalFields = ['live_demo', 'gallery', 'color', 'tags'];
      if (!data.featured) {
        delete payload.featured_order;
      }
      optionalFields.forEach(field => {
        if (data[field] || data[field].length === 0) {
          payload[field] = data[field];
        } else {
          delete payload[field];
        }
      });
      console.log(payload)
      const res = await updateProject(payload);
      onSaved({ ...payload, id: initialData?.id ?? res });
      toast.success("Project saved successfully");
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("Project save error:", err);
      }
      toast.error(err?.message || "Failed to save project");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full bg-[#0f1115]">
      {/* Header */}
      <div className="flex-none p-6 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0f1115] z-10 sticky top-0">
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-purple-200 to-indigo-200">
            {initialData ? "Edit Project" : "New Project"}
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            {initialData ? `Updating portfolio item` : "Create a new portfolio item"}
          </p>
        </div>
        <div className="flex w-full sm:w-auto gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting || isLoading}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors border border-white/5 active:scale-95 touch-manipulation"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-500/20 transition-all disabled:opacity-50 active:scale-95 touch-manipulation"
          >
            {(isSubmitting || isLoading) ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">

        {/* Top: Identity & Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            <DashboardCard>
              <div className="flex items-center gap-2 mb-6 text-purple-400">
                <Layout className="h-5 w-5" />
                <h3 className="font-bold">Core Identity</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelStyle}>Project Title</label>
                  <input {...register("title")} className={inputStyle} placeholder="e.g. E-Commerce Platform" />
                  {errors.title && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.title.message}</p>}
                </div>
                <div>
                  <label className={labelStyle}>Slug URL</label>
                  <input {...register("slug")} className={inputStyle} placeholder="e.g. e-commerce-platform" />
                  {errors.slug && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.slug.message}</p>}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between items-center mb-1">
                  <label className={labelStyle}>Short Description</label>
                  <span className="text-[10px] text-zinc-600 font-mono">{shortDescValue?.length || 0}/120</span>
                </div>
                <textarea {...register("short_description")} rows={3} className={inputStyle} placeholder="Brief summary for cards..." />
                {errors.short_description && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.short_description.message}</p>}
              </div>
            </DashboardCard>
          </div>

          {/* Sidebar: Status & Color */}
          <div className="space-y-6">
            <DashboardCard>
              <div className="space-y-4">
                <div>
                  <label className={labelStyle}>Project Status</label>
                  <div className="relative">
                    <select {...register("status")} className={cn(inputStyle, "appearance-none bg-black/40")}>
                      <option value="draft">Draft (Hidden)</option>
                      <option value="published">Published (Visible)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Accent Color</label>
                  <div className="flex gap-2">
                    <input type="color" {...register("color")} className="h-10 w-10 rounded-lg border border-white/10 p-1 bg-black/20 cursor-pointer" />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input type="checkbox" {...register("featured")} className="peer sr-only" />
                      <div className="w-10 h-6 bg-zinc-700 rounded-full peer-checked:bg-purple-600 transition-colors peer-focus:ring-2 peer-focus:ring-purple-500/50"></div>
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                    </div>
                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">Featured Project</span>
                  </label>
                  {featured && (
                    <input
                      type="number"
                      min={0}
                      defaultValue={0}
                      {...register("featured_order", { valueAsNumber: true })}
                      className={cn(inputStyle, "mt-3")}
                      placeholder="Order details"
                    />
                  )}
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>

        {/* Media Section */}
        <DashboardCard>
          <div className="flex items-center gap-2 mb-6 text-indigo-400">
            <ImageIcon className="h-5 w-5" />
            <h3 className="font-bold">Media Assets</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cover Image */}
            <div className="lg:col-span-1">
              <label className={labelStyle}>Cover Image</label>
              <Controller
                control={control}
                name="cover_image"
                render={({ field }) => {
                  return (
                    <ImageUploader
                      value={field.value?.url}
                      onChange={(url, public_id) => field.onChange({ url, public_id })}
                      onRemove={() => field.onChange({ url: "", public_id: "" })}
                      aspectRatio="16:9"
                      className="w-full"
                      type="project_cover"
                    />
                  )
                }}
              />
              {errors.cover_image && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.cover_image.message}</p>}
            </div>

            {/* Gallery */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <label className={labelStyle}>Project Gallery</label>
                <button
                  type="button"
                  onClick={() => appendGallery("")}
                  className="text-xs text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1"
                >
                  <Plus className="h-3 w-3" /> Add Image
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {galleryFields.map((field, index) => (
                  <div key={field.id} className="relative group aspect-square">
                    <Controller
                      control={control}
                      name={`gallery.${index}`}
                      render={({ field: subField }) => (
                        <ImageUploader
                          value={subField.value}
                          onChange={(url, public_id) => subField.onChange({ url, public_id })}
                          onRemove={() => removeGallery(index)}
                          aspectRatio="1:1"
                          className="h-full w-full"
                          type="project_gallery"
                        />
                      )}
                    />
                    <button type="button" onClick={() => removeGallery(index)} className="absolute top-1 right-1 p-1 bg-red-500/80 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {galleryFields.length === 0 && (
                  <div className="col-span-full py-8 text-center border border-dashed border-white/10 rounded-xl">
                    <p className="text-zinc-600 text-sm">No gallery images</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </DashboardCard>

        {/* Tech & Links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardCard>
            <div className="flex items-center gap-2 mb-4 text-emerald-400">
              <Code className="h-5 w-5" />
              <h3 className="font-bold">Technologies</h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {techFields.map((field, index) => (
                  <div key={field.id} className="flex max-w-[150px] relative group h-[34px]">
                    <input
                      {...register(`technologies.${index}`)}
                      className="bg-zinc-800 text-sm border-none rounded-l-lg py-1 px-3 w-full focus:ring-1 focus:ring-purple-500"
                      placeholder="Tech..."
                    />
                    <button type="button" onClick={() => removeTech(index)} className="bg-zinc-700 px-2 rounded-r-lg hover:bg-red-500/20 hover:text-red-400 transition-colors h-full flex items-center justify-center">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => appendTech("")} className="h-[34px] px-3 py-1 rounded-lg border border-dashed border-white/20 text-zinc-400 text-sm hover:border-purple-500 hover:text-purple-400 transition-colors flex items-center gap-1">
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              {/* Explicitly showing generic technology errors if specific index errors aren't caught */}
              {errors.technologies && typeof errors.technologies.message === 'string' && (
                <p className={errorStyle}>{errors.technologies.message}</p>
              )}
            </div>

            <div className="flex items-center gap-2 mb-4 mt-8 text-orange-400">
              <Tag className="h-5 w-5" />
              <h3 className="font-bold">Tags</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {tagFields.map((field, index) => (
                <div key={field.id} className="flex max-w-[150px] relative group h-[34px]">
                  <input
                    {...register(`tags.${index}`)}
                    className="bg-zinc-800 text-sm border-none rounded-l-lg py-1 px-3 w-full focus:ring-1 focus:ring-orange-500"
                    placeholder="Tag..."
                  />
                  <button type="button" onClick={() => removeTag(index)} className="bg-zinc-700 px-2 rounded-r-lg hover:bg-red-500/20 hover:text-red-400 transition-colors h-full flex items-center justify-center">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <button type="button" onClick={() => appendTag("")} className="h-[34px] px-3 py-1 rounded-lg border border-dashed border-white/20 text-zinc-400 text-sm hover:border-orange-500 hover:text-orange-400 transition-colors flex items-center gap-1">
                <Plus className="h-3 w-3" /> Add
              </button>
            </div>
          </DashboardCard>

          <DashboardCard>
            <div className="flex items-center gap-2 mb-6 text-blue-400">
              <LinkIcon className="h-5 w-5" />
              <h3 className="font-bold">External Links</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelStyle}>GitHub Repository</label>
                <input {...register("git_repo")} className={inputStyle} placeholder="https://github.com/..." />
                {errors.git_repo && <p className={errorStyle}>{errors.git_repo.message}</p>}
              </div>
              <div>
                <label className={labelStyle}>Live Demo Link</label>
                <input {...register("live_demo")} className={inputStyle} placeholder="https://..." />
                {errors.live_demo && <p className={errorStyle}>{errors.live_demo.message}</p>}
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Markdown */}
        <DashboardCard className="p-0 overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/1">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white">Detailed Case Study (Markdown)</h3>
              <span className="text-[10px] text-zinc-600 font-mono">{descriptionValue?.length || 0}/2000</span>
            </div>
          </div>
          <div className="bg-black/20 min-h-[400px]">
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <MarkdownEditor value={field.value} onChange={field.onChange} />
              )}
            />
          </div>
          {errors.description && <div className="p-4 border-t border-red-500/20 bg-red-500/5"><p className={errorStyle}>{errors.description.message}</p></div>}
        </DashboardCard>

      </div>
    </form>
  );
};

export default ProjectForm;
