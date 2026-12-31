// FILE: components/SmoothScroll.tsx
"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";

import type { SmoothScrollProps } from "../types";

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let lenis: Lenis | null = null;
    let rafId = 0;
    let started = false;
    let fallbackTimer = 0;

    const startLenis = () => {
      if (started) return;
      started = true;
      window.clearTimeout(fallbackTimer);

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    // Defer Lenis rAF loop until splash loader finishes so initial logo animation gets full CPU headroom
    if ((window as unknown as { __zwixo_loader_done?: boolean }).__zwixo_loader_done) {
      startLenis();
    } else {
      window.addEventListener("zwixo_loader_completed", startLenis, { once: true });
      fallbackTimer = window.setTimeout(startLenis, 4000);
    }

    return () => {
      window.removeEventListener("zwixo_loader_completed", startLenis);
      window.clearTimeout(fallbackTimer);
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
