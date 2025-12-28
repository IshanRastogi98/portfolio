"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, useWatch, Controller } from "react-hook-form";
import { ProfileSchema } from "@/schemas/profileSchema";
import { updateProfile } from "@/firestore/write/profile";
import { genericBtn } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { Github, Instagram, Linkedin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { useEffect } from "react";
import MarkdownEditor from "@/components/MarkdownEditor";

export default function ProfileForm({ profileFetched }) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      insta_url: "",
      linked_in: "",
      git_hub: "",
      additional_links: [],
      about_short: "",
      about_generated_md: "",
    },
  });

  /* ---------- sync fetched data ---------- */
  useEffect(() => {
    if (!profileFetched) return;

    reset({
      insta_url: profileFetched.insta_url ?? "",
      linked_in: profileFetched.linked_in ?? "",
      git_hub: profileFetched.git_hub ?? "",
      additional_links: profileFetched.additional_links ?? [],
      about_short: profileFetched.about_short ?? "",
      about_generated_md: profileFetched.about_generated_md ?? "",
    });
  }, [profileFetched, reset]);

  /* ---------- additional links ---------- */
  const { fields, append, remove } = useFieldArray({
    control,
    name: "additional_links",
  });

  const aboutValue = useWatch({
    control,
    name: "about_short",
  });

  const onSubmit = async (data) => {
    try {
      const response = await updateProfile(data);
      // toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error?.message || "Failed to update profile");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
      {/* ---------------- Social Links ---------------- */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-4">
        <h2 className="text-lg font-semibold">Social Links</h2>

        <SocialInput
          icon={Instagram}
          placeholder="https://instagram.com/username"
          register={register("insta_url")}
          error={errors.insta_url?.message}
        />

        <SocialInput
          icon={Linkedin}
          placeholder="https://linkedin.com/in/username"
          register={register("linked_in")}
          error={errors.linked_in?.message}
        />

        <SocialInput
          icon={Github}
          placeholder="https://github.com/username"
          register={register("git_hub")}
          error={errors.git_hub?.message}
        />
      </section>

      {/* ---------------- Additional Links ---------------- */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-4">
        <h2 className="text-lg font-semibold">Additional Links</h2>

        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-3">
            <input
              {...register(`additional_links.${index}.platform`)}
              placeholder="Platform name"
              className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 px-4 py-2 text-sm"
            />
            <input
              {...register(`additional_links.${index}.url`)}
              placeholder="https://example.com"
              className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 px-4 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className={genericBtn}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ platform: "", url: "" })}
          className={cn(genericBtn, "inline-flex gap-2")}
        >
          <Plus className="h-4 w-4" />
          Add Link
        </button>
      </section>

      {/* ---------------- Short About ---------------- */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-2">
        <h2 className="text-lg font-semibold">Short About</h2>

        <textarea
          {...register("about_short")}
          rows={4}
          className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 px-4 py-3 text-sm"
          placeholder="Short introduction about yourself"
        />

        <div className="flex justify-between text-xs text-zinc-500">
          <span>{errors.about_short?.message}</span>
          <span>{aboutValue?.length || 0}/1000</span>
        </div>
      </section>

      {/* ---------------- Generated About ---------------- */}
      <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-2">
        <h2 className="text-lg font-semibold">Generated About (Markdown)</h2>

        <Controller
          name="about_generated_md"
          control={control}
          render={({ field }) => (
            <MarkdownEditor
              value={field.value}
              onChange={field.onChange}
              placeholder="## About Me\n\nWrite your markdown here..."
            />
          )}
        />

        {errors.about_generated_md?.message && (
          <p className="text-xs text-red-500">
            {errors.about_generated_md.message}
          </p>
        )}
      </section>

      {/* ---------------- Actions ---------------- */}
      <footer className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            genericBtn,
            "bg-indigo-600 text-white hover:bg-indigo-700"
          )}
        >
          {isSubmitting ? (
            <Loader classNames="h-4 w-4 border-white" />
          ) : (
            "Save Profile"
          )}
        </button>
      </footer>
    </form>
  );
}

/* ---------- Small reusable input ---------- */

function SocialInput({ icon: Icon, placeholder, register, error }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-zinc-400" />
        <input
          {...register}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 px-4 py-2 text-sm"
        />
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
