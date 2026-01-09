"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals children of a container with stagger on scroll
 *
 * @param {React.RefObject} containerRef - ref to parent container
 * @param {Object} options - optional config
 */
export const useRevealChildren = (containerRef, options = {}) => {
    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                containerRef.current.children,
                {
                    opacity: 0,
                    y: options.fromY ?? 30,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: options.duration ?? 0.8,
                    stagger: options.stagger ?? 0.12,
                    ease: options.ease ?? "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: options.start ?? "top 85%",
                        once: true,
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, [containerRef, options]);
};
