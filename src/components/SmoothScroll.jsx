"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5, // lower = faster scroll response
      smooth: true,
      smoothTouch: true,
      touchMultiplier: 3, // faster scroll on touchpad/mouse wheel
      easing: (t) => 1 - Math.pow(1 - t, 2), // faster ease-out
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return null;
}
