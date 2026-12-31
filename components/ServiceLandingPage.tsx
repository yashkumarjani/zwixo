// FILE: components/ServiceLandingPage.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, MessageSquare, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import SubPageShell from "./SubPageShell";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServicePageJsonLd,
  WHATSAPP_URL,
} from "../lib/seo";
import { getPricingGroup, SERVICE_PAGES, type ServicePageConfig } from "../lib/servicePages";

export default function ServiceLandingPage({ config }: { config: ServicePageConfig }) {
  const group = getPricingGroup(config.groupId);
  const waHref = `${WHATSAPP_URL}?text=${encodeURIComponent(config.waText)}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: group.label, path: config.path },
  ]);

  const serviceJsonLd = buildServicePageJsonLd({
    name: config.title,
    description: config.metaDescription,
    path: config.path,
    serviceType: config.serviceType,
    offers: group.tiers.map((tier) => ({
      name: `${group.label} — ${tier.name}`,
      price: tier.price,
      description: tier.features.join(". "),
    })),
  });

  const faqJsonLd = buildFaqJsonLd(config.faqs, `${config.slug}-faq`);

  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== config.slug);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: group.label, href: config.path },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero Section */}
      <section className="mb-14">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/25 text-amber-700 dark:text-[#F5A623] text-[11px] font-extrabold uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" /> {config.badge}
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-ink dark:text-white leading-tight mb-4">
          {config.title}
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl mb-6">
          {config.heroSummary}
        </p>

        {/* Answer-first quick summary box (great for both humans & AI citations) */}
        <div className="p-5 sm:p-6 rounded-[24px] border border-[#F5A623]/30 bg-[#F5A623]/5 dark:bg-[#161619] mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700 dark:text-[#F5A623] mb-1.5">
            Quick Summary
          </p>
          <p className="text-sm sm:text-base font-medium text-ink dark:text-neutral-200 leading-relaxed">
            {config.answerBox}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-ink font-bold px-7 py-3.5 rounded-full hover:bg-amber-400 transition-colors shadow-md text-sm"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>{config.waCtaLabel}</span>
          </a>
          <Link
            href="#packages"
            className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:border-[#F5A623] transition-colors"
          >
            Compare Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Before / After visual proof */}
      {config.beforeAfter && (
        <section className="mb-16">
          <h2 className="text-2xl font-black text-ink dark:text-white mb-6">
            Before &amp; After Result
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="rounded-[28px] overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
              <div className={`relative w-full ${config.beforeAfter.aspectClass || "aspect-[4/5]"}`}>
                <Image
                  src={config.beforeAfter.beforeImg}
                  alt={`${config.beforeAfter.altPrefix} - ${config.beforeAfter.beforeLabel}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={config.beforeAfter.objectFit === "contain" ? "object-contain" : "object-cover"}
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                Before: {config.beforeAfter.beforeLabel}
              </figcaption>
            </figure>

            <figure className="rounded-[28px] overflow-hidden border border-[#F5A623]/40 bg-neutral-100 dark:bg-neutral-900">
              <div className={`relative w-full ${config.beforeAfter.aspectClass || "aspect-[4/5]"}`}>
                <Image
                  src={config.beforeAfter.afterImg}
                  alt={`${config.beforeAfter.altPrefix} - ${config.beforeAfter.afterLabel}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={config.beforeAfter.objectFit === "contain" ? "object-contain" : "object-cover"}
                />
              </div>
              <figcaption className="px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-amber-700 dark:text-[#F5A623]">
                After: {config.beforeAfter.afterLabel}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* Packages */}
      <section id="packages" className="mb-16 scroll-mt-28">
        <h2 className="text-2xl sm:text-3xl font-black text-ink dark:text-white mb-2">
          {group.label} Packages &amp; Pricing
        </h2>
        {config.comparisonNote && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-6 max-w-3xl">
            {config.comparisonNote}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {group.tiers.map((tier) => {
            const tierWa = `${WHATSAPP_URL}?text=${encodeURIComponent(
              tier.waMessage || `Hi ZWIXO, I want to order the ${tier.name} (${group.label}) package.`
            )}`;
            return (
              <div
                key={tier.name}
                className={`flex flex-col justify-between p-6 md:p-5 lg:p-7 rounded-[28px] border ${
                  tier.isPopular
                    ? "border-2 border-[#F5A623] bg-[#F5A623]/5 dark:bg-[#161619] shadow-lg"
                    : "border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-ink dark:text-white">{tier.name}</h3>
                    {tier.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5A623]/15 text-amber-700 dark:text-[#F5A623] text-[10px] font-bold uppercase tracking-wider">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-black text-ink dark:text-white">{tier.price}</span>
                    <span className="text-xs font-semibold text-neutral-500">{config.priceUnit}</span>
                  </div>
                  {tier.savingsText && (
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-4">
                      {tier.savingsText}
                    </p>
                  )}
                  <ul className="space-y-3 my-5 border-t border-neutral-200/60 dark:border-neutral-800 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                        <Check className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={tierWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full bg-[#F5A623] text-ink font-bold text-xs uppercase tracking-wider text-center hover:bg-amber-400 transition-colors"
                >
                  {tier.ctaLabel || `Order ${tier.name}`}
                </a>
              </div>
            );
          })}
        </div>

        {config.scopeNote && (
          <div className="mt-6 p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121215] flex items-start gap-2.5 text-xs text-neutral-600 dark:text-neutral-400">
            <ShieldCheck className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
            <p>{config.scopeNote}</p>
          </div>
        )}
      </section>

      {/* Highlights */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-ink dark:text-white mb-6">
          Why Choose ZWIXO
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {config.highlights.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]"
            >
              <h3 className="text-base font-bold text-ink dark:text-white mb-1.5">{item.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-ink dark:text-white mb-6">
          How Ordering Works on WhatsApp
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {config.steps.map((step, idx) => (
            <div
              key={step.title}
              className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121215]"
            >
              <span className="inline-flex w-8 h-8 rounded-full bg-[#F5A623] text-ink font-black text-sm items-center justify-center mb-3">
                {idx + 1}
              </span>
              <h3 className="text-base font-bold text-ink dark:text-white mb-1.5">{step.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Always-visible FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-ink dark:text-white mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {config.faqs.map((faq) => (
            <div
              key={faq.question}
              className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#121215]"
            >
              <h3 className="text-base font-bold text-ink dark:text-white mb-2">{faq.question}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Guides & Other Services */}
      <section className="pt-8 border-t border-neutral-200/80 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-neutral-400 mb-3">
            Related Guides
          </h2>
          <ul className="space-y-2.5">
            {config.relatedGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="text-sm font-bold text-amber-700 dark:text-[#F5A623] hover:underline"
                >
                  {g.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-neutral-400 mb-3">
            Explore Other Services
          </h2>
          <ul className="flex flex-wrap gap-2">
            {otherServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.path}
                  className="inline-flex px-3.5 py-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:border-[#F5A623] hover:text-[#F5A623] transition-colors"
                >
                  {getPricingGroup(s.groupId).label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SubPageShell>
  );
}
