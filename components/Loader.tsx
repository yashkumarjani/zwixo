// FILE: components/Loader.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";

const WORDMARK_LETTERS = [
  { char: "Z", accent: false },
  { char: "W", accent: false },
  { char: "I", accent: false },
  { char: "X", accent: true },
  { char: "O", accent: false },
];

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf1 = 0;
    let raf2 = 0;
    let startTimer = 0;
    let doneTimer = 0;

    const finish = () => {
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
    };

    if (reduceMotion) {
      raf1 = requestAnimationFrame(() => setIsReady(true));
      doneTimer = window.setTimeout(finish, 650);
    } else {
      // Wait for initial mount/hydration frames to settle so Z badge pop-in runs smoothly with zero skipped frames
      startTimer = window.setTimeout(() => {
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setIsReady(true);
            doneTimer = window.setTimeout(finish, 2650);
          });
        });
      }, 150);
    }

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  return (
    <m.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, ease: "easeInOut" }}
      data-lenis-prevent
      role="status"
      aria-busy="true"
      aria-label="Loading ZWIXO Memory Studio"
      className={`zwixo-loader fixed inset-0 z-[9999] flex items-center justify-center bg-[var(--background)] select-none pointer-events-auto overflow-hidden ${
        isReady ? "zwixo-loader-active" : ""
      }`}
    >
      {/* Lightweight radial-gradient ambient glow */}
      <div
        aria-hidden="true"
        className="absolute w-[360px] h-[360px] md:w-[560px] md:h-[560px] rounded-full pointer-events-none"
        style={{ background: "var(--zwixo-glow)" }}
      />

      <div className="relative flex flex-col items-center justify-center z-10">
        {/* Centered flex row: transparent outside the rounded Z badge, zero hard-chop mask */}
        <div className="zwixo-loader-row z-20">
          <div className="zwixo-loader-badge shrink-0 w-[60px] h-[60px] md:w-[76px] md:h-[76px] bg-transparent">
            <svg
              viewBox="0 0 76 76"
              className="w-full h-full block"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="74"
                height="74"
                rx="17"
                className="fill-[#1C1C1E] dark:fill-[#09090B] stroke-transparent dark:stroke-[#F5A623]/45"
                strokeWidth="2"
              />
              <rect x="14" y="16" width="48" height="10" rx="5" fill="#F5A623" />
              <polygon points="52,26 62,26 24,50 14,50" fill="#F5A623" />
              <rect x="14" y="50" width="48" height="10" rx="5" fill="#F5A623" />
              <rect x="50" y="54" width="12" height="8" rx="2" className="fill-[#1C1C1E] dark:fill-[#09090B]" />
              <polygon points="50,56 68,58 50,60" className="fill-[#1C1C1E] dark:fill-[#09090B]" />
            </svg>
          </div>

          <span
            aria-label="ZWIXO"
            className="font-sans font-black text-4xl md:text-5xl -tracking-[0.04em] text-[var(--foreground)] whitespace-nowrap leading-none py-1 flex items-center"
            style={{
              fontFamily: "var(--font-sans)",
              textShadow: "0 0 18px rgba(245, 166, 35, 0.18)",
            }}
          >
            {WORDMARK_LETTERS.map((letter, idx) => (
              <span
                key={letter.char}
                className={`zwixo-loader-letter ${letter.accent ? "text-[#F5A623]" : ""}`}
                style={{ animationDelay: `${0.96 + idx * 0.07}s` }}
              >
                {letter.char}
              </span>
            ))}
          </span>
        </div>

        {/* Tagline */}
        <div className="overflow-hidden mt-3 z-10 py-1">
          <div
            className="zwixo-loader-tagline text-center text-xs md:text-sm tracking-[0.2em] font-light text-[var(--foreground)] uppercase"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            snap it · glow it · deliver it
          </div>
        </div>
      </div>
    </m.div>
  );
}
