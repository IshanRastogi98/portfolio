"use client";
import { cn } from "@/lib/utils";
import { ArrowBigDownDash } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const AboutHero = ({ profile }) => {
  const imageRef = useRef(null);
  const curveRef = useRef(null);

  const dpUrl = profile?.display_picture ?? "/display-picture.webp";
  const [dpLoaded, setDpLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = dpUrl;
    img.onload = () => setDpLoaded(true);
  }, [dpUrl]);

  useEffect(() => {
    let requestDisplayFrameId;

    const animate = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // 1. Parallax Image
      if (imageRef.current) {
        imageRef.current.style.transform = `translate3d(0, ${scrollY * 0.5}px, 0)`;
      }

      // 2. Curve Flattening Effect
      if (curveRef.current) {
        // We flatten the curve completely by the time we scroll 1 full screen height
        const rawProgress = scrollY / vh;
        const scaleValue = Math.max(0, 1 - rawProgress);

        curveRef.current.style.transform = `scaleY(${scaleValue})`;
      }

      requestDisplayFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (requestDisplayFrameId) cancelAnimationFrame(requestDisplayFrameId);
    };
  }, []);

  const handleScrollClick = () => {
    const target = document.getElementById("main-content");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[100dvh] w-full overflow-x-hidden overflow-y-clip flex items-center justify-center bg-[#0b0f15]">
      {/* ================= Background Parallax Layer ================= */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={imageRef}
          className="absolute inset-0 w-full h-[120%] -top-[10%] will-change-transform"
        >
          <img
            src={dpUrl}
            alt="Profile"
            className={cn(
              "w-full h-full object-cover object-center",
              "transition-all duration-1000 ease-out",
              dpLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
            )}
            loading="eager"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0b0f15]/90" />
        </div>
      </div>

      {/* ================= The Morphing Stack ================= */}

      {/* 1. The Morpher (Sits ON TOP of the flat bar) */}
      <div
        ref={curveRef}
        // Positioned at bottom-[60px] (mobile) or bottom-[75px] (desktop)
        // This ensures it morphs "into" the navbar below it.
        className={cn(
          "absolute left-0 w-full z-20 pointer-events-none overflow-hidden origin-bottom",
          "bottom-[-2px] md:bottom-[10px]",
          "h-[20vh] md:h-[30vh]"
        )}
        style={{ willChange: "transform" }}
      >
        {/* The Giant Arc */}
        <div
          className={cn(
            "absolute top-0 left-1/2 -translate-x-1/2",
            "w-[300%] h-[500%]",
            "bg-[#0b0f15]",
            "rounded-[100%]"
          )}
        />
      </div>

      {/* 2. The "Remaining" Flat Bar (Navbar Placeholder) */}
      {/* This stays fixed height and does not morph */}
      <div className="absolute -bottom-15 left-0 w-full h-[60px] md:h-[75px] bg-[#0b0f15] z-20" />

      {/* ================= Content ================= */}
      <div className="relative z-30 flex flex-col items-center justify-center text-center px-4 md:px-12 mt-[-10vh]">
        {/* Intro Label */}
        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] md:text-sm font-medium tracking-widest text-gray-300 uppercase mb-4 md:mb-6 animate-fade-in-up">
          Hello, I am
        </span>

        {/* Name Heading */}
        <h1 className="text-[clamp(2.5rem,5vw,5rem)] font-extrabold tracking-tighter text-white leading-[1.1] mb-4 md:mb-6 drop-shadow-2xl">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-purple-400">
            Ishan Rastogi
          </span>
        </h1>

        {/* Description */}
        <p className="text-sm md:text-lg text-gray-200/90 font-light max-w-[90%] md:max-w-2xl mx-auto leading-relaxed drop-shadow-md">
          {profile.intro_line}
        </p>

        {/* Scroll CTA */}
        <button
          onClick={handleScrollClick}
          className={cn(
            "mt-16 md:mt-24 group flex flex-col items-center gap-3",
            "text-sm text-gray-400 hover:text-white transition-colors duration-300",
            "cursor-pointer"
          )}
          aria-label="Scroll to main content"
        >
          <div className="flex flex-col items-center gap-2 pointer-events-none">
            <span className="uppercase tracking-widest text-[10px] md:text-xs opacity-70 group-hover:opacity-100 transition-opacity">
              Explore
            </span>

            <div className="animate-bounce">
              <ArrowBigDownDash className="w-5 h-5 md:w-6 md:h-6" />
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};

export default AboutHero;
