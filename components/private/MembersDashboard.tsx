// FILE: components/private/MembersDashboard.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence, LazyMotion, domMax } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpDown,
  Cake,
  CheckCircle2,
  ChevronDown,
  Crown,
  Download,
  FileSpreadsheet,
  FolderSync,
  MapPin,
  MessageCircle,
  Moon,
  Plus,
  Search,
  Sparkles,
  Sun,
  Upload,
  X,
} from "lucide-react";
import type { ForeverTier, MemberRecord, MembershipType } from "../../types";
import { useTheme } from "../../hooks/useTheme";
import {
  MEMBERSHIP_TABS,
  buildWhatsAppUrl,
  getDaysUntilBirthday,
  getMembershipDisplayLabel,
  getTodayIsoDate,
  membersToCsv,
} from "../../lib/members";
import GlassDropdown, { type GlassDropdownOption } from "./GlassDropdown";
import MemberCard from "./MemberCard";
import MemberModal from "./MemberModal";

type SortMode = "newest" | "birthday" | "name";
type TierFilter = "all" | ForeverTier;

const SORT_OPTIONS: ReadonlyArray<GlassDropdownOption<SortMode>> = [
  { value: "newest", label: "Newest Added" },
  { value: "birthday", label: "Birthday Soon" },
  { value: "name", label: "Name (A–Z)" },
];

const TIER_PILL_STYLES: Record<TierFilter, { label: string; dot?: string }> = {
  all: { label: "All Passes" },
  silver: { label: "Silver", dot: "bg-neutral-400" },
  gold: { label: "Gold Family", dot: "bg-[#F5A623]" },
  obsidian: { label: "Obsidian VIP", dot: "bg-neutral-900 dark:bg-amber-300" },
};

interface MembersDashboardProps {
  initialMembers: MemberRecord[];
}

interface ToastState {
  id: number;
  type: "success" | "error";
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}

function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/** Luxury ZWIXO-styled personal members CRM with animated tabs and VIP Pass cards. */
export default function MembersDashboard({ initialMembers }: MembersDashboardProps) {
  const { theme, toggleTheme } = useTheme();
  const [members, setMembers] = useState<MemberRecord[]>(initialMembers);
  const [activeTab, setActiveTab] = useState<MembershipType>("founding-circle");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [sortBy, setSortBy] = useState<SortMode>("newest");
  const [birthdaysOnly, setBirthdaysOnly] = useState(false);

  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<MemberRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isToastPaused, setIsToastPaused] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);
  const backupMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback(
    (
      type: "success" | "error",
      title: string,
      subtitle: string,
      action?: { label: string; href: string }
    ) => {
      setIsToastPaused(false);
      setToast({
        id: Date.now(),
        type,
        title,
        subtitle,
        actionLabel: action?.label,
        actionHref: action?.href,
      });
    },
    []
  );

  useEffect(() => {
    if (!toast || isToastPaused) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast, isToastPaused]);

  useEffect(() => {
    if (!isBackupOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (backupMenuRef.current && !backupMenuRef.current.contains(e.target as Node)) {
        setIsBackupOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBackupOpen(false);
    };
    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isBackupOpen]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if (isModalOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;
      if (isTyping) return;

      if (e.key === "/") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setEditingMember(null);
        setIsModalOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [isModalOpen]);

  const tabStats = useMemo(() => {
    let founding = 0;
    let forever = 0;
    let foundingBirthdays = 0;
    let foreverBirthdays = 0;
    let nextBirthday: { member: MemberRecord; days: number } | null = null;

    for (const member of members) {
      const days = getDaysUntilBirthday(member.dob);
      const isUpcoming = days !== null && days <= 30;
      if (member.membershipType === "founding-circle") {
        founding += 1;
        if (isUpcoming) foundingBirthdays += 1;
      } else {
        forever += 1;
        if (isUpcoming) foreverBirthdays += 1;
      }

      if (isUpcoming && days !== null) {
        if (!nextBirthday || days < nextBirthday.days) {
          nextBirthday = { member, days };
        }
      }
    }

    return {
      counts: {
        "founding-circle": founding,
        "forever-club": forever,
      },
      birthdaysInTab:
        activeTab === "founding-circle" ? foundingBirthdays : foreverBirthdays,
      nextBirthday,
    };
  }, [members, activeTab]);

  const tabMembers = useMemo(
    () => members.filter((m) => m.membershipType === activeTab),
    [members, activeTab]
  );

  const locationOptions = useMemo<GlassDropdownOption<string>[]>(() => {
    const counts = new Map<string, number>();
    for (const member of tabMembers) {
      const city = member.location.trim();
      if (!city) continue;
      counts.set(city, (counts.get(city) ?? 0) + 1);
    }
    const sorted = Array.from(counts.entries()).sort((a, b) =>
      a[0].localeCompare(b[0])
    );
    return [
      { value: "all", label: "All Cities", badge: tabMembers.length },
      ...sorted.map(([city, count]) => ({
        value: city,
        label: city,
        badge: count,
      })),
    ];
  }, [tabMembers]);

  const tierCounts = useMemo(() => {
    const counts: Record<TierFilter, number> = {
      all: tabMembers.length,
      silver: 0,
      gold: 0,
      obsidian: 0,
    };
    for (const member of tabMembers) {
      const tier = member.foreverTier ?? "gold";
      counts[tier] += 1;
    }
    return counts;
  }, [tabMembers]);

  const filteredMembers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = tabMembers.filter((member) => {
      if (
        activeTab === "forever-club" &&
        tierFilter !== "all" &&
        (member.foreverTier ?? "gold") !== tierFilter
      ) {
        return false;
      }
      if (locationFilter !== "all" && member.location.trim() !== locationFilter) {
        return false;
      }
      if (birthdaysOnly) {
        const days = getDaysUntilBirthday(member.dob);
        if (days === null || days > 30) return false;
      }
      if (!query) return true;

      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      return (
        fullName.includes(query) ||
        member.whatsapp.toLowerCase().includes(query) ||
        member.location.toLowerCase().includes(query) ||
        (member.notes ?? "").toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (birthdaysOnly || sortBy === "birthday") {
        return (
          (getDaysUntilBirthday(a.dob) ?? 999) -
          (getDaysUntilBirthday(b.dob) ?? 999)
        );
      }
      if (sortBy === "name") {
        return `${a.firstName} ${a.lastName}`.localeCompare(
          `${b.firstName} ${b.lastName}`
        );
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tabMembers, activeTab, tierFilter, locationFilter, birthdaysOnly, searchQuery, sortBy]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    locationFilter !== "all" ||
    birthdaysOnly ||
    (activeTab === "forever-club" && tierFilter !== "all");

  const activeTabInfo =
    MEMBERSHIP_TABS.find((t) => t.id === activeTab) ?? MEMBERSHIP_TABS[0];

  const handleTabSwitch = (tabId: MembershipType) => {
    setActiveTab(tabId);
    setLocationFilter("all");
    setTierFilter("all");
    setConfirmDeleteId(null);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setLocationFilter("all");
    setTierFilter("all");
    setBirthdaysOnly(false);
  };

  const handleOpenAdd = () => {
    setEditingMember(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (member: MemberRecord) => {
    setEditingMember(member);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/members?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = (await response.json()) as {
        members?: MemberRecord[];
        error?: string;
      };
      if (!response.ok || !data.members) {
        showToast("error", "Could not remove member", data.error || "Please try again.");
        return;
      }
      setMembers(data.members);
      setConfirmDeleteId(null);
      showToast("success", "Member Removed", "Updated your local members list.");
    } catch {
      showToast("error", "Connection Error", "Network error while removing member.");
    }
  };

  const handleExportJson = () => {
    setIsBackupOpen(false);
    const filename = `zwixo-members-backup-${getTodayIsoDate()}.json`;
    triggerFileDownload(JSON.stringify(members, null, 2), filename, "application/json");
    showToast("success", "Backup Downloaded", filename);
  };

  const handleExportCsv = () => {
    setIsBackupOpen(false);
    const filename = `zwixo-members-${getTodayIsoDate()}.csv`;
    triggerFileDownload(membersToCsv(members), filename, "text/csv;charset=utf-8;");
    showToast("success", "Excel / CSV Exported", filename);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    setIsBackupOpen(false);
    if (!file) return;

    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        showToast("error", "Invalid Backup File", "Backup file must be a valid JSON member list.");
        return;
      }

      const response = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "import",
          mode: "merge",
          members: parsed,
        }),
      });

      const data = (await response.json()) as {
        members?: MemberRecord[];
        importedCount?: number;
        skippedCount?: number;
        error?: string;
      };

      if (!response.ok || !data.members) {
        showToast("error", "Restore Failed", data.error || "Could not restore backup.");
        return;
      }

      setMembers(data.members);
      showToast(
        "success",
        "Backup Restored",
        `Added ${data.importedCount ?? 0} member(s) · ${data.skippedCount ?? 0} skipped.`
      );
    } catch {
      showToast("error", "Invalid File", "Could not read that JSON file.");
    }
  };

  const handleSpotlightClick = () => {
    if (!tabStats.nextBirthday) return;
    setActiveTab(tabStats.nextBirthday.member.membershipType);
    setSearchQuery("");
    setLocationFilter("all");
    setTierFilter("all");
    setBirthdaysOnly(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f8] dark:bg-[#0b0b0e] text-ink dark:text-neutral-100 transition-colors duration-300 relative overflow-x-hidden">
      {/* Ambient Radial Studio Glows */}
      <div className="pointer-events-none fixed -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[#F5A623]/[0.12] blur-[110px]" />
      <div className="pointer-events-none fixed -bottom-32 -left-32 w-[380px] h-[380px] rounded-full bg-amber-500/[0.08] blur-[110px]" />

      {/* Minimal Glass Top Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-200/70 dark:border-neutral-800/80 bg-white/80 dark:bg-[#121216]/85 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a20] flex items-center justify-center text-neutral-500 hover:text-ink dark:hover:text-white transition-colors"
              title="Back to ZWIXO Website"
              aria-label="Back to ZWIXO Website"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black tracking-tight">
                ZWIXO<span className="text-[#F5A623]">.</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#F5A623]/12 text-[#D48C1B] dark:text-[#F5A623] border border-[#F5A623]/25">
                Studio CRM
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative" ref={backupMenuRef}>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => setIsBackupOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a20] text-neutral-700 dark:text-neutral-200 hover:border-[#F5A623]/60 transition-colors cursor-pointer"
              >
                <FolderSync className="w-3.5 h-3.5 text-[#F5A623]" />
                <span className="hidden sm:inline">Backup</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${
                    isBackupOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isBackupOpen && (
                  <m.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white/95 dark:bg-[#181820]/95 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-700/80 shadow-[0_18px_45px_rgba(0,0,0,0.22)] p-1.5 z-40"
                  >
                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100/90 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <FileSpreadsheet className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Download Excel / CSV</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100/90 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#F5A623] shrink-0" />
                      <span>Download Backup (.json)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => importInputRef.current?.click()}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100/90 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-sky-500 shrink-0" />
                      <span>Restore from Backup (.json)</span>
                    </button>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a20] flex items-center justify-center hover:border-[#F5A623]/60 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F5A623]" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-600" />
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold bg-gradient-to-r from-[#F5A623] via-amber-400 to-[#D48C1B] text-ink shadow-[0_6px_22px_rgba(245,166,35,0.35)] hover:shadow-[0_10px_28px_rgba(245,166,35,0.45)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Add Member</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-7 space-y-6">
        {/* Glass Studio Spotlight Card */}
        <section className="relative rounded-[30px] bg-gradient-to-br from-white via-white to-amber-50/60 dark:from-[#18181e] dark:via-[#141418] dark:to-[#1a160f] border border-neutral-200/80 dark:border-neutral-800/90 p-5 sm:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_16px_45px_rgba(0,0,0,0.4)] overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#F5A623]/15 blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#D48C1B] dark:text-[#F5A623]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ZWIXO Personal Network</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-ink dark:text-white mt-1">
                Members{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] via-amber-400 to-[#D48C1B]">
                  VIP Circle
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                {members.length} total member{members.length === 1 ? "" : "s"} saved locally · Instant WhatsApp &amp; birthday tracking.
              </p>
            </div>

            {tabStats.nextBirthday ? (
              <button
                type="button"
                onClick={handleSpotlightClick}
                className="self-start md:self-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F5A623]/12 hover:bg-[#F5A623]/20 border border-[#F5A623]/35 text-left transition-all cursor-pointer shrink-0"
              >
                <span className="w-9 h-9 rounded-xl bg-[#F5A623] text-ink flex items-center justify-center shrink-0 shadow-xs">
                  <Cake className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#D48C1B] dark:text-[#F5A623]">
                    Next Birthday
                  </span>
                  <span className="block text-xs font-black text-ink dark:text-white">
                    {tabStats.nextBirthday.member.firstName}{" "}
                    {tabStats.nextBirthday.member.lastName}{" "}
                    <span className="text-[#D48C1B] dark:text-[#F5A623]">
                      {tabStats.nextBirthday.days === 0
                        ? "· Today!"
                        : `· in ${tabStats.nextBirthday.days}d`}
                    </span>
                  </span>
                </div>
              </button>
            ) : (
              <div className="self-start md:self-auto px-4 py-2.5 rounded-2xl bg-neutral-100/80 dark:bg-white/[0.04] border border-neutral-200/70 dark:border-neutral-800 text-xs font-semibold text-neutral-500 dark:text-neutral-400 shrink-0">
                🎂 No birthdays in the next 30 days
              </div>
            )}
          </div>
        </section>

        {/* Animated 2-Tab Membership Switcher */}
        <LazyMotion features={domMax} strict>
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MEMBERSHIP_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = tabStats.counts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabSwitch(tab.id)}
                  className={`relative p-4 sm:p-5 rounded-3xl border text-left transition-colors cursor-pointer overflow-hidden ${
                    isActive
                      ? "border-[#F5A623] shadow-[0_12px_34px_rgba(245,166,35,0.16)]"
                      : "bg-white/65 dark:bg-[#15151a]/65 border-neutral-200/80 dark:border-neutral-800/80 hover:bg-white dark:hover:bg-[#18181e]"
                  }`}
                >
                  {isActive && (
                    <m.div
                      layoutId="active-membership-glow"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-br from-white via-white to-amber-50/80 dark:from-[#211c12] dark:via-[#17161a] dark:to-[#121216]"
                    />
                  )}
                  {isActive && (
                    <m.span
                      layoutId="active-membership-beam"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute top-0 left-5 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#F5A623] to-amber-400 z-10"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-[#F5A623] to-[#D48C1B] text-ink shadow-sm"
                            : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                        }`}
                      >
                        {tab.id === "founding-circle" ? (
                          <Sparkles className="w-5 h-5" />
                        ) : (
                          <Crown className="w-5 h-5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm sm:text-base font-black text-ink dark:text-white truncate">
                          {tab.label}
                        </span>
                        <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                          {tab.id === "founding-circle"
                            ? "One-time lifetime · 20% referral"
                            : "Silver · Gold · Obsidian passes"}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center justify-center min-w-[2.25rem] px-2.5 py-1 rounded-full text-sm font-black shrink-0 ${
                        isActive
                          ? "bg-[#F5A623]/20 text-[#D48C1B] dark:text-[#F5A623]"
                          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                      }`}
                    >
                      {count}
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        </LazyMotion>

        {/* 2026 Glass Command Bar */}
        <section className="relative z-20 rounded-[26px] bg-white/80 dark:bg-[#16161c]/85 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800/90 p-3 shadow-[0_10px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_14px_38px_rgba(0,0,0,0.35)] space-y-2.5">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTabInfo.shortLabel} by name, phone, city, or note...`}
                className="w-full pl-10 pr-14 py-2.5 rounded-2xl bg-neutral-50/90 dark:bg-[#111116] border border-neutral-200/80 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623] focus:bg-white dark:focus:bg-[#15151b] transition-colors"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-ink dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center justify-center px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold text-neutral-400 bg-neutral-200/70 dark:bg-neutral-800 border border-neutral-300/60 dark:border-neutral-700 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  /
                </kbd>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {locationOptions.length > 2 && (
                <GlassDropdown
                  value={locationFilter}
                  options={locationOptions}
                  onChange={setLocationFilter}
                  icon={<MapPin className="w-3.5 h-3.5" />}
                  ariaLabel="Filter by city"
                  minWidthClass="min-w-[175px]"
                />
              )}

              <GlassDropdown
                value={sortBy}
                options={SORT_OPTIONS}
                onChange={setSortBy}
                icon={<ArrowUpDown className="w-3.5 h-3.5" />}
                ariaLabel="Sort members"
                minWidthClass="min-w-[165px]"
              />

              <button
                type="button"
                onClick={() => setBirthdaysOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  birthdaysOnly
                    ? "bg-gradient-to-r from-[#F5A623] to-amber-500 text-ink border-[#F5A623] shadow-[0_6px_18px_rgba(245,166,35,0.28)]"
                    : "bg-white/85 dark:bg-[#1a1a21]/90 border-neutral-200/80 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-[#F5A623]/60"
                }`}
              >
                <Cake className="w-3.5 h-3.5" />
                <span>Birthdays</span>
                {tabStats.birthdaysInTab > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                      birthdaysOnly
                        ? "bg-ink/15 text-ink"
                        : "bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623]"
                    }`}
                  >
                    {tabStats.birthdaysInTab}
                  </span>
                )}
              </button>
            </div>
          </div>

          {(activeTab === "forever-club" || hasActiveFilters) && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-200/60 dark:border-neutral-800/80">
              {activeTab === "forever-club" ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {(Object.keys(TIER_PILL_STYLES) as TierFilter[]).map((tier) => {
                    const active = tierFilter === tier;
                    const cfg = TIER_PILL_STYLES[tier];
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setTierFilter(tier)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#F5A623]/18 text-[#D48C1B] dark:text-[#F5A623] border border-[#F5A623]/40"
                            : "bg-neutral-100/80 dark:bg-white/[0.04] text-neutral-500 dark:text-neutral-400 border border-transparent hover:text-ink dark:hover:text-white"
                        }`}
                      >
                        {cfg.dot && (
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        )}
                        <span>{cfg.label}</span>
                        <span className="opacity-70">{tierCounts[tier]}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="text-[11px] font-medium text-neutral-400 pl-1">
                  Press <kbd className="font-mono font-bold">N</kbd> to add member
                </span>
              )}

              {hasActiveFilters && (
                <div className="flex items-center gap-2.5 ml-auto text-[11px]">
                  <span className="font-semibold text-neutral-500 dark:text-neutral-400">
                    Showing {filteredMembers.length} of {tabMembers.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] hover:bg-[#F5A623]/20 text-neutral-600 dark:text-neutral-300 hover:text-[#D48C1B] dark:hover:text-[#F5A623] font-bold transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Clear filters</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Member VIP Cards Grid or Luxury Empty State */}
        {filteredMembers.length === 0 ? (
          <section className="rounded-[32px] bg-white dark:bg-[#16161b] border border-neutral-200/80 dark:border-neutral-800 p-8 sm:p-12 text-center space-y-5">
            {tabMembers.length === 0 ? (
              <div className="group relative max-w-xs mx-auto rounded-[24px] p-4 bg-gradient-to-br from-[#241e12] via-[#16140e] to-[#0a0907] border border-[#F5A623]/40 shadow-xl text-left overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5A623] to-transparent opacity-80" />
                <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#F5A623]/20 blur-2xl" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/[0.08] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="relative z-10 flex items-center justify-between pb-2.5 border-b border-amber-500/20 mb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-3.5 rounded-[4px] bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-amber-300/80 p-0.5 flex flex-col justify-between">
                      <div className="h-px w-full bg-amber-900/40 rounded-full" />
                      <div className="h-px w-full bg-amber-900/40 rounded-full" />
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-amber-300 uppercase">
                      {activeTab === "founding-circle"
                        ? "FOUNDING CIRCLE"
                        : "FOREVER CLUB"}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-amber-400/80">
                    VIP PASS
                  </span>
                </div>
                <div className="relative z-10 text-xs font-bold text-white">
                  Your Next Member Card
                </div>
                <div className="relative z-10 text-[11px] text-neutral-400 mt-0.5">
                  Name · Birthday · City · 1-tap WhatsApp
                </div>
              </div>
            ) : null}

            <div className="space-y-1.5">
              <h2 className="text-base sm:text-lg font-black text-ink dark:text-white">
                {tabMembers.length === 0
                  ? `No ${activeTabInfo.shortLabel} members yet`
                  : "No matching members found"}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto">
                {tabMembers.length === 0
                  ? `Add your first ${activeTabInfo.shortLabel} member to generate their VIP card here.`
                  : "Clear your search or birthday filter to see all members in this tab."}
              </p>
            </div>

            <div>
              {tabMembers.length === 0 ? (
                <button
                  type="button"
                  onClick={handleOpenAdd}
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#F5A623] via-amber-400 to-[#D48C1B] text-ink shadow-[0_8px_24px_rgba(245,166,35,0.35)] hover:shadow-[0_12px_28px_rgba(245,166,35,0.45)] cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Add First Member</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-neutral-100 dark:bg-neutral-800 text-ink dark:text-white cursor-pointer"
                >
                  Show All Members
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredMembers.map((member, index) => (
                <m.div
                  key={member.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: "easeOut",
                  }}
                >
                  <MemberCard
                    member={member}
                    isDeleting={confirmDeleteId === member.id}
                    onEdit={handleOpenEdit}
                    onToggleDelete={setConfirmDeleteId}
                    onConfirmDelete={handleDelete}
                  />
                </m.div>
              ))}
            </AnimatePresence>
          </section>
        )}

        <p className="text-[11px] text-center text-neutral-400 dark:text-neutral-500 pt-2">
          Saved locally in <code className="font-mono">data/members.json</code> (private &amp; git-ignored).
        </p>
      </main>

      <AnimatePresence>
        {isModalOpen && (
          <MemberModal
            key={editingMember ? editingMember.id : `new-${activeTab}`}
            isOpen={isModalOpen}
            initialTab={activeTab}
            editingMember={editingMember}
            onClose={() => {
              setIsModalOpen(false);
              setEditingMember(null);
            }}
            onSaved={(updatedMembers, savedMember, mode) => {
              setMembers(updatedMembers);
              if (savedMember.membershipType !== activeTab) {
                setActiveTab(savedMember.membershipType);
                setLocationFilter("all");
                setTierFilter("all");
              }
              setIsModalOpen(false);
              setEditingMember(null);
              showToast(
                "success",
                mode === "create" ? "Member Added" : "Member Updated",
                `${savedMember.firstName} ${savedMember.lastName} · ${getMembershipDisplayLabel(savedMember)}`,
                mode === "create"
                  ? {
                      label: "Say Hi",
                      href: buildWhatsAppUrl(savedMember.whatsapp, savedMember.firstName),
                    }
                  : undefined
              );
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Glassmorphic Toast */}
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onMouseEnter={() => setIsToastPaused(true)}
            onMouseLeave={() => setIsToastPaused(false)}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 sm:w-[400px] z-50 rounded-2xl bg-white/90 dark:bg-[#1a1a20]/92 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-700/80 shadow-[0_18px_50px_rgba(0,0,0,0.22)] overflow-hidden"
          >
            <div className="p-3.5 flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  toast.type === "success"
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-red-500/15 text-red-600 dark:text-red-400"
                }`}
              >
                {toast.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <AlertCircle className="w-5 h-5" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-black text-ink dark:text-white leading-tight">
                  {toast.title}
                </p>
                <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 mt-0.5 truncate">
                  {toast.subtitle}
                </p>
              </div>

              {toast.actionHref && toast.actionLabel && (
                <a
                  href={toast.actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[11px] font-extrabold shrink-0 transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>{toast.actionLabel}</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="w-7 h-7 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-ink dark:hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {!isToastPaused && (
              <m.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 4.5, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className={`h-0.5 w-full ${
                  toast.type === "success" ? "bg-[#F5A623]" : "bg-red-500"
                }`}
              />
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
