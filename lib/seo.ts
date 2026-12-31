// FILE: lib/seo.ts
import type { Metadata } from "next";
import { FAQ_ITEMS, type FAQItem } from "./constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://zwixo-memory-studio.netlify.app"
).replace(/\/$/, "");

export const BRAND_NAME = "ZWIXO";
export const BRAND_FULL_NAME = "ZWIXO Memory & Business Studio";
export const FOUNDER_NAME = "Gautami";
export const WHATSAPP_NUMBER = "918320870517";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = "https://www.instagram.com/zwixostudio";
export const OG_IMAGE_URL = `${SITE_URL}/images/og-preview-v2.png`;
export const YOUTUBE_MEMORY_VIDEO_ID = "eg8P8rim-WE";

export const SERVICE_ROUTE_MAP: Record<string, string> = {
  "business-marketing": "/services/business-marketing",
  "photo-restoration": "/services/photo-restoration",
  "wedding-posters": "/services/wedding-countdown-posters",
  "baby-cards": "/services/baby-milestone-cards",
  "forever-club": "/forever-moments-club",
};

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  imageAlt?: string;
  publishedTime?: string;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const ogTitle = opts.ogTitle ?? `${opts.title} | ${BRAND_NAME}`;
  const ogDescription = opts.ogDescription ?? opts.description;
  const alt = opts.imageAlt ?? `${BRAND_FULL_NAME} — ${opts.title}`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type: opts.ogType ?? "website",
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      images: [
        {
          url: OG_IMAGE_URL,
          secureUrl: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          type: "image/png",
          alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      site: "@zwixostudio",
      creator: "@zwixostudio",
      images: [OG_IMAGE_URL],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        alternateName: [
          "Zwixo",
          "ZWIXO Studio",
          "ZWIXO Memory Studio",
          "Zwixo Studio",
          BRAND_FULL_NAME,
        ],
        inLanguage: "en-IN",
        description:
          "ZWIXO (ZWIXO Memory & Business Studio) is a WhatsApp-first Photo Restoration, Wedding Countdown, Baby Milestone, and Business Marketing Poster Studio based in Satellite, Ahmedabad, Gujarat, India.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND_FULL_NAME,
        alternateName: [BRAND_NAME, "ZWIXO Studio", "ZWIXO Memory Studio"],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.svg`,
        },
        image: OG_IMAGE_URL,
        telephone: "+918320870517",
        priceRange: "₹249 - ₹9,999",
        currenciesAccepted: "INR",
        paymentAccepted: "UPI, Credit Card, Debit Card, Net Banking",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Satellite",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          postalCode: "380015",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 23.0305,
          longitude: 72.5076,
        },
        areaServed: [
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "AdministrativeArea", name: "Gujarat" },
          { "@type": "Country", name: "India" },
        ],
        founder: {
          "@type": "Person",
          name: FOUNDER_NAME,
          jobTitle: "Lead Creative Artist & Founder",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "21:00",
        },
        sameAs: [WHATSAPP_URL, INSTAGRAM_URL],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "ZWIXO Creative Services & Membership",
          itemListElement: [
            {
              "@type": "Offer",
              url: absoluteUrl("/forever-moments-club"),
              price: "249",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Forever Moments Club (Annual VIP Pass)",
                serviceType: "Annual Occasion Poster Membership",
                description:
                  "Annual pass starting at ₹249/year with 5 to 25 occasion poster credits, 5% to 15% discounts on studio services, and priority WhatsApp delivery.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/photo-restoration"),
              price: "499",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Photo Restoration (+ Free AI Memory Video)",
                serviceType: "Old Photo Restoration & Colorization",
                description:
                  "Restore torn, faded, scratched, or blurry vintage family photos into HD digital files. Every restoration includes a free AI Animated Memory Video.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/baby-milestone-cards"),
              price: "1299",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Baby Milestone Keepsake Cards",
                serviceType: "Custom Baby Milestone Card Design",
                description:
                  "Custom milestone cards crafted using real baby photos (not generic templates) in print-ready HD digital formats.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/business-marketing"),
              price: "2999",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Business Marketing — 3 Months Package",
                serviceType: "Social Media Brand Posters & AI Video Marketing",
                description:
                  "24 digital soft-copy posters (8 per month) + 1 Free AI Video (~₹125/poster). Custom theme matched to business info and logo for WhatsApp and Instagram. Print, flex banners, and editable master files are not included.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/business-marketing"),
              price: "5499",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Business Marketing — 6 Months Package",
                serviceType: "Social Media Brand Posters & AI Video Marketing",
                description:
                  "48 digital soft-copy posters (8 per month) + 2 Free AI Videos (~₹115/poster). Custom theme matched to business info and logo for WhatsApp and Instagram.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/business-marketing"),
              price: "9999",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Business Marketing — 12 Months Package",
                serviceType: "Social Media Brand Posters & AI Video Marketing",
                description:
                  "96 digital soft-copy posters (8 per month) + 3 Free AI Videos (~₹104/poster). Custom theme matched to business info and logo for WhatsApp and Instagram.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
            {
              "@type": "Offer",
              url: absoluteUrl("/services/wedding-countdown-posters"),
              price: "2499",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: "Wedding Countdown Posters",
                serviceType: "Custom Wedding Countdown Poster Design",
                description:
                  "Personalized daily wedding countdown posters (5, 10, or 15 days) delivered in HD PNG format directly on WhatsApp.",
                provider: { "@id": `${SITE_URL}/#organization` },
                areaServed: "India",
              },
            },
          ],
        },
      },
    ],
  };
}

export function buildFaqJsonLd(items: FAQItem[] = FAQ_ITEMS, idSuffix = "faq") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#${idSuffix}`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildMemoryVideoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "ZWIXO AI Memory Video Showcase — Restored Photo Animation",
    description:
      "See how ZWIXO animates restored family photographs with natural motion, subtle blinks, and warm smiles as a complimentary AI Memory Video included with Photo Restoration orders.",
    thumbnailUrl: [
      `https://img.youtube.com/vi/${YOUTUBE_MEMORY_VIDEO_ID}/hqdefault.jpg`,
      OG_IMAGE_URL,
    ],
    uploadDate: "2026-06-01T00:00:00+05:30",
    embedUrl: `https://www.youtube-nocookie.com/embed/${YOUTUBE_MEMORY_VIDEO_ID}`,
    contentUrl: `https://www.youtube.com/shorts/${YOUTUBE_MEMORY_VIDEO_ID}`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServicePageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers: { name: string; price: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "AdministrativeArea", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
    offers: opts.offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      price: offer.price.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      description: offer.description,
      availability: "https://schema.org/InStock",
      url: absoluteUrl(opts.path),
    })),
  };
}
