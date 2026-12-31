// FILE: app/contact/page.tsx
import type { Metadata } from "next";
import { MessageSquare, MapPin, Clock } from "lucide-react";
import SubPageShell from "../../components/SubPageShell";
import { buildBreadcrumbJsonLd, buildPageMetadata, INSTAGRAM_URL, WHATSAPP_URL } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact ZWIXO — WhatsApp +91 83208 70517 (Ahmedabad)",
  description:
    "Contact ZWIXO Memory & Business Studio in Satellite, Ahmedabad, Gujarat via WhatsApp (+91 8320870517) or Instagram (@zwixostudio). Open daily 9 AM – 9 PM IST.",
  path: "/contact",
  ogTitle: "Contact ZWIXO | Ahmedabad Studio",
  ogDescription:
    "Reach Gautami at ZWIXO directly on WhatsApp (+91 8320870517) for photo restoration, wedding countdowns, baby cards, and business marketing posters.",
});

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Contact", href: "/contact" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-3xl space-y-10">
        <header>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700 dark:text-[#F5A623] block mb-2">
            Direct Studio Support
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-ink dark:text-white leading-tight mb-4">
            Contact ZWIXO
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            No contact forms or waiting days for email replies. Message Gautami directly on WhatsApp to ask questions, send raw photos, or request a Free Business Marketing Demo.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-[24px] border border-[#F5A623]/40 bg-[#F5A623]/5 dark:bg-[#161619]">
            <MessageSquare className="w-6 h-6 text-[#F5A623] mb-3" />
            <h2 className="text-lg font-bold text-ink dark:text-white mb-1">WhatsApp (Fastest)</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">+91 83208 70517</p>
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi ZWIXO, I have a question about your services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5A623] text-ink text-xs font-bold hover:bg-amber-400 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]">
            <svg
              className="w-6 h-6 text-[#F5A623] mb-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <h2 className="text-lg font-bold text-ink dark:text-white mb-1">Instagram</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">@zwixostudio</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-bold text-ink dark:text-white hover:border-[#F5A623] transition-colors"
            >
              Visit Instagram
            </a>
          </div>

          <div className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]">
            <MapPin className="w-6 h-6 text-[#F5A623] mb-3" />
            <h2 className="text-lg font-bold text-ink dark:text-white mb-1">Studio Location</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Satellite, Ahmedabad, Gujarat 380015, India<br />
              Serving Ahmedabad, Gujarat &amp; across India online
            </p>
          </div>

          <div className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]">
            <Clock className="w-6 h-6 text-[#F5A623] mb-3" />
            <h2 className="text-lg font-bold text-ink dark:text-white mb-1">Working Hours</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Monday to Sunday<br />
              09:00 AM – 09:00 PM IST
            </p>
          </div>
        </div>
      </div>
    </SubPageShell>
  );
}
