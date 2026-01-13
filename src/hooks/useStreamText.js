"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useEffect } from "react";


gsap.registerPlugin(ScrollTrigger);

/**
 * Streams text content on scroll with presets
 * * @param {React.RefObject} textRef - Reference to the element containing text
 * @param {Object} options - Animation configuration
 */
export const useStreamText = (textRef, options = {}) => {
    // Destructure options to ensure stable dependencies
    const {
        type = "words",
        duration,
        stagger,
        ease,
        start,
        once,
        delay
    } = options;

    useEffect(() => {
        const el = textRef.current;
        if (!el) return;

        // 1. Capture the original text so we can restore it on cleanup.
        // This prevents "span inside span" bugs during re-renders.
        const originalText = el.textContent;

        const ctx = gsap.context(() => {
            if (!originalText) return;

            // -------- SPLIT TEXT --------
            let units = [];

            // Handle "chars" vs "words" splitting
            if (type.includes("chars")) {
                units = originalText.split("");
                el.innerHTML = units
                    .map((c) =>
                        c === " " ? "&nbsp;" : `<span class="inline-block char">${c}</span>`
                    )
                    .join("");
            } else {
                units = originalText.split(" ");
                el.innerHTML = units
                    .map((w) => `<span class="inline-block word">${w}&nbsp;</span>`)
                    .join("");
            }

            // Select the newly created spans
            const targets = el.querySelectorAll("span");

            // -------- PRESETS --------
            const PRESETS = {
                chars: {
                    from: { opacity: 0 },
                    to: { opacity: 1 },
                    stagger: 0.03,
                    ease: "power2.out",
                },
                words: {
                    from: { opacity: 0, y: 10 },
                    to: { opacity: 1, y: 0 },
                    stagger: 0.05,
                    ease: "power3.out",
                },
                "words-bounce": {
                    from: { opacity: 0, y: 30, scale: 0.95 },
                    to: { opacity: 1, y: 0, scale: 1 },
                    stagger: 0.06,
                    ease: "back.out(1.7)",
                },
                fade: {
                    from: { opacity: 0 },
                    to: { opacity: 1 },
                    stagger: 0.04,
                    ease: "none",
                },
                "slide-up": {
                    from: { opacity: 0, y: 40 },
                    to: { opacity: 1, y: 0 },
                    stagger: 0.05,
                    ease: "power3.out",
                },
                "blur-in": {
                    from: { opacity: 0.1, filter: "blur(30px)" },
                    to: { opacity: 1, filter: "blur(0px)" },
                    stagger: 0.04,
                    ease: "power2.out",
                },
            };

            const preset = PRESETS[type] || PRESETS.words;

            // Apply initial state immediately to prevent FOUC (Flash of Unstyled Content)
            gsap.set(targets, preset.from);

            // Refresh ScrollTrigger to account for the new DOM layout/height
            ScrollTrigger.refresh();

            ScrollTrigger.create({
                trigger: el,
                start: start ?? "top 75%",
                once: once ?? true,

                onEnter: () => {
                    gsap.to(targets, {
                        ...preset.to,
                        duration: duration ?? 0.6,
                        stagger: stagger ?? preset.stagger,
                        ease: ease ?? preset.ease,
                        delay: delay ?? 0,
                    });
                },
            });
        }, textRef);

        // CLEANUP: Revert GSAP and restore original text
        return () => {
            ctx.revert();
            el.textContent = originalText;
        };
    }, [textRef, type, duration, stagger, ease, start, once]);
};