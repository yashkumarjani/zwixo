// FILE: components/private/MemberCard.tsx
"use client";

import React, { useEffect, useState } from "react";
import {
  Cake,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Trash2,
} from "lucide-react";
import type { MemberRecord } from "../../types";
import {
  buildWhatsAppUrl,
  formatDisplayDate,
  getDaysUntilBirthday,
  getMembershipDisplayLabel,
} from "../../lib/members";

interface MemberCardProps {
  member: MemberRecord;
  isDeleting: boolean;
  onEdit: (member: MemberRecord) => void;
  onToggleDelete: (id: string | null) => void;
  onConfirmDelete: (id: string) => void;
}

function getInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().charAt(0).toUpperCase();
  const last = lastName.trim().charAt(0).toUpperCase();
  return `${first}${last}` || "ZM";
}

interface PassTheme {
  surfaceClass: string;
  topBeamClass: string;
  cornerGlowClass: string;
  passCode: string;
  passCodeClass: string;
  chipClass: string;
  chipInnerClass: string;
  titleClass: string;
  subtitleClass: string;
  metaBoxClass: string;
  isDarkCard: boolean;
}

function getPassTheme(member: MemberRecord): PassTheme {
  if (member.membershipType === "founding-circle") {
    return {
      surfaceClass:
        "bg-gradient-to-br from-[#F5A623]/14 via-white to-amber-500/8 dark:from-[#261f12] dark:via-[#17140e] dark:to-[#0f0d0a] border-[#F5A623]/45 dark:border-[#F5A623]/35 hover:shadow-[0_18px_45px_rgba(245,166,35,0.18)]",
      topBeamClass: "via-[#F5A623]",
      cornerGlowClass: "bg-[#F5A623]/20 dark:bg-[#F5A623]/18",
      passCode: "FOUNDING CIRCLE · LIFETIME",
      passCodeClass: "text-[#D48C1B] dark:text-amber-300",
      chipClass:
        "bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border-amber-300/80",
      chipInnerClass: "bg-amber-900/40",
      titleClass: "text-ink dark:text-white",
      subtitleClass: "text-neutral-600 dark:text-amber-200/75",
      metaBoxClass:
        "bg-white/75 dark:bg-black/30 border-amber-500/15 dark:border-amber-400/15",
      isDarkCard: false,
    };
  }

  if (member.foreverTier === "obsidian") {
    return {
      surfaceClass:
        "bg-gradient-to-br from-neutral-900 via-[#151518] to-black border-amber-400/35 text-white hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)]",
      topBeamClass: "via-amber-400",
      cornerGlowClass: "bg-amber-400/15",
      passCode: "VIP OBSIDIAN · ₹999",
      passCodeClass: "text-amber-300",
      chipClass:
        "bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border-amber-300/70",
      chipInnerClass: "bg-amber-950/45",
      titleClass: "text-white",
      subtitleClass: "text-neutral-400",
      metaBoxClass: "bg-white/[0.06] border-white/10",
      isDarkCard: true,
    };
  }

  if (member.foreverTier === "silver") {
    return {
      surfaceClass:
        "bg-gradient-to-br from-neutral-100 via-white to-neutral-200/50 dark:from-[#202228] dark:via-[#17181c] dark:to-[#111215] border-neutral-300/90 dark:border-neutral-700 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)]",
      topBeamClass: "via-neutral-400",
      cornerGlowClass: "bg-neutral-400/20 dark:bg-neutral-300/10",
      passCode: "SILVER PASS · ₹249",
      passCodeClass: "text-neutral-600 dark:text-neutral-300",
      chipClass:
        "bg-gradient-to-br from-neutral-200 via-neutral-300 to-neutral-400 border-neutral-300/80",
      chipInnerClass: "bg-neutral-600/35",
      titleClass: "text-ink dark:text-white",
      subtitleClass: "text-neutral-500 dark:text-neutral-400",
      metaBoxClass:
        "bg-white/80 dark:bg-black/25 border-neutral-200/80 dark:border-neutral-800",
      isDarkCard: false,
    };
  }

  return {
    surfaceClass:
      "bg-gradient-to-br from-amber-50/90 via-white to-amber-100/45 dark:from-[#221c10] dark:via-[#171510] dark:to-[#100e0a] border-amber-400/50 dark:border-amber-500/30 hover:shadow-[0_18px_45px_rgba(245,166,35,0.15)]",
    topBeamClass: "via-amber-400",
    cornerGlowClass: "bg-[#F5A623]/18 dark:bg-amber-400/15",
    passCode: "GOLD FAMILY · ₹499",
    passCodeClass: "text-[#D48C1B] dark:text-[#F5A623]",
    chipClass:
      "bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 border-amber-300/80",
    chipInnerClass: "bg-amber-900/35",
    titleClass: "text-ink dark:text-white",
    subtitleClass: "text-neutral-600 dark:text-neutral-400",
    metaBoxClass:
      "bg-white/75 dark:bg-black/30 border-amber-500/15 dark:border-amber-400/15",
    isDarkCard: false,
  };
}

/** Luxury ZWIXO Digital Pass card for an individual member. */
export default function MemberCard({
  member,
  isDeleting,
  onEdit,
  onToggleDelete,
  onConfirmDelete,
}: MemberCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const theme = getPassTheme(member);
  const birthdayDays = getDaysUntilBirthday(member.dob);
  const isUpcoming = birthdayDays !== null && birthdayDays <= 30;
  const isBirthdaySoon = birthdayDays !== null && birthdayDays <= 7;

  const birthdayMessage =
    birthdayDays === 0
      ? `Happy Birthday ${member.firstName}! 🎂✨ Wishing you a wonderful year ahead — from ZWIXO!`
      : `Happy Birthday in advance ${member.firstName}! 🎂✨ Wishing you joy & memories — from ZWIXO!`;

  const waHref = isBirthdaySoon
    ? buildWhatsAppUrl(member.whatsapp, member.firstName, birthdayMessage)
    : buildWhatsAppUrl(member.whatsapp, member.firstName);

  const handleCopyPhone = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(member.whatsapp);
        setCopied(true);
        return;
      }
      const textarea = document.createElement("textarea");
      textarea.value = member.whatsapp;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      textarea.remove();
      setCopied(ok);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article
      className={`group relative rounded-[32px] border p-5 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between gap-4 ${theme.surfaceClass}`}
    >
      {/* Top Luxury Light Beam */}
      <div
        className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent ${theme.topBeamClass} to-transparent opacity-80`}
      />

      {/* Corner Ambient Radial Glow */}
      <div
        className={`pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl ${theme.cornerGlowClass}`}
      />

      {/* Hover Refractive Light Sweep */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/[0.08] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

      {/* Micro Digital Pass Header */}
      <div
        className={`relative z-10 flex items-center justify-between pb-2.5 border-b text-[10px] font-mono uppercase tracking-widest ${
          theme.isDarkCard
            ? "border-white/10"
            : "border-neutral-200/70 dark:border-white/10"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-5 h-3.5 rounded-[4px] border p-0.5 shadow-2xs flex flex-col justify-between shrink-0 ${theme.chipClass}`}
          >
            <div className={`h-px w-full rounded-full ${theme.chipInnerClass}`} />
            <div className={`h-px w-full rounded-full ${theme.chipInnerClass}`} />
          </div>
          <span className={`font-extrabold truncate ${theme.passCodeClass}`}>
            {theme.passCode}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(member)}
            aria-label={`Edit ${member.firstName} ${member.lastName}`}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              theme.isDarkCard
                ? "bg-white/10 hover:bg-white/20 text-neutral-300 hover:text-white"
                : "bg-neutral-100/90 dark:bg-white/10 hover:bg-[#F5A623]/20 text-neutral-500 dark:text-neutral-300 hover:text-ink dark:hover:text-white"
            }`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleDelete(isDeleting ? null : member.id)}
            aria-label={`Delete ${member.firstName} ${member.lastName}`}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              theme.isDarkCard
                ? "bg-white/10 hover:bg-red-500/25 text-neutral-300 hover:text-red-300"
                : "bg-neutral-100/90 dark:bg-white/10 hover:bg-red-500/15 text-neutral-500 dark:text-neutral-300 hover:text-red-500"
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Member Identity */}
      <div className="relative z-10 flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F5A623] to-[#D48C1B] text-ink font-black text-sm flex items-center justify-center shadow-[0_6px_18px_rgba(245,166,35,0.3)] shrink-0">
          {getInitials(member.firstName, member.lastName)}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className={`text-base font-black truncate ${theme.titleClass}`}>
            {member.firstName} {member.lastName}
          </h3>
          <p className={`text-[11px] font-semibold truncate ${theme.subtitleClass}`}>
            {getMembershipDisplayLabel(member)}
          </p>
        </div>
        {isUpcoming && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#F5A623]/20 text-[#D48C1B] dark:text-[#F5A623] border border-[#F5A623]/30 shrink-0">
            <Cake className="w-3 h-3" />
            {birthdayDays === 0 ? "Today!" : `${birthdayDays}d`}
          </span>
        )}
      </div>

      {/* Structured 3-Cell Info Strip */}
      <div
        className={`relative z-10 grid grid-cols-1 xs:grid-cols-3 gap-2.5 p-3 rounded-2xl border text-xs ${theme.metaBoxClass}`}
      >
        <div>
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            <Cake className="w-3 h-3" />
            Birthday
          </span>
          <span className={`block font-bold mt-0.5 ${theme.titleClass}`}>
            {formatDisplayDate(member.dob)}
          </span>
        </div>

        <div>
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            <MapPin className="w-3 h-3" />
            City
          </span>
          <span className={`block font-bold mt-0.5 truncate ${theme.titleClass}`}>
            {member.location}
          </span>
        </div>

        <div>
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
            <Phone className="w-3 h-3" />
            WhatsApp
          </span>
          <button
            type="button"
            onClick={handleCopyPhone}
            title="Click to copy number"
            aria-live="polite"
            className={`mt-0.5 max-w-full inline-flex items-center gap-1 font-mono font-bold truncate cursor-pointer transition-colors ${
              copied
                ? "text-emerald-500"
                : `hover:text-[#F5A623] ${theme.titleClass}`
            }`}
          >
            <span className="truncate">
              {copied ? "Copied ✓" : member.whatsapp}
            </span>
            {copied ? (
              <Check className="w-3 h-3 text-emerald-500 shrink-0" />
            ) : (
              <Copy className="w-3 h-3 opacity-50 shrink-0" />
            )}
          </button>
        </div>
      </div>

      {member.notes && (
        <p className={`relative z-10 text-xs px-1 truncate ${theme.subtitleClass}`}>
          Note: {member.notes}
        </p>
      )}

      {/* Bottom Action */}
      <div className="relative z-10">
        {isDeleting ? (
          <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-red-500/12 border border-red-500/30">
            <span className="text-xs font-bold text-red-600 dark:text-red-400 pl-1">
              Remove {member.firstName}?
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onConfirmDelete(member.id)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 cursor-pointer"
              >
                Remove
              </button>
              <button
                type="button"
                onClick={() => onToggleDelete(null)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-2.5 px-4 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
              isBirthdaySoon
                ? "bg-gradient-to-r from-[#F5A623] via-amber-400 to-emerald-400 text-ink shadow-[0_6px_18px_rgba(245,166,35,0.3)] hover:shadow-[0_8px_22px_rgba(245,166,35,0.42)]"
                : theme.isDarkCard
                ? "bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300"
                : "bg-emerald-500/12 hover:bg-emerald-500/20 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400"
            }`}
          >
            {isBirthdaySoon ? (
              <>
                <Cake className="w-4 h-4" />
                <span>Send Birthday Wish</span>
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4" />
                <span>Message {member.firstName} on WhatsApp</span>
              </>
            )}
          </a>
        )}
      </div>
    </article>
  );
}
