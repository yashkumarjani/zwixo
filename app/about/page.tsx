// FILE: app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import SubPageShell from "../../components/SubPageShell";
import { buildBreadcrumbJsonLd, buildPageMetadata, INSTAGRAM_URL, WHATSAPP_URL } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About ZWIXO — Founded by Gautami in Ahmedabad",
  description:
    "ZWIXO Memory & Business Studio is a WhatsApp-first creative studio in Satellite, Ahmedabad, Gujarat founded by Gautami, offering photo restoration, wedding countdowns, baby milestone cards, and business marketing posters.",
  path: "/about",
  ogTitle: "About ZWIXO | Memory & Business Studio",
  ogDescription:
    "Meet Gautami and the story behind ZWIXO — Ahmedabad's WhatsApp-first memory and business design studio.",
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <SubPageShell
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-3xl space-y-8">
        <header>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-700 dark:text-[#F5A623] block mb-2">
            Our Studio Story
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-ink dark:text-white leading-tight mb-4">
            About ZWIXO Memory &amp; Business Studio
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
            ZWIXO (also known as ZWIXO Studio and ZWIXO Memory Studio) is a WhatsApp-first creative studio based in Satellite, Ahmedabad, Gujarat, founded and led by <strong>Gautami</strong>.
          </p>
        </header>

        <section className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <h2 className="text-2xl font-black text-ink dark:text-white">
            What We Do
          </h2>
          <p>
            Instead of forcing families and small businesses through complicated design apps, logins, or slow agency retainers, ZWIXO lets you order studio-crafted visuals directly over WhatsApp in minutes:
          </p>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              <Link href="/services/business-marketing" className="font-bold text-amber-700 dark:text-[#F5A623] hover:underline">
                Business Marketing Posters &amp; Free AI Videos
              </Link>{" "}
              — custom-themed monthly soft-copy posters for local businesses across Gujarat and India.
            </li>
            <li>
              <Link href="/services/photo-restoration" className="font-bold text-amber-700 dark:text-[#F5A623] hover:underline">
                Photo Restoration &amp; Free AI Memory Video
              </Link>{" "}
              — restoring torn, faded, or vintage family photos into HD digital keepsakes.
            </li>
            <li>
              <Link href="/services/wedding-countdown-posters" className="font-bold text-amber-700 dark:text-[#F5A623] hover:underline">
                Wedding Countdown Posters
              </Link>{" "}
              — personalized daily HD PNG posters delivered straight to WhatsApp.
            </li>
            <li>
              <Link href="/services/baby-milestone-cards" className="font-bold text-amber-700 dark:text-[#F5A623] hover:underline">
                Baby Milestone Cards
              </Link>{" "}
              — print-ready keepsake cards designed around real baby photos.
            </li>
            <li>
              <Link href="/forever-moments-club" className="font-bold text-amber-700 dark:text-[#F5A623] hover:underline">
                Forever Moments Club
              </Link>{" "}
              — annual family occasion poster passes starting at ₹249/year.
            </li>
          </ul>
        </section>

        <section className="p-6 rounded-[24px] border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/60 dark:bg-[#121215] space-y-2 text-sm">
          <h2 className="text-lg font-black text-ink dark:text-white">Verified Studio Details</h2>
          <p><strong>Founder &amp; Lead Creative Artist:</strong> Gautami</p>
          <p><strong>Location:</strong> Satellite, Ahmedabad, Gujarat 380015, India</p>
          <p><strong>Service Area:</strong> Ahmedabad, Gujarat, and across India (WhatsApp-first)</p>
          <p><strong>Working Hours:</strong> Monday – Sunday, 09:00 AM – 09:00 PM IST</p>
          <p>
            <strong>Channels:</strong>{" "}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-amber-700 dark:text-[#F5A623] font-bold hover:underline">
              WhatsApp (+91 8320870517)
            </a>{" "}
            ·{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-amber-700 dark:text-[#F5A623] font-bold hover:underline">
              Instagram (@zwixostudio)
            </a>
          </p>
        </section>
      </article>
    </SubPageShell>
  );
}
