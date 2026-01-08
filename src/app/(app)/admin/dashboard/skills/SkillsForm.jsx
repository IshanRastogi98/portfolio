"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { SkillsSchema } from "@/schemas/skillsSchema";
import { Plus, Trash2 } from "lucide-react";
import { genericBtn } from "@/configs/uiTokens";
import CategoryBlock from "./CategoryBlock";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Loader from "@/components/Loader";
import { updateSkills } from "@/lib/firestore/write/skills";
import { useEffect } from "react";

export default function SkillsForm({ skillsFetched }) {
  //   console.log(skillsFetched, "lllll");
  const {
    control,
    register,
    handleSubmit,
    reset, // ⬅️ IMPORTANT
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(SkillsSchema),
    defaultValues: {
      categories: [],
    },
    shouldFocusError: true,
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
      toast.success("Skills updated");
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
  //   console.log(categoryFields,"ggggg");
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {categoryFields.map((category, categoryIndex) => (
        <CategoryBlock
          key={category.id}
          control={control}
          register={register}
          categoryIndex={categoryIndex}
          errors={errors}
          onRemove={() => removeCategory(categoryIndex)}
        />
      ))}
      {/* Add Category */}
      <button
        type="button"
        onClick={() => appendCategory({ category: "", skills: [""] })}
        className={cn(genericBtn, "inline-flex gap-2")}
      >
        <Plus className="h-4 w-4" />
        Add Category
      </button>

      {/* Save */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(genericBtn, {
            "bg-indigo-600 dark:bg-indigo-600 text-white hover:bg-indigo-700 dark:hover:bg-indigo-700":
              !isSubmitting,
            "bg-indigo-400 dark:bg-indigo-400 text-white cursor-not-allowed":
              isSubmitting,
          })}
        >
          {isSubmitting ? (
            <Loader
              loadingText="Saving ..."
              classNames="h-4 w-4 border-white"
            />
          ) : (
            "Save Skills"
          )}
          
        </button>
      </div>
    </form>
  );
}
