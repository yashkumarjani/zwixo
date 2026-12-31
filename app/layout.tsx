// FILE: app/layout.tsx
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import "./globals.css";
import Script from "next/script";
import { LazyMotion, domAnimation } from "framer-motion";
import LoaderWrapper from "../components/LoaderWrapper";
import { buildOrganizationJsonLd, OG_IMAGE_URL, SITE_URL } from "../lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZWIXO | WhatsApp-First Memory & Business Studio (Starts ₹249)",
    template: "%s | ZWIXO",
  },
  description:
    "ZWIXO: WhatsApp-first Photo Restoration, Wedding Countdowns, Baby Milestones & Business Marketing (₹2,999, Free AI Videos). 24 Hours Express Delivery in Ahmedabad & across India.",
  keywords: [
    "ZWIXO", 
    "Zwixo", 
    "ZWIXO Memory Studio", 
    "Zwixo Studio", 
    "ZWIXO Photo Restoration", 
    "Zwixo Countdown", 
    "Forever Moments Club",
    "VIP memory pass",
    "photo restoration Ahmedabad", 
    "wedding countdown posters", 
    "baby milestone cards", 
    "business marketing posters",
    "business marketing AI video",
    "custom brand posters for local businesses",
    "Gujarat business marketing posters",
    "creative edit", 
    "Ahmedabad studio"
  ],
  authors: [{ name: "Gautami", url: SITE_URL }],
  creator: "Gautami",
  publisher: "ZWIXO",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "ZWIXO | WhatsApp-First Memory & Business Studio 🚀",
    description:
      "Photo Restoration (₹499), Wedding Countdown (₹2,499), Baby Milestones (₹1,299) & Business Marketing (₹2,999 + Free AI Videos). 4.9★ Rated. 24 Hours Express Delivery!",
    url: SITE_URL,
    siteName: "ZWIXO",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "ZWIXO Memory & Business Studio - Express WhatsApp Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZWIXO | Memory & Business Studio 🚀 (Starts ₹249)",
    description:
      "Photo Restorations, Wedding Countdowns, Baby Milestones, Business Marketing (Custom Brand Posters & AI Videos) & Forever Moments Club. 4.9★ Rated. 24 Hours Express WhatsApp Delivery!",
    site: "@zwixostudio",
    creator: "@zwixostudio",
    images: [OG_IMAGE_URL],
  },
  verification: {
    google: "rYN0_KoOlOzVqesAOdcC7W4a4FDVa9lDq7kWWWtOFS4",
  },
};

// Tracking IDs (Read from environment variables, or leave empty to disable)
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

// Structured Data (JSON-LD) for LocalBusiness/ProfessionalService and WebSite SEO
const jsonLd = buildOrganizationJsonLd();

export interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en-IN" className={`${plusJakarta.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        {/* Default to Light theme; only apply Dark theme when user manually toggled it */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`,
          }}
        />
        {/* Google Analytics (gtag.js) */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Google Tag Manager */}
        {GTM_ID && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `}
          </Script>
        )}

        {/* SEO Structured Schema (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased text-ink bg-white min-h-screen" suppressHydrationWarning>
        {/* GTM Noscript Fallback for non-JS clients */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:bg-[#F5A623] focus:text-ink focus:rounded-full focus:outline-none font-black shadow-xl border border-white/20"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <LazyMotion features={domAnimation} strict>
            <LoaderWrapper>
              {children}
            </LoaderWrapper>
          </LazyMotion>
        </SmoothScroll>
      </body>
    </html>
  );
}
