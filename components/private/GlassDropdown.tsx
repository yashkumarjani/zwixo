// FILE: components/private/GlassDropdown.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface GlassDropdownOption<T extends string = string> {
  value: T;
  label: string;
  badge?: string | number;
  dotClass?: string;
}

interface GlassDropdownProps<T extends string = string> {
  value: T;
  options: ReadonlyArray<GlassDropdownOption<T>>;
  onChange: (value: T) => void;
  icon?: React.ReactNode;
  ariaLabel: string;
  minWidthClass?: string;
}

/** Custom glassmorphic dropdown replacing native browser <select> menus. */
export default function GlassDropdown<T extends string = string>({
  value,
  options,
  onChange,
  icon,
  ariaLabel,
  minWidthClass = "min-w-[160px]",
}: GlassDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
          isOpen
            ? "bg-white dark:bg-[#1e1e26] border-[#F5A623] text-ink dark:text-white shadow-[0_0_0_3px_rgba(245,166,35,0.14)]"
            : "bg-white/85 dark:bg-[#1a1a21]/90 border-neutral-200/80 dark:border-neutral-800 text-ink dark:text-neutral-100 hover:border-[#F5A623]/60"
        }`}
      >
        <span className="inline-flex items-center gap-1.5 truncate">
          {icon && <span className="text-[#F5A623] shrink-0">{icon}</span>}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-neutral-400 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#F5A623]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="listbox"
            aria-label={ariaLabel}
            className={`absolute right-0 mt-2 ${minWidthClass} max-h-64 overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#181820]/95 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-700/80 shadow-[0_18px_45px_rgba(0,0,0,0.22)] p-1.5 z-50`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623] font-bold"
                      : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100/90 dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {opt.dotClass && (
                      <span className={`w-2 h-2 rounded-full shrink-0 ${opt.dotClass}`} />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>

                  <span className="flex items-center gap-1.5 shrink-0">
                    {opt.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                          isSelected
                            ? "bg-[#F5A623]/20 text-[#D48C1B] dark:text-[#F5A623]"
                            : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                        }`}
                      >
                        {opt.badge}
                      </span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#F5A623]" />}
                  </span>
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
