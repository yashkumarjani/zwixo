// FILE: app/guides/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageSquare } from "lucide-react";
import SubPageShell from "../../../components/SubPageShell";
import { GUIDE_ARTICLES } from "../../../lib/servicePages";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  OG_IMAGE_URL,
  SITE_URL,
  WHATSAPP_URL,
} from "../../../lib/seo";

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  const path = `/guides/${article.slug}`;
  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path,
    ogType: "article",
    publishedTime: article.publishedDate,
    imageAlt: article.title,
  });
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const path = `/guides/${article.slug}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: article.title, path },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [OG_IMAGE_URL],
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Person", name: "Gautami" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const faqJsonLd = buildFaqJsonLd(article.faqs, `${article.slug}-faq`);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Guides", href: "/guides" },
        { name: article.title, href: path },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <article className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-4">
          <span className="text-amber-700 dark:text-[#F5A623]">{article.category}</span>
          <span>•</span>
          <span>{article.readingTime}</span>
          <span>•</span>
          <span>Updated {article.publishedDate}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-ink dark:text-white leading-tight mb-6">
          {article.title}
        </h1>

        <div className="p-6 rounded-[24px] border border-[#F5A623]/30 bg-[#F5A623]/5 dark:bg-[#161619] mb-10">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700 dark:text-[#F5A623] mb-1.5">
            Direct Answer
          </p>
          <p className="text-sm sm:text-base font-medium text-ink dark:text-neutral-200 leading-relaxed">
            {article.directAnswer}
          </p>
        </div>

        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-black text-ink dark:text-white mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 list-disc list-inside text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section className="mt-12 pt-8 border-t border-neutral-200/80 dark:border-neutral-800">
          <h2 className="text-xl font-black text-ink dark:text-white mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {article.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]"
              >
                <h3 className="text-base font-bold text-ink dark:text-white mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 p-7 rounded-[28px] bg-neutral-900 text-white border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#F5A623] mb-1">
              Ready to Start?
            </p>
            <p className="text-sm text-neutral-300">
              Chat directly with Gautami on WhatsApp or explore the service page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={article.relatedServicePath}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-neutral-700 text-xs font-bold hover:border-[#F5A623] transition-colors"
            >
              {article.relatedServiceLabel} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi ZWIXO, I read "${article.title}" and want to inquire.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5A623] text-ink text-xs font-bold hover:bg-amber-400 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" /> WhatsApp
            </a>
          </div>
        </div>
      </article>
    </SubPageShell>
  );
}
