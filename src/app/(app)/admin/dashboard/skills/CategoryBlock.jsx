import { genericBtn } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray } from "react-hook-form";

export default function CategoryBlock({
  control,
  register,
  categoryIndex,
  errors,
  onRemove,
}) {
  const {
    fields: skillFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: `categories.${categoryIndex}.skills`,
  });

  return (
    <section
      className="
        rounded-2xl
        bg-white/60 dark:bg-zinc-900/60
        backdrop-blur
        border border-black/10 dark:border-white/10
        p-6
        space-y-4
      "
    >
      {/* Category Header */}
      <div className="flex items-center gap-3">
        <input
          {...register(`categories.${categoryIndex}.category`)}
          placeholder="Category name (e.g. Frontend)"
          className="
            flex-1
            rounded-xl text-lg
            border border-black/10 dark:border-white/10
            bg-white/70 dark:bg-zinc-900/60
            px-4 py-2
          "
        />

        <button type="button" onClick={onRemove} className={genericBtn}>
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Category name error */}
      {errors?.categories?.[categoryIndex]?.category?.message && (
        <p className="text-xs text-red-500">
          {errors.categories[categoryIndex].category.message}
        </p>
      )}
      <p className="text-xs text-gray-600">
        Each Category must have at least one Skill.
      </p>

      {/* Skills */}
      <div className="space-y-3">
        {skillFields.map((skill, skillIndex) => (
          <div key={skill.id}>
            <div className="flex gap-2">
              <input
                {...register(
                  `categories.${categoryIndex}.skills.${skillIndex}`
                )}
                placeholder="Skill (e.g. React)"
                className="
                  flex-1
                  rounded-xl
                  border border-black/10 dark:border-white/10
                  bg-white/70 dark:bg-zinc-900/60
                  px-4 py-2 text-sm
                "
              />

              <button
                type="button"
                onClick={() => remove(skillIndex)}
                className={genericBtn}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {/* Skill item error */}
            {errors?.categories?.[categoryIndex]?.skills?.[skillIndex]
              ?.message && (
              <p className="text-xs text-red-500 mt-1">
                {errors.categories[categoryIndex].skills[skillIndex].message}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Skills array-level error */}
      {errors?.categories?.[categoryIndex]?.skills?.message && (
        <p className="text-xs text-red-500">
          {errors.categories[categoryIndex].skills.message}
        </p>
      )}

      {/* Add Skill */}
      <button
        type="button"
        onClick={() => append("")}
        className={cn(genericBtn, "inline-flex gap-2")}
      >
        <Plus className="h-4 w-4" />
        Add Skill
      </button>
    </section>
  );
}
