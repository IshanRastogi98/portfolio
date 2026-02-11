"use client";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "../SectionHeading";
import { ChevronDown, ChevronUp } from "lucide-react";

const AboutStory = ({ markdown }) => {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-6 md:px-12 py-20 md:py-28"
    >
      {/* Background Decor */}
      <div className="pointer-events-none absolute right-0 top-1/4 w-[300px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeading>My Story</SectionHeading>
        </div>

        {/* Glassmorphic Container */}
        <div
          className={cn(
            "relative",
            "p-6 md:p-10 lg:p-12",
            "rounded-[30px]",
            "bg-white/5 backdrop-blur-xl",
            "border border-white/10",
            "shadow-2xl",
            "transition-all duration-500 ease-in-out"
          )}
        >
          {/* Content Wrapper with Clamp Logic 
            - We use max-h to clamp. 
            - 'mask-image' creates the fade-out effect at the bottom when collapsed.
          */}
          <div
            className={cn(
              "relative overflow-hidden transition-all duration-700 ease-in-out",
              isExpanded ? "max-h-none" : "max-h-[60vh] md:max-h-[70vh]"
            )}
            style={{
              maskImage: isExpanded
                ? "none"
                : "linear-gradient(to bottom, black 60%, transparent 100%)",
              WebkitMaskImage: isExpanded
                ? "none"
                : "linear-gradient(to bottom, black 60%, transparent 100%)",
            }}
          >
            <article
              className={cn(
                "prose prose-invert",
                "max-w-none",
                "prose-p:text-sm sm:prose-p:text-base md:prose-p:text-lg",
                "prose-headings:text-white",
                "prose-p:text-gray-300 prose-p:leading-relaxed",
                "prose-strong:text-white prose-strong:font-semibold",
                "prose-a:text-purple-400 prose-a:no-underline hover:prose-a:text-purple-300 hover:prose-a:underline",
                "prose-blockquote:border-l-purple-500 prose-blockquote:bg-white/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg",
                "prose-li:text-gray-300",
                "prose-code:text-purple-300 prose-code:bg-purple-900/20 prose-code:px-1 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none",
                "prose-headings:mt-8 prose-headings:mb-4",
                "prose-p:my-6",
                "pb-4"
              )}
            >
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </article>
          </div>

          {/* Toggle Button Area */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                "group flex items-center gap-2",
                "px-6 py-3",
                "rounded-full",
                "bg-white/5 hover:bg-white/10",
                "border border-white/10 hover:border-purple-500/30",
                "text-sm font-medium text-gray-300 hover:text-white",
                "transition-all duration-300",
                "backdrop-blur-md"
              )}
            >
              <span>{isExpanded ? "Read Less" : "Read More"}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-purple-400 group-hover:-translate-y-1 transition-transform" />
              ) : (
                <ChevronDown className="w-4 h-4 text-purple-400 group-hover:translate-y-1 transition-transform" />
              )}
            </button>
          </div>

          {/* Decorative Corner Element */}
          <div className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-transparent blur-2xl rounded-full pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
