import { Skeleton } from "@/components/Skeleton";
import { Plus } from "lucide-react";

export default function Loading() {
  return (
    <section className="space-y-8">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-4 w-48 mt-2" />
        </div>

        <Skeleton className="h-10 w-32" />
      </header>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
        <ProjectCardSkeleton />
      </div>
    </section>
  );
}

function ProjectCardSkeleton() {
  return (
    <div
      className="
        rounded-2xl p-6
        bg-white/60 dark:bg-zinc-900/60
        backdrop-blur
        border border-black/10 dark:border-white/10
        shadow-sm
        flex flex-col justify-between
      "
    >
      <div>
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-full mt-2" />
        <Skeleton className="h-4 w-3/4 mt-1" />

        <div className="flex flex-wrap gap-2 mt-4">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Skeleton className="h-9 w-9" />
        <Skeleton className="h-9 w-9" />
      </div>
    </div>
  );
}