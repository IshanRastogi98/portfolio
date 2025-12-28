import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
      <div
        className="
            mt-12 p-6 md:p-10 rounded-3xl
            bg-white/10 backdrop-blur-2xl
            border border-white/20 shadow-2xl
          "
      >
        <Skeleton className="h-8 w-1/2 mb-2" />
        <Skeleton className="h-4 w-3/4 mb-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20 sm:col-span-2" />
        </div>
      </div>
    </div>
  );
}
