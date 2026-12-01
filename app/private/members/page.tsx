// FILE: app/private/members/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import MembersDashboard from "../../../components/private/MembersDashboard";
import { isLocalDevAllowed, readMembersFromDisk } from "../../../lib/membersFileStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ZWIXO | Private Members CRM",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function PrivateMembersPage() {
  if (!isLocalDevAllowed()) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-[#121214] px-6 text-center">
        <div className="max-w-md rounded-3xl bg-white dark:bg-[#18181b] border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#F5A623]/15 text-[#D48C1B] dark:text-[#F5A623]">
            Private Local Route
          </span>
          <h1 className="text-xl font-black text-ink dark:text-white">
            Available Only in Local Development
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            This personal CRM dashboard is disabled in production to keep member records strictly private on your local machine.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#F5A623] text-ink"
            >
              Back to ZWIXO
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const initialMembers = await readMembersFromDisk();
  return <MembersDashboard initialMembers={initialMembers} />;
}
