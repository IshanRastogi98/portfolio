import Navbar from "@/components/Navbar";
import { Skeleton } from "@/components/Skeleton";
import Footer from "@/components/Footer";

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
        <div className="absolute bottom-50 -right-10 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        {/* Glass Card */}
        <div
          className="
            relative z-10 max-w-4xl w-full p-8 sm:p-10 md:p-14 
            rounded-3xl bg-white/10 backdrop-blur-2xl 
            border border-white/20 shadow-2xl
          "
        >
          {/* Heading */}
          <Skeleton className="h-14 w-3/5 mb-8 bg-purple-200/20" />

          {/* Paragraphs */}
          <div className="space-y-3 mb-6">
            <Skeleton className="h-5 w-full bg-gray-200/20" />
            <Skeleton className="h-5 w-5/6 bg-gray-200/20" />
            <Skeleton className="h-5 w-3/4 bg-gray-200/20" />
          </div>
          

          {/* Contact Form Skeleton */}
          <Skeleton className="h-10 w-2/5 mb-6 mt-12 bg-purple-300/20" />
          

          <div className="space-y-6">
            {/* Email */}
            <div>
              <Skeleton className="h-6 w-24 mb-2 bg-purple-200/20" />
              <Skeleton className="w-full h-14 rounded-2xl bg-white/10" />
            </div>

            {/* Message */}
            <div>
                <Skeleton className="h-6 w-32 mb-2 bg-purple-200/20" />
                <Skeleton className="w-full h-36 rounded-2xl bg-white/10" />
            </div>

            {/* Submit Button */}
            <Skeleton className="w-full h-16 rounded-2xl bg-white/20" />
          </div>

        </div>
      </section>
      <Footer />
    </div>
  );
}
