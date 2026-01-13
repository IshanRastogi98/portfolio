"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useReveal = (ref, options = {}) => {
    useEffect(() => {
        if (!ref.current) return;

        const PRESETS = {
            "slide-up": {
                from: { opacity: 0, y: 40 },
                to: { opacity: 1, y: 0 },
                ease: "power3.out",
                duration: 0.9,
            },

            "bounce-up": {
                from: { opacity: 0, y: 50, scale: 0.95 },
                to: { opacity: 1, y: 0, scale: 1 },
                ease: "back.out(2.2)",
                duration: 0.9,
            },

            fade: {
                from: { opacity: 0 },
                to: { opacity: 1 },
                ease: "none",
                duration: 0.6,
            },

            "blur-in": {
                from: { opacity: 0, y: 0, filter: "blur(10px)" },
                to: { opacity: 1, y: 0, filter: "blur(0px)" },
                ease: "power3.out",
                duration: 1,
            },

            "scale-in": {
                from: { opacity: 0, scale: 0.92 },
                to: { opacity: 1, scale: 1 },
                ease: "power2.out",
                duration: 0.7,
            },
        };

        const preset = PRESETS[options.preset] || PRESETS["slide-up"];

        gsap.fromTo(
            ref.current,
            {
                ...preset.from,
                y: options.fromY ?? preset.from.y,
            },
            {
                ...preset.to,
                duration: options.duration ?? preset.duration,
                ease: options.ease ?? preset.ease,
                delay: options.delay ?? 0,
                scrollTrigger: {
                    trigger: ref.current,
                    start: options.start ?? "top 95%",
                    once: options.once ?? true,
                },
            }
        );
    }, [ref]); // ✅ IMPORTANT: do NOT add options here
};
