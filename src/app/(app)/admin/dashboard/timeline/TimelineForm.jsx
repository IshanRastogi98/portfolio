"use client";

import { updateTimeline, addTimeline } from "@/lib/firestore/write/timeline";
import { TimelineSchema } from "@/schemas/timelineSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Loader2, Plus, Trash2, Save, Layout, Calendar, Briefcase, List, Code, AlertCircle, X } from "lucide-react";
import { toast } from "sonner";
import DashboardCard from "@/components/admin/DashboardCard";

const TimelineForm = ({ initialData, onCancel, onSaved }) => {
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
        resolver: zodResolver(TimelineSchema),
        defaultValues: initialData
            ? { ...initialData }
            : {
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
            },
    });

    /* ================= Field Arrays ================= */
    const { fields: highlightFields, append: appendHighlight, remove: removeHighlight } = useFieldArray({ control, name: "highlights" });
    const { fields: techFields, append: appendTech, remove: removeTech } = useFieldArray({ control, name: "tech_stack" });

    /* ================= Watches ================= */
    const isCurrent = useWatch({ control, name: "is_current" });
    const descriptionValue = useWatch({ control, name: "description" });

    /* ================= Submit ================= */
    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            const payload = {
                ...data,
                id: initialData?.id ?? undefined,
                // sanitize arrays
                highlights: data.highlights.filter(h => h && h.trim() !== ""),
                tech_stack: data.tech_stack.filter(t => t && t.trim() !== ""),
            };

            let res;
            if (initialData?.id) {
                await updateTimeline(payload);
                res = initialData.id;
            } else {
                res = await addTimeline(payload);
            }

            onSaved({ ...payload, id: res });
            toast.success(initialData ? "Timeline updated" : "Timeline entry created");
        } catch (err) {
            console.error(err);
            toast.error(err?.message || "Failed to save timeline entry");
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
                        {initialData ? "Edit Timeline Entry" : "New Timeline Entry"}
                    </h2>
                    <p className="text-sm text-zinc-500 mt-1">
                        {initialData ? `Updating ${initialData.role} at ${initialData.company}` : "Add a new experience or journey milestone"}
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
                                Save Entry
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
                                <h3 className="font-bold">Core Info</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className={labelStyle}>Company / Institution</label>
                                    <input {...register("company")} className={inputStyle} placeholder="e.g. Google" />
                                    {errors.company && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.company.message}</p>}
                                </div>
                                <div>
                                    <label className={labelStyle}>Role / Title</label>
                                    <input {...register("role")} className={inputStyle} placeholder="e.g. Senior Engineer" />
                                    {errors.role && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.role.message}</p>}
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className={labelStyle}>Location <span className="text-zinc-600 normal-case font-normal">(Optional)</span></label>
                                <input {...register("location")} className={inputStyle} placeholder="e.g. San Francisco (Remote)" />
                            </div>

                            <div className="mt-4">
                                <div className="flex justify-between items-center mb-1">
                                    <label className={labelStyle}>Description</label>
                                    <span className="text-[10px] text-zinc-600 font-mono">{descriptionValue?.length || 0} chars</span>
                                </div>
                                <textarea {...register("description")} rows={4} className={inputStyle} placeholder="Describe your responsibilities and achievements..." />
                                {errors.description && <p className={errorStyle}><AlertCircle className="h-3 w-3" />{errors.description.message}</p>}
                            </div>
                        </DashboardCard>

                        {/* Highlights */}
                        <DashboardCard>
                            <div className="flex items-center justify-between mb-4 text-emerald-400">
                                <div className="flex items-center gap-2">
                                    <List className="h-5 w-5" />
                                    <h3 className="font-bold">Highlights</h3>
                                </div>
                                <button type="button" onClick={() => appendHighlight("")} className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1">
                                    <Plus className="h-3 w-3" /> Add Highlight
                                </button>
                            </div>
                            <div className="space-y-3">
                                {highlightFields.map((field, index) => (
                                    <div key={field.id} className="flex gap-2">
                                        <div className="flex-1">
                                            <input
                                                {...register(`highlights.${index}`)}
                                                className={inputStyle}
                                                placeholder="e.g. Improved performance by 30%..."
                                            />
                                            {errors.highlights?.[index] && <p className={errorStyle}>{errors.highlights[index]?.message}</p>}
                                        </div>
                                        <button type="button" onClick={() => removeHighlight(index)} className="p-3 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-colors">
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                ))}
                                {highlightFields.length === 0 && (
                                    <div className="py-6 text-center border border-dashed border-white/10 rounded-xl text-zinc-600 text-sm">
                                        No highlights added yet.
                                    </div>
                                )}
                            </div>
                        </DashboardCard>
                    </div>

                    {/* Sidebar: Details */}
                    <div className="space-y-6">
                        <DashboardCard>
                            <div className="flex items-center gap-2 mb-4 text-blue-400">
                                <Briefcase className="h-5 w-5" />
                                <h3 className="font-bold">Timeline Settings</h3>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={labelStyle}>Type</label>
                                    <div className="relative">
                                        <select {...register("timeline.type")} className={cn(inputStyle, "appearance-none bg-black/40")}>
                                            <option value="job">Job</option>
                                            <option value="internship">Internship</option>
                                            <option value="freelance">Freelance</option>
                                            <option value="research">Research</option>
                                            <option value="member">Member</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className={labelStyle}>Timeline Label</label>
                                    <input {...register("timeline.label")} className={inputStyle} placeholder="e.g. Summer 2024" />
                                    {errors.timeline?.label && <p className={errorStyle}>{errors.timeline.label.message}</p>}
                                </div>

                                <div>
                                    <label className={labelStyle}>Sort Order</label>
                                    <input
                                        type="number"
                                        {...register("timeline.order", { valueAsNumber: true })}
                                        className={inputStyle}
                                        placeholder="0"
                                    />
                                    {errors.timeline?.order && <p className={errorStyle}>{errors.timeline.order.message}</p>}
                                </div>

                                <div className="pt-4 border-t border-white/5 space-y-3">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" {...register("is_part_of_journey")} className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-purple-500/50" />
                                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">Show in Journey</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <input type="checkbox" {...register("is_part_of_experience")} className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-purple-500/50" />
                                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">Show in Experience</span>
                                    </label>
                                </div>

                            </div>
                        </DashboardCard>

                        <DashboardCard>
                            <div className="flex items-center gap-2 mb-4 text-orange-400">
                                <Calendar className="h-5 w-5" />
                                <h3 className="font-bold">Dates</h3>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={labelStyle}>Start Date</label>
                                    <input type="text" {...register("start_date")} className={inputStyle} placeholder="e.g. Jan 2024" />
                                    {errors.start_date && <p className={errorStyle}>{errors.start_date.message}</p>}
                                </div>

                                {!isCurrent && (
                                    <div>
                                        <label className={labelStyle}>End Date</label>
                                        <input type="text" {...register("end_date")} className={inputStyle} placeholder="e.g. Dec 2024" />
                                        {errors.end_date && <p className={errorStyle}>{errors.end_date.message}</p>}
                                    </div>
                                )}

                                <div className="pt-2">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative">
                                            <input type="checkbox" {...register("is_current")} className="peer sr-only" />
                                            <div className="w-10 h-6 bg-zinc-700 rounded-full peer-checked:bg-green-500 transition-colors peer-focus:ring-2 peer-focus:ring-green-500/50"></div>
                                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                                        </div>
                                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">Cruently working here</span>
                                    </label>
                                </div>
                            </div>
                        </DashboardCard>

                        <DashboardCard>
                            <div className="flex items-center justify-between mb-4 text-purple-400">
                                <div className="flex items-center gap-2">
                                    <Code className="h-5 w-5" />
                                    <h3 className="font-bold">Tech Stack</h3>
                                </div>
                                {/* Mini add button */}
                                <button type="button" onClick={() => appendTech("")} className="p-1 rounded bg-white/5 hover:bg-purple-500/20 text-zinc-400 hover:text-purple-400 transition-colors">
                                    <Plus className="h-3.5 w-3.5" />
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {techFields.map((field, index) => (
                                    <div key={field.id} className="flex max-w-[140px] relative group h-[30px]">
                                        <input
                                            {...register(`tech_stack.${index}`)}
                                            className="bg-zinc-800 text-xs border-none rounded-l-md py-1 px-2 w-full focus:ring-1 focus:ring-purple-500"
                                            placeholder="Tech..."
                                        />
                                        <button type="button" onClick={() => removeTech(index)} className="bg-zinc-700 px-1.5 rounded-r-md hover:bg-red-500/20 hover:text-red-400 transition-colors h-full flex items-center justify-center">
                                            <X className="h-3 w-3" />
                                        </button>
                                    </div>
                                ))}
                                {techFields.length === 0 && (
                                    <p className="text-xs text-zinc-600">No tech stack items.</p>
                                )}
                            </div>
                        </DashboardCard>

                    </div>
                </div>

            </div>
        </form>
    );
};

export default TimelineForm;
