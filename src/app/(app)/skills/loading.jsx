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
        {/* Glow Backgrounds */}
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        {/* Glass Card */}
        <div
          className="
            relative z-10 max-w-5xl w-full p-8 sm:p-10 md:p-14 
            rounded-3xl bg-white/10 backdrop-blur-2xl 
            border border-white/20 shadow-2xl
          "
        >
          <Skeleton className="h-14 w-64 mx-auto mb-12 bg-purple-200/20" />

          {/* SKILL GRID SKELETON */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="
        group p-6 rounded-2xl 
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl
        
      "
              >
                <Skeleton className="h-8 w-3/4 mb-4 bg-purple-200/20" />
                <ul className="space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <li
                      key={i}
                      className="hover:text-purple-200 transition-colors"
                    >
                      •<Skeleton className="h-5 w-full bg-gray-300/20" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
