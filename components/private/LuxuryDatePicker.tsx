// FILE: components/private/LuxuryDatePicker.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import { Cake, Calendar, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { formatDisplayDate } from "../../lib/members";

interface LuxuryDatePickerProps {
  id?: string;
  value: string;
  onChange: (isoDate: string) => void;
  hasError?: boolean;
}

type PickerView = "days" | "months" | "years";

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function parseIsoParts(iso: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const d = new Date(year, month, day);
  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) {
    return null;
  }
  return { year, month, day };
}

function toIsoString(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function computeAge(iso: string): number | null {
  const parsed = parseIsoParts(iso);
  if (!parsed) return null;
  const today = new Date();
  let age = today.getFullYear() - parsed.year;
  const mDiff = today.getMonth() - parsed.month;
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < parsed.day)) {
    age -= 1;
  }
  return age >= 0 && age <= 120 ? age : null;
}

/** Custom glassmorphic Birthday-first date picker with fast Year & Month jump grids. */
export default function LuxuryDatePicker({
  id,
  value,
  onChange,
  hasError,
}: LuxuryDatePickerProps) {
  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const minYear = 1925;

  const parsedValue = useMemo(() => parseIsoParts(value), [value]);
  const age = useMemo(() => computeAge(value), [value]);

  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<PickerView>("days");
  const [viewYear, setViewYear] = useState<number>(() => parsedValue?.year ?? 1996);
  const [viewMonth, setViewMonth] = useState<number>(() => parsedValue?.month ?? 0);
  const [yearPageStart, setYearPageStart] = useState<number>(() => {
    const base = parsedValue?.year ?? 1996;
    return Math.floor(base / 12) * 12;
  });
  const [popoverCoords, setPopoverCoords] = useState<{
    top: number;
    left: number;
    width: number;
    openUpward: boolean;
  } | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const syncPosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const popoverWidth = Math.min(Math.max(rect.width, 300), window.innerWidth - 24);
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward = spaceBelow < 340 && rect.top > spaceBelow;
    const left = Math.min(
      Math.max(12, rect.left),
      window.innerWidth - popoverWidth - 12
    );
    const top = openUpward ? rect.top - 8 : rect.bottom + 8;
    setPopoverCoords({ top, left, width: popoverWidth, openUpward });
  };

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }
    const targetYear = parsedValue?.year ?? 1996;
    setViewYear(targetYear);
    setViewMonth(parsedValue?.month ?? 0);
    setYearPageStart(Math.floor(targetYear / 12) * 12);
    setView("days");
    syncPosition();
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        popoverRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        setIsOpen(false);
      }
    };

    const handleReposition = () => syncPosition();

    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [isOpen]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null }> = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push({ day: null });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push({ day });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const yearGrid = useMemo(() => {
    const list: number[] = [];
    for (let y = yearPageStart; y < yearPageStart + 12; y += 1) {
      if (y >= minYear && y <= currentYear) {
        list.push(y);
      }
    }
    return list;
  }, [yearPageStart, currentYear]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      if (viewYear > minYear) {
        setViewYear((y) => y - 1);
        setViewMonth(11);
      }
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    const isAtCurrentMonth =
      viewYear === currentYear && viewMonth >= today.getMonth();
    if (isAtCurrentMonth) return;
    if (viewMonth === 11) {
      if (viewYear < currentYear) {
        setViewYear((y) => y + 1);
        setViewMonth(0);
      }
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDateInFuture = (year: number, month: number, day: number) => {
    const candidate = new Date(year, month, day);
    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );
    return candidate > todayStart;
  };

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
          isOpen
            ? "bg-white dark:bg-[#15151a] border-[#F5A623] ring-2 ring-[#F5A623]/20"
            : hasError
            ? "bg-neutral-50 dark:bg-[#121214] border-red-400 dark:border-red-500/70"
            : "bg-neutral-50 dark:bg-[#121214] border-neutral-200 dark:border-neutral-800 hover:border-[#F5A623]/60"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Cake
            className={`w-4 h-4 shrink-0 ${
              parsedValue ? "text-[#F5A623]" : "text-neutral-400"
            }`}
          />
          {parsedValue ? (
            <span className="font-semibold text-ink dark:text-white truncate">
              {formatDisplayDate(value)}
            </span>
          ) : (
            <span className="text-neutral-400 truncate">
              Select birth date...
            </span>
          )}
        </span>

        <span className="flex items-center gap-2 shrink-0">
          {age !== null && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623]">
              {age} yrs
            </span>
          )}
          <Calendar className="w-4 h-4 text-neutral-400" />
        </span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && popoverCoords && (
              <m.div
                ref={popoverRef}
                initial={{
                  opacity: 0,
                  y: popoverCoords.openUpward ? 6 : -6,
                  scale: 0.97,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: popoverCoords.openUpward ? 4 : -4,
                  scale: 0.97,
                }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{
                  position: "fixed",
                  left: popoverCoords.left,
                  width: popoverCoords.width,
                  ...(popoverCoords.openUpward
                    ? { bottom: window.innerHeight - popoverCoords.top }
                    : { top: popoverCoords.top }),
                }}
                role="dialog"
                aria-label="Choose date of birth"
                className="z-[80] rounded-3xl bg-white/96 dark:bg-[#17171e]/96 backdrop-blur-2xl border border-neutral-200/90 dark:border-neutral-700/80 shadow-[0_24px_65px_rgba(0,0,0,0.38)] p-4 overflow-hidden"
              >
                {/* Top Amber Light Beam */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5A623] to-transparent opacity-80" />

                {/* Header Controls: Month & Year Quick Jump */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setView((v) => (v === "months" ? "days" : "months"))
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                        view === "months"
                          ? "bg-[#F5A623] text-ink"
                          : "bg-neutral-100 dark:bg-white/[0.07] text-ink dark:text-white hover:bg-[#F5A623]/20"
                      }`}
                    >
                      <span>{MONTHS_SHORT[viewMonth]}</span>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setYearPageStart(Math.floor(viewYear / 12) * 12);
                        setView((v) => (v === "years" ? "days" : "years"));
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                        view === "years"
                          ? "bg-[#F5A623] text-ink"
                          : "bg-neutral-100 dark:bg-white/[0.07] text-ink dark:text-white hover:bg-[#F5A623]/20"
                      }`}
                    >
                      <span>{viewYear}</span>
                      <ChevronDown className="w-3 h-3 opacity-70" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={view === "years" ? "Previous years" : "Previous month"}
                      onClick={() => {
                        if (view === "years") {
                          setYearPageStart((s) => Math.max(minYear, s - 12));
                        } else {
                          handlePrevMonth();
                        }
                      }}
                      className="w-7 h-7 rounded-xl bg-neutral-100 dark:bg-white/[0.07] hover:bg-[#F5A623]/20 text-neutral-600 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={view === "years" ? "Next years" : "Next month"}
                      onClick={() => {
                        if (view === "years") {
                          setYearPageStart((s) =>
                            s + 12 <= currentYear ? s + 12 : s
                          );
                        } else {
                          handleNextMonth();
                        }
                      }}
                      className="w-7 h-7 rounded-xl bg-neutral-100 dark:bg-white/[0.07] hover:bg-[#F5A623]/20 text-neutral-600 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Year Quick-Jump Grid */}
                {view === "years" && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-neutral-400 px-1">
                      <span>Select Birth Year</span>
                      <div className="flex items-center gap-1">
                        {[1975, 1985, 1995, 2005].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setYearPageStart(Math.floor(preset / 12) * 12)}
                            className="px-1.5 py-0.5 rounded-md bg-neutral-100 dark:bg-white/[0.06] hover:bg-[#F5A623]/20 hover:text-[#F5A623] text-[10px] font-bold cursor-pointer transition-colors"
                          >
                            {preset}s
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {yearGrid.map((year) => {
                        const isSelected = parsedValue?.year === year;
                        const isViewing = viewYear === year;
                        return (
                          <button
                            key={year}
                            type="button"
                            onClick={() => {
                              setViewYear(year);
                              if (year === currentYear && viewMonth > today.getMonth()) {
                                setViewMonth(today.getMonth());
                              }
                              setView("months");
                            }}
                            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isSelected
                                ? "bg-gradient-to-r from-[#F5A623] to-amber-500 text-ink font-black shadow-sm"
                                : isViewing
                                ? "bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623] border border-[#F5A623]/30"
                                : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/[0.07]"
                            }`}
                          >
                            {year}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Month Quick-Jump Grid */}
                {view === "months" && (
                  <div className="grid grid-cols-3 gap-1.5">
                    {MONTHS_SHORT.map((label, idx) => {
                      const disabled =
                        viewYear === currentYear && idx > today.getMonth();
                      const isSelected =
                        parsedValue?.year === viewYear && parsedValue?.month === idx;
                      const isViewing = viewMonth === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            setViewMonth(idx);
                            setView("days");
                          }}
                          className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                            disabled
                              ? "opacity-30 cursor-not-allowed text-neutral-400"
                              : isSelected
                              ? "bg-gradient-to-r from-[#F5A623] to-amber-500 text-ink font-black shadow-sm cursor-pointer"
                              : isViewing
                              ? "bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623] border border-[#F5A623]/30 cursor-pointer"
                              : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/[0.07] cursor-pointer"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Calendar Day Grid */}
                {view === "days" && (
                  <div>
                    <div className="grid grid-cols-7 gap-1 mb-1">
                      {WEEKDAYS.map((dayName) => (
                        <span
                          key={dayName}
                          className="text-center text-[10px] font-bold uppercase tracking-wider text-neutral-400 py-1"
                        >
                          {dayName}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {calendarCells.map((cell, idx) => {
                        if (cell.day === null) {
                          return <span key={`empty-${idx}`} />;
                        }
                        const dayNum = cell.day;
                        const disabled = isDateInFuture(viewYear, viewMonth, dayNum);
                        const isSelected =
                          parsedValue?.year === viewYear &&
                          parsedValue?.month === viewMonth &&
                          parsedValue?.day === dayNum;
                        const isToday =
                          today.getFullYear() === viewYear &&
                          today.getMonth() === viewMonth &&
                          today.getDate() === dayNum;

                        return (
                          <button
                            key={dayNum}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              onChange(toIsoString(viewYear, viewMonth, dayNum));
                              setIsOpen(false);
                            }}
                            className={`h-8 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
                              disabled
                                ? "opacity-25 cursor-not-allowed text-neutral-400"
                                : isSelected
                                ? "bg-gradient-to-br from-[#F5A623] to-amber-500 text-ink font-black shadow-[0_4px_14px_rgba(245,166,35,0.4)] cursor-pointer"
                                : isToday
                                ? "border border-[#F5A623]/60 text-[#D48C1B] dark:text-[#F5A623] hover:bg-[#F5A623]/15 cursor-pointer"
                                : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/[0.08] cursor-pointer"
                            }`}
                          >
                            {dayNum}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bottom Quick Bar */}
                <div className="mt-3 pt-2.5 border-t border-neutral-200/70 dark:border-neutral-800 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-400 font-medium">
                    Tap month or year above to jump
                  </span>
                  {value && (
                    <button
                      type="button"
                      onClick={() => {
                        onChange("");
                        setIsOpen(false);
                      }}
                      className="font-bold text-neutral-500 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
