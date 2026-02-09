"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { SkillsSchema } from "@/schemas/skillsSchema";
import { Plus, Save } from "lucide-react";
import { genericBtn } from "@/configs/uiTokens";
import SkillCategoryCard from "./SkillCategoryCard";
import DashboardHeader from "@/components/admin/DashboardHeader";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { updateSkills } from "@/lib/firestore/write/skills";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePointerType } from "@/hooks/usePointerType";

export default function SkillsForm({ skillsFetched }) {
  const { isTouch } = usePointerType();
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(SkillsSchema),
    defaultValues: {
      categories: [],
    },
    mode: "onChange",
  });

  const {
    fields: categoryFields,
    append: appendCategory,
    remove: removeCategory,
  } = useFieldArray({
    control,
    name: "categories",
  });

  const onSubmit = async (data) => {
    try {
      await updateSkills(data);
      toast.success("Skills updated successfully");
      reset(data); // Reset dirty state with new data
    } catch (error) {
      toast.error(error?.message || "Failed to update skills");
    }
  };

  useEffect(() => {
    if (!skillsFetched) return;
    reset({
      categories: skillsFetched.categories ?? [],
    });
  }, [skillsFetched, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <DashboardHeader
        title="Skills & Technologies"
        description="Manage your technical expertise. Categorize your skills to display them effectively on your profile."
        backUrl="/admin/dashboard"
      >
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => appendCategory({ category: "", skills: [""] })}
            className="flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium border border-white/10 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>Add Category</span>
          </button>

          <button
            type="submit"
            disabled={isSubmitting || !isDirty}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold shadow-lg transition-all",
              isSubmitting || !isDirty
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed shadow-none"
                : "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-purple-500/20 hover:shadow-purple-500/30 hover:scale-[1.02]"
            )}
          >
            {isSubmitting ? (
              <Loader loadingText="Saving..." classNames="h-4 w-4 border-white/30" />
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </DashboardHeader>

      {/* Main Grid */}
      {categoryFields.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 bg-white/2 border border-white/5 rounded-3xl"
        >
          <div className="h-20 w-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <Plus className="h-10 w-10 text-white/20" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Skills Added</h3>
          <p className="text-gray-400 mb-6">Start by creating your first skill category.</p>
          <button
            type="button"
            onClick={() => appendCategory({ category: "", skills: [""] })}
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            + Create Category
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {categoryFields.map((category, categoryIndex) => (
              <SkillCategoryCard
                key={category.id}
                isTouch={isTouch}
                control={control}
                register={register}
                categoryIndex={categoryIndex}
                errors={errors}
                onRemove={() => removeCategory(categoryIndex)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </form>
  );
}
