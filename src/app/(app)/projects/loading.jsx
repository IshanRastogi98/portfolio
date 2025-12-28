import Navbar from "@/components/Navbar";
import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-purple-700/40 blur-3xl rounded-full -translate-x-1/3 -translate-y-1/3"></div>

      <section
        className="
        w-full min-h-screen relative flex items-center justify-center
        overflow-hidden px-6 py-24 md:py-32
        "
      >
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        <div
          className="
            relative z-10 max-w-6xl w-full p-8 sm:p-10 md:p-14
            rounded-3xl bg-white/10 backdrop-blur-2xl
            border border-white/20 shadow-2xl
          "
        >
          <Skeleton className="h-14 w-64 mx-auto mb-12" />

          {/* PROJECT GRID SKELETON */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-xl bg-white/5 p-6">
                <Skeleton className="h-8 w-3/4 mb-4" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
                <div className="flex flex-wrap gap-2 mt-4">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
