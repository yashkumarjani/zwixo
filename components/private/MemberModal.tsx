// FILE: components/private/MemberModal.tsx
"use client";

import React, { useEffect, useState } from "react";
import { m } from "framer-motion";
import {
  Check,
  Crown,
  Loader2,
  MapPin,
  Phone,
  Sparkles,
  StickyNote,
  User,
  X,
} from "lucide-react";
import type {
  ForeverTier,
  MemberFormInput,
  MemberRecord,
  MembershipType,
} from "../../types";
import {
  FOREVER_TIER_OPTIONS,
  MEMBERSHIP_TABS,
  formatDisplayDate,
  getTodayIsoDate,
  validateMemberInput,
} from "../../lib/members";
import LuxuryDatePicker from "./LuxuryDatePicker";

interface MemberModalProps {
  isOpen: boolean;
  initialTab: MembershipType;
  editingMember: MemberRecord | null;
  onClose: () => void;
  onSaved: (
    members: MemberRecord[],
    savedMember: MemberRecord,
    mode: "create" | "update"
  ) => void;
}

function buildInitialState(
  editingMember: MemberRecord | null,
  initialTab: MembershipType
): MemberFormInput {
  if (editingMember) {
    return {
      firstName: editingMember.firstName,
      lastName: editingMember.lastName,
      dob: editingMember.dob,
      location: editingMember.location,
      whatsapp: editingMember.whatsapp,
      membershipType: editingMember.membershipType,
      foreverTier: editingMember.foreverTier ?? "gold",
      joinedAt: editingMember.joinedAt || getTodayIsoDate(),
      notes: editingMember.notes ?? "",
    };
  }
  return {
    firstName: "",
    lastName: "",
    dob: "",
    location: "",
    whatsapp: "",
    membershipType: initialTab,
    foreverTier: "gold",
    joinedAt: getTodayIsoDate(),
    notes: "",
  };
}

function getPreviewTheme(
  membershipType: MembershipType,
  foreverTier: ForeverTier | undefined
) {
  if (membershipType === "founding-circle") {
    return {
      surface:
        "bg-gradient-to-br from-[#2a2112] via-[#18140d] to-[#0c0a07] border-[#F5A623]/45 text-white",
      label: "FOUNDING CIRCLE · LIFETIME",
      accent: "text-amber-300",
      beam: "via-[#F5A623]",
    };
  }
  if (foreverTier === "obsidian") {
    return {
      surface:
        "bg-gradient-to-br from-neutral-900 via-[#151518] to-black border-amber-400/40 text-white",
      label: "VIP OBSIDIAN · ₹999",
      accent: "text-amber-300",
      beam: "via-amber-400",
    };
  }
  if (foreverTier === "silver") {
    return {
      surface:
        "bg-gradient-to-br from-neutral-200 via-white to-neutral-100 dark:from-[#23262e] dark:via-[#181a20] dark:to-[#111216] border-neutral-300 dark:border-neutral-600 text-ink dark:text-white",
      label: "SILVER PASS · ₹249",
      accent: "text-neutral-600 dark:text-neutral-300",
      beam: "via-neutral-400",
    };
  }
  return {
    surface:
      "bg-gradient-to-br from-[#261e10] via-[#18140c] to-[#0d0b07] border-amber-400/45 text-white",
    label: "GOLD FAMILY · ₹499",
    accent: "text-[#F5A623]",
    beam: "via-amber-400",
  };
}

const TIER_BUTTON_STYLES: Record<
  ForeverTier,
  { active: string; inactive: string; dot: string }
> = {
  silver: {
    active:
      "border-neutral-400 dark:border-neutral-400 bg-gradient-to-br from-neutral-100 via-white to-neutral-200/70 dark:from-neutral-800 dark:via-neutral-800/90 dark:to-neutral-900 text-ink dark:text-white shadow-sm",
    inactive:
      "border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121214] text-neutral-500 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700",
    dot: "bg-neutral-400",
  },
  gold: {
    active:
      "border-[#F5A623] bg-gradient-to-br from-[#F5A623]/20 via-amber-500/10 to-transparent text-ink dark:text-white shadow-[0_6px_18px_rgba(245,166,35,0.18)]",
    inactive:
      "border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121214] text-neutral-500 dark:text-neutral-400 hover:border-amber-400/50",
    dot: "bg-[#F5A623]",
  },
  obsidian: {
    active:
      "border-amber-400/60 bg-gradient-to-br from-neutral-900 via-[#151518] to-black text-white shadow-[0_8px_22px_rgba(0,0,0,0.35)]",
    inactive:
      "border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121214] text-neutral-500 dark:text-neutral-400 hover:border-neutral-500",
    dot: "bg-neutral-900 dark:bg-amber-400",
  },
};

/** Glassmorphic modal with live ZWIXO Digital Pass preview and Luxury Birthday picker. */
export default function MemberModal({
  isOpen,
  initialTab,
  editingMember,
  onClose,
  onSaved,
}: MemberModalProps) {
  const [form, setForm] = useState<MemberFormInput>(() =>
    buildInitialState(editingMember, initialTab)
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSaving) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof MemberFormInput>(
    key: K,
    value: MemberFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateMemberInput(form);
    if (!validation.valid || !validation.cleaned) {
      setFieldErrors(validation.errors);
      return;
    }

    setIsSaving(true);
    setSubmitError("");

    try {
      const isEdit = Boolean(editingMember);
      const response = await fetch("/api/members", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isEdit && editingMember
            ? { id: editingMember.id, ...validation.cleaned }
            : validation.cleaned
        ),
      });

      const data = (await response.json()) as {
        member?: MemberRecord;
        members?: MemberRecord[];
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.members || !data.member) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error || "Could not save member.");
        return;
      }

      onSaved(data.members, data.member, isEdit ? "update" : "create");
    } catch {
      setSubmitError("Could not connect to local storage API.");
    } finally {
      setIsSaving(false);
    }
  };

  const previewTheme = getPreviewTheme(form.membershipType, form.foreverTier);
  const previewName =
    `${form.firstName.trim()} ${form.lastName.trim()}`.trim() || "Member Name";
  const previewInitials =
    `${form.firstName.trim().charAt(0)}${form.lastName.trim().charAt(0)}`.toUpperCase() ||
    "ZM";

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/65 backdrop-blur-md overflow-y-auto"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSaving) onClose();
      }}
    >
      <m.div
        initial={{ opacity: 0, scale: 0.97, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 20 }}
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
        className="relative w-full sm:max-w-lg rounded-t-[32px] sm:rounded-[30px] bg-white/95 dark:bg-[#17171d]/96 backdrop-blur-2xl border border-neutral-200/90 dark:border-neutral-800 shadow-[0_24px_70px_rgba(0,0,0,0.4)] overflow-hidden my-0 sm:my-auto"
      >
        {/* Top Ambient Light Beam */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5A623] to-transparent opacity-85" />

        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div>
            <h2
              id="member-modal-title"
              className="text-xl font-black text-ink dark:text-white tracking-tight"
            >
              {editingMember ? "Edit Member Pass" : "Issue New Member Pass"}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              {editingMember
                ? "Update details or upgrade pass tier anytime."
                : "Live preview updates as you fill in member details."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-800/80 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-500 dark:text-neutral-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-6 pb-6 space-y-5 max-h-[82vh] overflow-y-auto"
          data-lenis-prevent
        >
          {/* Live Mini VIP Pass Preview */}
          <div
            className={`relative rounded-2xl border p-3.5 overflow-hidden transition-all duration-300 ${previewTheme.surface}`}
          >
            <div
              className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent ${previewTheme.beam} to-transparent opacity-80`}
            />
            <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-current/10 text-[9px] font-mono uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <div className="w-4 h-3 rounded-[3px] bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-amber-300/70" />
                <span className={`font-extrabold ${previewTheme.accent}`}>
                  {previewTheme.label}
                </span>
              </div>
              <span className="opacity-60">LIVE PASS</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F5A623] to-[#D48C1B] text-ink font-black text-xs flex items-center justify-center shrink-0">
                {previewInitials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black truncate leading-tight">
                  {previewName}
                </p>
                <p className="text-[11px] opacity-70 truncate mt-0.5">
                  {form.location.trim() || "City"} ·{" "}
                  {form.dob ? formatDisplayDate(form.dob) : "Birthday"}
                </p>
              </div>
            </div>
          </div>

          {submitError && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25 text-xs font-semibold text-red-600 dark:text-red-400">
              {submitError}
            </div>
          )}

          {/* Step 1: Membership Plan */}
          <div className="space-y-2.5">
            <span className="block text-xs font-bold text-neutral-600 dark:text-neutral-300">
              1. Select Membership
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MEMBERSHIP_TABS.map((tab) => {
                const selected = form.membershipType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => updateField("membershipType", tab.id)}
                    className={`relative flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[#F5A623] bg-[#F5A623]/10 dark:bg-[#F5A623]/14 text-ink dark:text-white shadow-xs"
                        : "border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121214] text-neutral-500 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        selected
                          ? "bg-[#F5A623] text-ink"
                          : "bg-neutral-200/70 dark:bg-neutral-800 text-neutral-500"
                      }`}
                    >
                      {tab.id === "founding-circle" ? (
                        <Sparkles className="w-4 h-4" />
                      ) : (
                        <Crown className="w-4 h-4" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-extrabold truncate">
                        {tab.shortLabel}
                      </span>
                      <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                        {tab.id === "founding-circle" ? "₹999 Lifetime" : "Annual VIP Pass"}
                      </span>
                    </span>
                    {selected && (
                      <span className="w-5 h-5 rounded-full bg-[#F5A623] text-ink flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {form.membershipType === "forever-club" && (
              <div className="pt-1">
                <span className="block text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Choose Forever Club Pass
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {FOREVER_TIER_OPTIONS.map((tier) => {
                    const active = (form.foreverTier ?? "gold") === tier.id;
                    const style = TIER_BUTTON_STYLES[tier.id];
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => updateField("foreverTier", tier.id as ForeverTier)}
                        className={`px-3 py-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                          active ? style.active : style.inactive
                        }`}
                      >
                        <span className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold">
                          <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                          <span>{tier.label.split(" ")[0]}</span>
                        </span>
                        <span
                          className={`block text-[11px] font-extrabold mt-0.5 ${
                            tier.id === "obsidian" && active
                              ? "text-amber-300"
                              : "text-[#D48C1B] dark:text-[#F5A623]"
                          }`}
                        >
                          {tier.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Member Details */}
          <div className="space-y-3.5 pt-1 border-t border-neutral-100 dark:border-neutral-800">
            <span className="block text-xs font-bold text-neutral-600 dark:text-neutral-300 pt-2">
              2. Member Details
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="member-first-name"
                  className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
                >
                  First Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="member-first-name"
                    type="text"
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    placeholder="Rahul"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#121214] border border-neutral-200 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623]"
                  />
                </div>
                {fieldErrors.firstName && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {fieldErrors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="member-last-name"
                  className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
                >
                  Surname *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="member-last-name"
                    type="text"
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    placeholder="Patel"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#121214] border border-neutral-200 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623]"
                  />
                </div>
                {fieldErrors.lastName && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {fieldErrors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="member-whatsapp"
                  className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
                >
                  WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="member-whatsapp"
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => updateField("whatsapp", e.target.value)}
                    placeholder="9876543210"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#121214] border border-neutral-200 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623]"
                  />
                </div>
                {fieldErrors.whatsapp && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {fieldErrors.whatsapp}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="member-location"
                  className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
                >
                  Location / City *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="member-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    placeholder="Ahmedabad"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#121214] border border-neutral-200 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623]"
                  />
                </div>
                {fieldErrors.location && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {fieldErrors.location}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="member-dob"
                className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
              >
                Date of Birth *
              </label>
              <LuxuryDatePicker
                id="member-dob"
                value={form.dob}
                onChange={(isoDate) => updateField("dob", isoDate)}
                hasError={Boolean(fieldErrors.dob)}
              />
              {fieldErrors.dob && (
                <p className="mt-1 text-[11px] font-medium text-red-500">
                  {fieldErrors.dob}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="member-notes"
                className="block text-xs font-semibold text-neutral-600 dark:text-neutral-300 mb-1.5"
              >
                Note (Optional)
              </label>
              <div className="relative">
                <StickyNote className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="member-notes"
                  type="text"
                  value={form.notes ?? ""}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="e.g. Close friend / Referred by Priya"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#121214] border border-neutral-200 dark:border-neutral-800 text-sm text-ink dark:text-white focus:outline-none focus:border-[#F5A623]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2.5 rounded-full text-xs font-bold text-neutral-600 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-[#F5A623] to-[#D48C1B] text-ink shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{editingMember ? "Save Changes" : "Save Member"}</span>
            </button>
          </div>
        </form>
      </m.div>
    </m.div>
  );
}
