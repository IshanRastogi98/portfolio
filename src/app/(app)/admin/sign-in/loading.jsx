import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden text-white">
      <div className="absolute w-72 h-72 bg-purple-700/40 blur-3xl rounded-full -top-10 -left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-700/40 blur-3xl rounded-full bottom-10 right-10"></div>
      <div
        className="
          relative z-10 max-w-md w-full
          bg-white/10 backdrop-blur-xl
          border border-white/20 shadow-2xl
          rounded-3xl px-8 py-10
        "
      >
        <Skeleton className="h-8 w-48 mx-auto bg-white/10" />
        <Skeleton className="h-4 w-64 mx-auto mt-4 bg-white/10" />

        <div className="flex flex-col gap-5 mt-8">
          <div className="relative">
            <Skeleton className="h-12 w-full bg-white/10 rounded-xl" />
          </div>
          <div className="relative">
            <Skeleton className="h-12 w-full bg-white/10 rounded-xl" />
          </div>
          <Skeleton className="h-12 w-full mt-4 bg-white/10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
