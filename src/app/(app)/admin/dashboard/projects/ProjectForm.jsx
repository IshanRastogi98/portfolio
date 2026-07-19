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
import { deleteCloudinaryImage } from "@/app/actions";
import { useAuth } from "@/contexts/AuthProvider";
import { usePointerType } from "@/hooks/usePointerType";

const ProjectForm = ({ initialData, onCancel, onSaved }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [uploaderKey, setUploaderKey] = useState(0); // For resetting uploader after success
  const { getToken } = useAuth();
  const { isTouch } = usePointerType();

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

  /* ================= Handlers ================= */
  const handleDeleteGalleryImage = (index, item) => {
    // Remove from RHF state
    removeGallery(index);
    // If it was already uploaded, queue it for Cloudinary deletion
    if (item.public_id) {
      setImagesToDelete((prev) => [...prev, item]);
    }
  };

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
        gallery: data.gallery.filter(item => item && item.url && item.public_id && item.url.trim() !== "" && item.public_id.trim() !== ""),
        technologies: data.technologies.filter(t => t && t.trim() !== ""),
        tags: data.tags.filter(t => t && t.trim() !== ""),
      };

      // Handle Cloudinary Deletions
      if (imagesToDelete.length > 0) {
        const idToken = await getToken();
        const deletionPromises = imagesToDelete.map(async (img) => {
          const res = await deleteCloudinaryImage({ idToken, public_id: img.public_id });
          if (res.type !== "success") throw new Error(res.message);
          return img;
        });

        const results = await Promise.allSettled(deletionPromises);

        let failedDeletions = 0;
        results.forEach((result, idx) => {
          if (result.status === "rejected") {
            // Deletion failed, keep it in the DB to prevent orphaned files
            failedDeletions++;
            payload.gallery.push(imagesToDelete[idx]);
          }
        });

        if (failedDeletions > 0) {
          toast.warning(`Failed to delete ${failedDeletions} image(s) from storage. They were kept in the project gallery.`);
        }
      }

      const optionalFields = ['live_demo', 'gallery', 'color', 'tags'];
      if (!payload.featured) {
        delete payload.featured_order;
      }
      optionalFields.forEach(field => {
        if (payload[field] && (Array.isArray(payload[field]) ? payload[field].length >= 0 : true)) {
          // keep it
        } else {
          delete payload[field];
        }
      });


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
                  {errors.color && <p className={errorStyle}>{errors.color.message}</p>}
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

            {/* Gallery Section */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-2">
                <label className={labelStyle}>Project Gallery</label>
              </div>

              {/* Display existing/newly added gallery images */}
              {galleryFields.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                  {galleryFields.map((field, index) => (
                    <div key={field.id} className="relative group aspect-square rounded-xl overflow-hidden border border-white/10 bg-black/40">
                      <img src={field.url} alt="Gallery item" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleDeleteGalleryImage(index, field)}
                        className={cn(
                          "absolute top-2 right-2 p-1.5 bg-red-500/80 hover:bg-red-500 rounded-full text-white transition-opacity z-10 shadow-lg backdrop-blur-md",
                          isTouch ? "opacity-100" : "hidden group-hover:block"
                        )}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="col-span-full py-8 mb-4 text-center border border-dashed border-white/10 rounded-xl">
                  <p className="text-zinc-600 text-sm">No gallery images</p>
                </div>
              )}

              {/* Upload New Image (Upload and Forget) */}
              <div className="mt-4 pt-4 border-t border-white/10">
                <label className={labelStyle}>Add to Gallery</label>
                <ImageUploader
                  key={`gallery-uploader-${uploaderKey}`}
                  value={null}
                  onChange={(url, public_id) => {
                    appendGallery({ url, public_id });
                    setUploaderKey(prev => prev + 1); // Reset uploader state
                  }}
                  aspectRatio="1:1"
                  className="w-full"
                  type="project_gallery"
                />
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
