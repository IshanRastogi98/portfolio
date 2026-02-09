"use client";

import { useFieldArray } from "react-hook-form";
import { Plus, Trash2, X } from "lucide-react";
import DashboardCard from "@/components/admin/DashboardCard";
import { genericBtn } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

export default function SkillCategoryCard({
    control,
    register,
    categoryIndex,
    errors,
    onRemove,
    isTouch,
}) {
    const {
        fields: skillFields,
        append,
        remove,
    } = useFieldArray({
        control,
        name: `categories.${categoryIndex}.skills`,
    });

    const categoryError = errors?.categories?.[categoryIndex]?.category?.message;
    const skillsError = errors?.categories?.[categoryIndex]?.skills?.message;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            whileHover={!isTouch && { y: -4 }}
            whileTap={!isTouch && { y: 0 }}
        >
            <DashboardCard className="relative h-full flex flex-col group border-white/5 bg-black/20 hover:bg-white/3 transition-all duration-300">
                {/* Header: Category Name + Delete */}
                <div className="flex items-start justify-between gap-3 mb-6">
                    <div className="flex-1 space-y-1">
                        <input
                            {...register(`categories.${categoryIndex}.category`)}
                            placeholder="Category Name"
                            className={cn(
                                "w-full bg-transparent text-xl font-bold text-white placeholder:text-zinc-600 focus:outline-hidden focus:ring-0 border-b border-transparent focus:border-purple-500/50 transition-all px-0 py-1",
                                categoryError && "border-red-500/50"
                            )}
                        />
                        {categoryError && (
                            <span className="text-xs text-red-400 block">{categoryError}</span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onRemove}
                        className="p-2.5 rounded-lg bg-red-500/10 text-red-400 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity hover:bg-red-500/20 touch-manipulation"
                        title="Remove Category"
                        aria-label="Remove Category"
                    >
                        <Trash2 className="h-5 w-5" />
                    </button>
                </div>

                {/* Skills Grid */}
                <div className="flex-1">
                    <div className="flex flex-wrap gap-2">
                        <AnimatePresence mode="popLayout">
                            {skillFields.map((skill, skillIndex) => {
                                const skillError =
                                    errors?.categories?.[categoryIndex]?.skills?.[skillIndex]
                                        ?.message;

                                return (
                                    <motion.div
                                        key={skill.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className={cn(
                                            "group/skill relative flex items-center bg-white/5 border border-white/5 rounded-lg pl-3 pr-1 py-1 focus-within:bg-white/10 focus-within:border-purple-500/30 transition-colors",
                                            skillError && "border-red-500/30 bg-red-500/5"
                                        )}
                                    >
                                        <input
                                            {...register(
                                                `categories.${categoryIndex}.skills.${skillIndex}`
                                            )}
                                            placeholder="Skill"
                                            className="bg-transparent text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-hidden min-w-[60px] max-w-[120px]"
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    append(""); // Add new skill on Enter
                                                } else if (
                                                    e.key === "Backspace" &&
                                                    e.currentTarget.value === ""
                                                ) {
                                                    e.preventDefault();
                                                    remove(skillIndex); // Remove on Backspace if empty
                                                }
                                            }}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => remove(skillIndex)}
                                            className="ml-1 p-2 rounded-md text-zinc-500 opacity-100 lg:opacity-0 lg:group-hover/skill:opacity-100 hover:text-red-400 hover:bg-white/5 transition-all touch-manipulation"
                                            aria-label={`Remove ${skill.name || "skill"}`}
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>

                        {/* Add Skill Button */}
                        <button
                            type="button"
                            onClick={() => append("")}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-white/10 text-zinc-500 text-sm hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add</span>
                        </button>
                    </div>
                </div>

                {/* Footer: Validation & Status */}
                {(skillsError || skillFields.length === 0) && (
                    <div className="mt-4 pt-3 border-t border-white/5">
                        {skillsError ? (
                            <p className="text-xs text-red-400">{skillsError}</p>
                        ) : (
                            <p className="text-xs text-zinc-600">
                                Add at least one skill to this category.
                            </p>
                        )}
                    </div>
                )}
            </DashboardCard>
        </motion.div>
    );
}
