import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <header>
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-48 mt-2" />
      </header>

      {/* Form Skeleton */}
      <div className="space-y-8">
        <CategoryBlockSkeleton />
        <CategoryBlockSkeleton />
        <CategoryBlockSkeleton />
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center pt-4">
        <Skeleton className="h-10 w-36" />
        <Skeleton className="h-10 w-28" />
      </div>
    </section>
  );
}

function CategoryBlockSkeleton() {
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
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-9 w-9" />
      </div>

      {/* Skills */}
      <div className="space-y-3 pt-2">
        <div className="flex gap-2">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-9" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-9" />
        </div>
      </div>

      {/* Add Skill Button */}
      <Skeleton className="h-9 w-28" />
    </section>
  );
}
