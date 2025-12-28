import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <section className="space-y-10">
      {/* Header */}
      <header>
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-48 mt-2" />
      </header>

      {/* Form Skeleton */}
      <div className="space-y-12">
        {/* Social Links */}
        <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </section>

        {/* Additional Links */}
        <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-4">
          <Skeleton className="h-6 w-40" />
          <div className="flex gap-3">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-10" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-10" />
          </div>
          <Skeleton className="h-10 w-28" />
        </section>

        {/* Short About */}
        <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-2">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-24 w-full" />
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-12" />
          </div>
        </section>

        {/* Generated About */}
        <section className="rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur border border-black/10 dark:border-white/10 p-6 space-y-2">
          <Skeleton className="h-6 w-56" />
          <Skeleton className="h-48 w-full" />
        </section>

        {/* Actions */}
        <footer className="flex justify-end">
          <Skeleton className="h-10 w-28" />
        </footer>
      </div>
    </section>
  );
}
