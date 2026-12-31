// FILE: app/refund-policy/page.tsx
import type { Metadata } from "next";
import SubPageShell from "../../components/SubPageShell";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Revision & Refund Policy",
  description:
    "Review ZWIXO's revision and refund policy for custom digital design orders placed via WhatsApp.",
  path: "/refund-policy",
  ogTitle: "Revision & Refund Policy | ZWIXO",
  ogDescription: "Details on included free revisions and refunds for ZWIXO digital design services.",
});

export default function RefundPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Revision & Refund Policy", path: "/refund-policy" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Revision & Refund Policy", href: "/refund-policy" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-ink dark:text-white mb-2">
            Revision &amp; Refund Policy
          </h1>
          <p className="text-xs text-neutral-500">Last updated: December 31, 2026</p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            1. 1 Free Revision Included
          </h2>
          <p>
            Every ZWIXO design package includes 1 free revision so you can request refinements to text, color balance, or restoration details. Revisions are typically delivered within 4–6 hours on WhatsApp.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            2. Custom Digital Work &amp; Refunds
          </h2>
          <p>
            Because all services involve personalized digital artwork created specifically from your photos or brand info, completed and delivered digital files are generally non-refundable once design work has started. If an order is cancelled before design work begins, contact us on WhatsApp at <strong>+91 83208 70517</strong> for assistance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            3. Free Demo Before Business Marketing Orders
          </h2>
          <p>
            For Business Marketing packages, we encourage requesting the Free Demo on WhatsApp before purchasing a 3, 6, or 12-month plan so you can verify style and brand fit upfront.
          </p>
        </section>
      </article>
    </SubPageShell>
  );
}
