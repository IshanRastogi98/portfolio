"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useRevealChildren = (containerRef, options = {}) => {
    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            const items = gsap.utils.toArray(containerRef.current.children);
            if (!items.length) return;

            gsap.set(items, {
                opacity: 0,
                y: options.fromY ?? 40,
                scale: options.fromScale ?? 0.94,
            });

            ScrollTrigger.create({
                trigger: containerRef.current,
                start: options.start ?? "top 70%",
                once: options.once ?? true,

                onEnter: () => {
                    gsap.to(items, {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: options.duration ?? 0.9,
                        stagger: options.stagger ?? 0.12,
                        ease: options.ease ?? "back.out(1.6)",
                        overwrite: "auto",
                    });
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, [containerRef]); // ✅ FIXED
};
