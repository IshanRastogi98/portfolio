"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { TimelineSchema } from "@/schemas/timelineSchema";
import { db } from "@/lib/firestore/firestore";
import * as z from "zod";

/* =============================
   Generic reusable field styles
============================= */
const fieldBase =
  "w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40";
const labelBase = "text-xs uppercase tracking-wider text-gray-400";

export default function TimelineEditPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);

  const defaultValues = useMemo(
    () => ({
      company: "",
      role: "",
      location: "",
      start_date: "",
      end_date: "",
      is_current: false,
      description: "",
      is_part_of_journey: true,
      is_part_of_experience: true,
      highlights: [],
      tech_stack: [],
      timeline: {
        order: 0,
        type: "job",
        label: "",
      },
    }),
    []
  );

  const form = useForm({
    resolver: zodResolver(TimelineSchema),
    defaultValues,
  });

  const {
    register,
    control,
    reset,
    handleSubmit,
    watch,
    formState: { errors },
  } = form;

  const highlightsFA = useFieldArray({ control, name: "highlights" });
  const techFA = useFieldArray({ control, name: "tech_stack" });

  /* =============================
     Load existing document
  ============================= */
  useEffect(() => {
    if (!isEdit) return;

    const load = async () => {
      try {
        setLoading(true);
        const ref = doc(db, "portfolio", "profile", "timeline", id);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          toast.error("Timeline entry not found");
          router.push("/admin/dashboard/timeline");
          return;
        }
        reset(snap.data());
      } catch (e) {
        console.error(e);
        toast.error("Failed to load timeline entry");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, isEdit, reset, router]);

  /* =============================
     Submit handler
  ============================= */
  const onSubmit = async (values) => {
    try {
      setLoading(true);

      if (isEdit) {
        const ref = doc(db, "portfolio", "profile", "timeline", id);
        await updateDoc(ref, {
          ...values,
          updated_at: serverTimestamp(),
        });
        toast.success("Timeline updated successfully");
      } else {
        const ref = doc(collection(db, "portfolio", "profile", "timeline"));
        await setDoc(ref, {
          ...values,
          created_at: serverTimestamp(),
        });
        toast.success("Timeline created successfully");
      }

      router.push("/admin/dashboard/timeline");
    } catch (e) {
      console.error(e);
      toast.error("Failed to save timeline entry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white px-4 md:px-10 py-10">
      {/* Blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-2xl" />
      <div className="pointer-events-none absolute top-10 right-8 w-48 h-48 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-2xl" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
            {isEdit ? "Edit Timeline Entry" : "Create Timeline Entry"}
          </h1>
          <p className="text-sm text-gray-400 mt-1">Admin timeline editor</p>
        </div>
        <Link
          href="/admin/dashboard/timeline"
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
        >
          <ArrowLeft size={16} /> Back
        </Link>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative z-10 max-w-4xl space-y-8"
      >
        {/* Core Info */}
        <Section title="Core Information">
          <Field label="Company" error={errors.company?.message}>
            <input {...register("company")} className={fieldBase} />
          </Field>
          <Field label="Role" error={errors.role?.message}>
            <input {...register("role")} className={fieldBase} />
          </Field>
          <Field label="Location">
            <input {...register("location")} className={fieldBase} />
          </Field>
        </Section>

        {/* Dates */}
        <Section title="Dates">
          <Field label="Start Date" error={errors.start_date?.message}>
            <input
              type="month"
              {...register("start_date")}
              className={fieldBase}
            />
          </Field>
          <Field label="End Date">
            <input
              type="month"
              {...register("end_date")}
              className={fieldBase}
            />
          </Field>
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <input type="checkbox" {...register("is_current")} /> Currently
            Working
          </label>
        </Section>

        {/* Description */}
        <Section title="Description">
          <textarea
            {...register("description")}
            rows={5}
            className={fieldBase}
          />
        </Section>

        {/* Highlights */}
        <Section title="Highlights">
          {highlightsFA.fields.map((f, i) => (
            <div key={f.id} className="flex gap-2">
              <input {...register(`highlights.${i}`)} className={fieldBase} />
              <button type="button" onClick={() => highlightsFA.remove(i)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => highlightsFA.append("")}
            className="flex items-center gap-2 text-sm text-purple-300"
          >
            <Plus size={16} /> Add highlight
          </button>
        </Section>

        {/* Tech Stack */}
        <Section title="Tech Stack">
          {techFA.fields.map((f, i) => (
            <div key={f.id} className="flex gap-2">
              <input {...register(`tech_stack.${i}`)} className={fieldBase} />
              <button type="button" onClick={() => techFA.remove(i)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => techFA.append("")}
            className="flex items-center gap-2 text-sm text-purple-300"
          >
            <Plus size={16} /> Add tech
          </button>
        </Section>

        {/* Timeline Meta */}
        <Section title="Timeline Settings">
          <Field label="Order">
            <input
              type="number"
              {...register("timeline.order", { valueAsNumber: true })}
              className={fieldBase}
            />
          </Field>
          <Field label="Type">
            <select {...register("timeline.type")} className={fieldBase}>
              <option value="job">Job</option>
              <option value="internship">Internship</option>
              <option value="freelance">Freelance</option>
              <option value="research">Research</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Label">
            <input {...register("timeline.label")} className={fieldBase} />
          </Field>
        </Section>

        {/* Toggles */}
        <Section title="Visibility">
          <label className="flex gap-2 text-sm">
            <input type="checkbox" {...register("is_part_of_journey")} /> Part
            of Journey
          </label>
          <label className="flex gap-2 text-sm">
            <input type="checkbox" {...register("is_part_of_experience")} />{" "}
            Part of Experience
          </label>
        </Section>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 transition text-sm"
        >
          <Save size={16} /> {isEdit ? "Update" : "Create"}
        </motion.button>
      </form>
    </div>
  );
}

/* =============================
   Small reusable layout helpers
============================= */
function Section({ title, children }) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm uppercase tracking-wider text-gray-400">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className={labelBase}>{label}</label>
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
