// FILE: app/guides/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import SubPageShell from "../../components/SubPageShell";
import { GUIDE_ARTICLES } from "../../lib/servicePages";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Guides & Pricing Tips for Photo Restoration & Business Posters",
  description:
    "Clear, answer-first guides by ZWIXO covering old photo restoration pricing in India, business marketing poster costs in Gujarat, and wedding countdown planning.",
  path: "/guides",
  ogTitle: "Guides & Pricing Tips | ZWIXO",
  ogDescription:
    "Practical guides on photo restoration, local business marketing posters in Gujarat, and wedding countdowns.",
});

export default function GuidesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Guides", href: "/guides" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/25 text-amber-700 dark:text-[#F5A623] text-[11px] font-extrabold uppercase tracking-widest mb-4">
          <BookOpen className="w-3.5 h-3.5" /> ZWIXO Knowledge Hub
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-ink dark:text-white leading-tight mb-4">
          Guides, Pricing &amp; Practical Tips
        </h1>
        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl">
          Transparent answers on costs, formats, scanning tips, and WhatsApp-first ordering before you start your project.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {GUIDE_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/guides/${article.slug}`}
            className="flex flex-col justify-between p-7 rounded-[28px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215] hover:border-[#F5A623]/60 transition-colors group"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
                <span className="text-amber-700 dark:text-[#F5A623]">{article.category}</span>
                <span>{article.readingTime}</span>
              </div>
              <h2 className="text-lg font-bold text-ink dark:text-white leading-snug mb-3 group-hover:text-[#F5A623] transition-colors">
                {article.title}
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
                {article.metaDescription}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-[#F5A623]">
              Read Guide <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </SubPageShell>
  );
}
