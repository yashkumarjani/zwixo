// FILE: app/terms/page.tsx
import type { Metadata } from "next";
import SubPageShell from "../../components/SubPageShell";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Service Scope",
  description:
    "Clear terms and deliverable scope for ZWIXO digital services including Business Marketing soft-copy posters, Photo Restoration, Wedding Countdowns, Baby Cards, and Forever Moments Club.",
  path: "/terms",
  ogTitle: "Terms & Service Scope | ZWIXO",
  ogDescription: "Deliverable scope, formats, and terms for ZWIXO creative packages.",
});

export default function TermsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Service Scope", path: "/terms" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Terms & Service Scope", href: "/terms" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-ink dark:text-white mb-2">
            Terms &amp; Service Scope
          </h1>
          <p className="text-xs text-neutral-500">Last updated: December 31, 2026</p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            1. Digital Soft-Copy Deliverables
          </h2>
          <p>
            ZWIXO provides digital creative services delivered directly over WhatsApp. For Business Marketing packages, deliverables are strictly 100% digital soft-copy files (4:5 and 9:16 formats for WhatsApp &amp; Instagram) plus MP4 AI Videos. <strong>Print, flex banners, and editable master/source files are not included.</strong>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            2. Delivery Timelines &amp; Revisions
          </h2>
          <p>
            Most packages include 24 Hours Express Delivery (Heavy Photo Restoration and 12-card Baby packs may take up to 48 hours). Every design package includes 1 free revision covering reasonable text, color, or restoration tweaks.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            3. Client Responsibility
          </h2>
          <p>
            Clients confirm that submitted photographs, logos, and text are owned or authorized by them and that names, dates, and contact information shared for posters are accurate prior to final delivery.
          </p>
        </section>
      </article>
    </SubPageShell>
  );
}
