// FILE: lib/members.ts
import type { ForeverTier, MemberFormInput, MemberRecord, MembershipType } from "../types";

export const MEMBERSHIP_TABS: ReadonlyArray<{
  id: MembershipType;
  label: string;
  shortLabel: string;
  subtitle: string;
  badgeText: string;
}> = [
  {
    id: "founding-circle",
    label: "Founding Circle (₹999)",
    shortLabel: "Founding Circle",
    subtitle: "Lifetime Privileges · One-Time ₹999 · 20% Referral Reward",
    badgeText: "Founding ₹999",
  },
  {
    id: "forever-club",
    label: "Forever Club",
    shortLabel: "Forever Club",
    subtitle: "Forever Moments Club · Annual VIP Passes (Silver / Gold / Obsidian)",
    badgeText: "Forever Club",
  },
];

export const FOREVER_TIER_OPTIONS: ReadonlyArray<{
  id: ForeverTier;
  label: string;
  price: string;
}> = [
  { id: "silver", label: "Silver Pass", price: "₹249" },
  { id: "gold", label: "Gold Family Pass", price: "₹499" },
  { id: "obsidian", label: "Obsidian VIP Pass", price: "₹999" },
];

/** Extracts digits from a phone string and strips a leading Indian 91/0 prefix when 10+ digits remain. */
export function normalizeWhatsAppKey(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/** Formats a stored WhatsApp number into a clickable https://wa.me URL. */
export function buildWhatsAppUrl(
  raw: string,
  firstName?: string,
  customMessage?: string
): string {
  const digits = raw.replace(/\D/g, "");
  let target = digits;
  if (digits.length === 10) {
    target = `91${digits}`;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    target = `91${digits.slice(1)}`;
  }
  const text =
    customMessage ?? (firstName ? `Hi ${firstName}, greeting from ZWIXO!` : "");
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${target}${query}`;
}

/** Returns today's local date as YYYY-MM-DD. */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Validates and trims member form input consistently for both UI and API routes. */
export function validateMemberInput(input: Partial<MemberFormInput>): {
  valid: boolean;
  errors: Record<string, string>;
  cleaned?: MemberFormInput;
} {
  const errors: Record<string, string> = {};

  const firstName = (input.firstName ?? "").trim();
  const lastName = (input.lastName ?? "").trim();
  const dob = (input.dob ?? "").trim();
  const location = (input.location ?? "").trim();
  const whatsappRaw = (input.whatsapp ?? "").trim();
  const membershipType: MembershipType =
    input.membershipType === "forever-club" ? "forever-club" : "founding-circle";
  const joinedAt = (input.joinedAt ?? getTodayIsoDate()).trim();
  const notes = (input.notes ?? "").trim();

  if (!firstName) errors.firstName = "Name is required.";
  if (!lastName) errors.lastName = "Surname is required.";

  if (!dob) {
    errors.dob = "Date of birth is required.";
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || Number.isNaN(Date.parse(dob))) {
    errors.dob = "Enter a valid date of birth.";
  }

  if (!location) errors.location = "Location is required.";

  const digits = whatsappRaw.replace(/\D/g, "");
  if (!whatsappRaw) {
    errors.whatsapp = "WhatsApp number is required.";
  } else if (digits.length < 10 || digits.length > 15) {
    errors.whatsapp = "Enter a valid 10 to 15 digit WhatsApp number.";
  }

  if (joinedAt && (!/^\d{4}-\d{2}-\d{2}$/.test(joinedAt) || Number.isNaN(Date.parse(joinedAt)))) {
    errors.joinedAt = "Enter a valid joined date.";
  }

  let foreverTier: ForeverTier | undefined;
  if (membershipType === "forever-club") {
    const allowedTiers: ForeverTier[] = ["silver", "gold", "obsidian"];
    foreverTier = allowedTiers.includes(input.foreverTier as ForeverTier)
      ? (input.foreverTier as ForeverTier)
      : "gold";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    cleaned: {
      firstName,
      lastName,
      dob,
      location,
      whatsapp: whatsappRaw,
      membershipType,
      ...(foreverTier ? { foreverTier } : {}),
      joinedAt: joinedAt || getTodayIsoDate(),
      ...(notes ? { notes } : {}),
    },
  };
}

/** Computes whole calendar days remaining until the next birthday (0 means today). */
export function getDaysUntilBirthday(dob: string, referenceDate = new Date()): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  if (!match) return null;

  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const buildBirthdayForYear = (year: number) => {
    const candidate = new Date(year, month, day);
    // Handle Feb 29 on non-leap years by falling back to Feb 28
    if (month === 1 && day === 29 && candidate.getMonth() !== 1) {
      return new Date(year, 1, 28);
    }
    return candidate;
  };

  let nextBirthday = buildBirthdayForYear(today.getFullYear());
  if (nextBirthday < today) {
    nextBirthday = buildBirthdayForYear(today.getFullYear() + 1);
  }

  const diffMs = nextBirthday.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/** Formats YYYY-MM-DD into a compact readable date like "14 Aug 1996". */
export function formatDisplayDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Returns human-readable badge text for a member's plan. */
export function getMembershipDisplayLabel(member: Pick<MemberRecord, "membershipType" | "foreverTier">): string {
  if (member.membershipType === "founding-circle") {
    return "Founding Circle (₹999)";
  }
  const tier = FOREVER_TIER_OPTIONS.find((t) => t.id === member.foreverTier);
  return tier ? `Forever Club · ${tier.label} (${tier.price})` : "Forever Club";
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** Serializes member records to an Excel/Google Sheets compatible CSV string. */
export function membersToCsv(members: MemberRecord[]): string {
  const headers = [
    "Name",
    "Surname",
    "Date of Birth",
    "Location",
    "WhatsApp Number",
    "Membership Type",
    "Forever Tier",
    "Joined Date",
    "Notes",
  ];

  const rows = members.map((m) => [
    m.firstName,
    m.lastName,
    m.dob,
    m.location,
    m.whatsapp,
    m.membershipType === "founding-circle" ? "Founding Circle (₹999)" : "Forever Club",
    m.foreverTier ?? "",
    m.joinedAt,
    m.notes ?? "",
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(","))
    .join("\r\n");
}
