"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, useWatch, Controller } from "react-hook-form";
import { ProfileSchema } from "@/schemas/profileSchema";
import { updateProfile } from "@/lib/firestore/write/profile";
import { cn } from "@/lib/utils";
import { Github, Instagram, Linkedin, Plus, Trash2, Globe, Save, User, ImageIcon, Type } from "lucide-react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import MarkdownEditor from "@/components/MarkdownEditor";
import { motion } from "framer-motion";
import { FilePond, registerPlugin } from "react-filepond";
import { useAuth } from "@/contexts/AuthProvider";
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import FilePondPluginImageCrop from 'filepond-plugin-image-crop';
import FilePondPluginImageResize from 'filepond-plugin-image-resize';
import FilePondPluginImageTransform from 'filepond-plugin-image-transform';
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type';
import FilePondPluginFileValidateSize from 'filepond-plugin-file-validate-size';

// Base FilePond styles
import 'filepond/dist/filepond.min.css';

// Preview plugin styles
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';
import { getCloudinarySignature } from "@/app/actions";
import { useMemo } from "react";


// Registering them makes the props like 'imageCropAspectRatio' actually work
registerPlugin(
  FilePondPluginImagePreview,
  FilePondPluginImageCrop,
  FilePondPluginImageResize,
  FilePondPluginImageTransform,
  FilePondPluginFileValidateType,
  FilePondPluginFileValidateSize
);



export default function ProfileForm({ profileFetched }) {


  const { getToken } = useAuth();
  const { control, register, setValue, watch, clearErrors, setError, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(ProfileSchema),
    values: {
      display_picture: profileFetched?.display_picture ?? "",
      display_picture_public_id: profileFetched?.display_picture_public_id ?? "",
      insta_url: profileFetched?.insta_url ?? "",
      linked_in: profileFetched?.linked_in ?? "",
      git_hub: profileFetched?.git_hub ?? "",
      additional_links: profileFetched?.additional_links ?? [],
      intro_line: profileFetched?.intro_line ?? "",
      about_short: profileFetched?.about_short ?? "",
      about_generated_md: profileFetched?.about_generated_md ?? "",
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "additional_links" });
  const [aboutValue, introValue] = useWatch({ control, name: ["about_short", "intro_line"] });
  const image_url = watch("display_picture");

  const pondFiles = useMemo(() => {
    if (!image_url) return [];

    return [
      {
        source: image_url,
        options: { type: "local" },
      },
    ];
  }, [image_url]);

  const onSubmit = async (data) => {
    try {
      await updateProfile(data);
      toast.success("Identity updated successfully");
    } catch (error) {
      toast.error(error?.message || "Transmission failed");
    }
  };

  const cardStyle = "rounded-3xl bg-white/[0.02] backdrop-blur-md border border-white/5 px-4 py-6 transition-all hover:bg-white/[0.03]";
  const inputStyle = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-gray-200 outline-none focus:border-purple-500/50 transition-all placeholder:text-gray-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 pb-32">

      {/* TOP SECTION: Avatar & Socials */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Profile Visuals */}
        <section className={cn(cardStyle, "lg:col-span-4 flex flex-col items-center justify-center text-center")}>

          {errors.display_picture && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-red-400"
            >
              <div className="h-1 w-1 rounded-full bg-red-500 animate-pulse" />
              {errors?.display_picture?.message ?? "Something went wrong. Please try again."}
            </motion.div>
          )}

          {/* Image Upload Widget/Pond */}
          <div className="profile-pond-wrapper">
            <FilePond
              // Profile Picture specific settings
              imagePreviewHeight={170}
              imageCropAspectRatio="1:1"

              // ❌ REMOVE resize – do NOT resize at upload time
              // imageResizeTargetWidth={200}
              // imageResizeTargetHeight={200}

              stylePanelLayout="compact circle"

              labelFileProcessingError="Upload error"
              labelFileProcessingAborted="Upload cancelled"
              labelTapToRetry="Tap to retry"
              labelTapToUndo="Tap to remove"

              styleLoadIndicatorPosition="center bottom"
              styleProgressIndicatorPosition="right bottom"
              styleButtonRemoveItemPosition="left bottom"
              styleButtonProcessItemPosition="right bottom"

              // ✅ Keep validation – does NOT affect quality
              allowFileSizeValidation={true}
              maxFileSize="5MB"

              labelMaxFileSizeExceeded="Image is too large"
              labelMaxFileSize="Maximum file size is 5 MB"

              allowFileTypeValidation={true}
              acceptedFileTypes={["image/jpeg", "image/png", "image/webp"]}
              fileValidateTypeLabelExpectedTypes="Only JPG, PNG, or WEBP images are allowed"

              // Base settings
              allowMultiple={false}
              credits={false}
              files={pondFiles}
              // Cloudinary Server Logic
              server={{
                // This handles loading existing images from a URL
                load: (source, load, error, progress, abort, headers) => {
                  fetch(source)
                    .then((res) => res.blob())
                    .then(load)
                    .catch(() => error("Could not load image"));
                },
                process: async (fieldName, file, _, load, error, progress) => {
                  try {
                    const sig = await getCloudinarySignature({ idToken: await getToken(), type: "profile" });

                    const formData = new FormData();
                    formData.append("file", file);
                    formData.append("api_key", sig.apiKey);
                    formData.append("timestamp", sig.timestamp);
                    formData.append("signature", sig.signature);
                    formData.append("upload_preset", sig.upload_preset);

                    const xhr = new XMLHttpRequest();
                    xhr.open(
                      "POST",
                      `https://api.cloudinary.com/v1_1/${sig.cloudName}/auto/upload`
                    );

                    xhr.upload.onprogress = (e) => {
                      progress(e.lengthComputable, e.loaded, e.total);
                    };

                    xhr.onload = () => {
                      if (xhr.status >= 200 && xhr.status < 300) {
                        const res = JSON.parse(xhr.responseText);

                        setValue("display_picture", res.secure_url);
                        setValue("display_picture_public_id", res.public_id);
                        clearErrors("display_picture");
                        load(res.secure_url); // success
                      } else {
                        const res = JSON.parse(xhr.responseText);
                        setError("display_picture", { message: res?.error?.message || "Upload failed" });
                        error(res?.error?.message || "Upload failed");
                      }
                    };
                    xhr.onerror = () => {
                      setError("display_picture", { message: "Network error. Please check your connection." });
                      error("Network error. Please check your connection.");
                    };

                    xhr.send(formData);

                  } catch (err) {
                    if (process.env.NODE_ENV === "development") {
                      console.error("Cloudinary upload error:", err);
                    }
                    toast.error(err?.message ?? "Unable to upload image. Please try again.");
                    setError("display_picture", { message: err?.message || "Unable to upload image. Please try again." });
                    if (err?.message) {
                      error(err.message);
                    } else {
                      error("Unable to upload image. Please try again.");
                    }
                  }
                }
              }}

            />
          </div>




          <div className="mt-4 space-y-2 w-full">
            <p className="text-xs font-bold tracking-widest text-purple-400 uppercase">Profile Image URL</p>
            <input {...register("display_picture")} className={inputStyle} placeholder="Cloudinary/Host URL" />
            <input {...register("display_picture_public_id")} className={cn(inputStyle, "text-[10px]")} placeholder="Public ID (for deletion)" />
          </div>
        </section>

        {/* Social Footprint */}
        <section className={cn(cardStyle, "lg:col-span-8")}>
          <div className="flex items-center gap-3 mb-6">
            <Globe className="h-5 w-5 text-purple-400" />
            <h2 className="text-lg font-bold">Social Footprint</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SocialInput icon={Instagram} label="Instagram" register={register("insta_url")} error={errors.insta_url?.message} style={inputStyle} />
            <SocialInput icon={Linkedin} label="LinkedIn" register={register("linked_in")} error={errors.linked_in?.message} style={inputStyle} />
            <SocialInput icon={Github} label="GitHub" register={register("git_hub")} error={errors.git_hub?.message} style={inputStyle} />
          </div>
        </section>
      </div>

      {/* Intro & Extensions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Hero Introduction */}
        <section className={cn(cardStyle, "lg:col-span-7")}>
          <div className="flex items-center gap-3 mb-6">
            <Type className="h-5 w-5 text-indigo-400" />
            <h2 className="text-lg font-bold">Hero Introduction</h2>
          </div>
          <textarea
            {...register("intro_line")}
            rows={3}
            className={cn(inputStyle, "resize-none h-24")}
            placeholder="A punchy one-liner for your landing page..."
          />
          <div className="flex justify-between mt-2 px-1 text-[10px] tracking-widest text-gray-500 uppercase font-bold">
            <span className="text-red-400">{errors.intro_line?.message}</span>
            <span>{introValue?.length || 0} / 500</span>
          </div>
        </section>

        {/* Custom Links */}
        <section className={cn(cardStyle, "lg:col-span-5")}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Extensions</h2>
            <button
              type="button"
              onClick={() => append({ platform: "", url: "" })}
              className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500 hover:text-white transition-all"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3 max-h-[120px] overflow-y-auto pr-2 custom-scrollbar">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <input {...register(`additional_links.${index}.platform`)} placeholder="Name" className={cn(inputStyle, "w-1/3 py-1.5")} />
                <input {...register(`additional_links.${index}.url`)} placeholder="URL" className={cn(inputStyle, "flex-1 py-1.5")} />
                <button type="button" onClick={() => remove(index)} className="p-2 text-gray-600 hover:text-red-400 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bio Sections */}
      <div className="space-y-8">
        <section className={cardStyle}>
          <h2 className="text-lg font-bold mb-4 text-indigo-300">Short Bio</h2>
          <textarea
            {...register("about_short")}
            rows={4}
            className={cn(inputStyle, "resize-none h-32")}
            placeholder="Your background story in a few sentences..."
          />
          <div className="flex justify-between mt-2 px-1 text-[10px] tracking-widest text-gray-500 uppercase font-bold">
            <span className="text-red-400">{errors.about_short?.message}</span>
            <span>{aboutValue?.length || 0} / 1000</span>
          </div>
        </section>

        <section className={cn(cardStyle, "p-0")}>
          <div className="py-7 px-4 pb-2"><h2 className="text-lg font-bold text-white">Full Story (Markdown)</h2></div>
          <div className="px-2 pb-6">
            <Controller
              name="about_generated_md"
              control={control}
              render={({ field }) => (
                <div className="rounded-2xl border border-white/5 overflow-hidden bg-black/40">
                  <MarkdownEditor value={field.value} onChange={field.onChange} />
                </div>
              )}
            />
          </div>
        </section>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-10 right-10 z-50">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          disabled={isSubmitting}
          className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl font-bold shadow-[0_20px_50px_rgba(168,85,247,0.3)] disabled:opacity-50"
        >
          {isSubmitting ? <Loader classNames="h-5 w-5 border-white" /> : <><Save className="h-5 w-5" /> Commit Changes</>}
        </motion.button>
      </div>
    </form>
  );
}

function SocialInput({ icon: Icon, label, register, error, style }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-4 py-1.5 focus-within:border-purple-500/50 transition-all">
        <Icon className="h-4 w-4 text-zinc-500" />
        <div className="flex-1">
          <span className="text-[10px] text-zinc-600 font-bold uppercase block tracking-tighter">{label}</span>
          <input {...register} className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-800 pb-1" />
        </div>
      </div>
      {error && <p className="text-[10px] text-red-500 ml-2">{error}</p>}
    </div>
  );
}