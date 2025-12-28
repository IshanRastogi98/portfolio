import Navbar from "@/components/Navbar";
import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen relative bg-[#0b0f15] text-white">
      <Navbar />

      {/* ===== Ambient background blobs ===== */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute top-32 right-12 w-72 h-72 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-3xl" />

      {/* ================================================= */}
      {/* ABOUT CARD SKELETON                               */}
      {/* ================================================= */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24">
        <div
          className="
            rounded-[28px]
            bg-gradient-to-br from-white/12 via-white/6 to-white/3
            backdrop-blur-md
            border border-white/20
            shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
            shadow-[0_8px_40px_rgba(0,0,0,0.35)]
            px-6 md:px-10 py-10
          "
        >
          {/* ===== IMAGE SKELETON ===== */}
          <div className="relative flex justify-center">
            <div className="scale-70 relative w-[220px] h-[220px] md:w-[360px] md:h-[360px] lg:w-[460px] lg:h-[460px]">
              {/* soft background blob */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-700/35 to-fuchsia-500/20 blur-3xl -z-20" />
              <Skeleton className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-[110px] h-[110px] md:w-[170px] md:h-[170px] lg:w-64 lg:h-64 bg-white/10" />
            </div>
          </div>

          {/* Divider */}
          <div className="mt-2 md:mt-6 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* ===== INFO GLASS CARDS SKELETON ===== */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-10 w-full bg-white/10 rounded-xl" />
            <Skeleton className="h-10 w-full bg-white/10 rounded-xl" />
            <Skeleton className="h-10 w-full bg-white/10 rounded-xl" />
            <Skeleton className="h-10 w-full bg-white/10 rounded-xl" />
          </div>

          {/* ===== MORE ABOUT ME SKELETON ===== */}
          <Skeleton className="mt-14 h-6 w-36 mx-auto bg-white/10 rounded-md" />

          {/* ===== MARKDOWN CONTENT SKELETON ===== */}
          <div className="mt-6 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-white/10 via-white/6 to-white/3 border border-white/20">
            <div className="space-y-3">
              <Skeleton className="h-4 w-full bg-white/10" />
              <Skeleton className="h-4 w-full bg-white/10" />
              <Skeleton className="h-4 w-5/6 bg-white/10" />
              <Skeleton className="h-4 w-3/4 bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FOOTER SKELETON                                 */}
      {/* ================================================= */}
      <footer className="relative z-10 mt-24 border-t border-white/10">
        <Skeleton className="w-full h-96 bg-white/10" />
      </footer>
    </div>
  );
}
