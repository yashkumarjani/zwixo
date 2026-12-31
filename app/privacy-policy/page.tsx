// FILE: app/privacy-policy/page.tsx
import type { Metadata } from "next";
import SubPageShell from "../../components/SubPageShell";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Photo & Brand Asset Confidentiality",
  description:
    "Learn how ZWIXO protects customer family photos, baby pictures, and business brand assets. Personal photos are never published without explicit written consent.",
  path: "/privacy-policy",
  ogTitle: "Privacy Policy | ZWIXO",
  ogDescription: "ZWIXO customer photo and business asset confidentiality policy.",
});

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Privacy Policy", href: "/privacy-policy" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-ink dark:text-white mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-neutral-500">Last updated: December 31, 2026</p>
        </header>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            1. 100% Confidential Photo &amp; Brand Handling
          </h2>
          <p>
            Customer family photographs, wedding portraits, baby pictures, logos, and business assets shared with ZWIXO over WhatsApp are treated as strictly confidential. We never publish, sell, or showcase client media in portfolios or social media without your explicit written consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            2. Information Collected
          </h2>
          <p>
            ZWIXO operates on a WhatsApp-first basis with no mandatory website account sign-ups. Information you voluntarily share over WhatsApp (name, photos, logo, contact details for poster placement, and order preferences) is used solely to fulfill your requested design service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-black text-ink dark:text-white">
            3. Deletion Requests
          </h2>
          <p>
            You may request deletion of your submitted photos or completed project files at any time by messaging ZWIXO on WhatsApp at <strong>+91 83208 70517</strong>.
          </p>
        </section>
      </article>
    </SubPageShell>
  );
}
