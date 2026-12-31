// FILE: app/page.tsx
import React from "react";
import type { Metadata } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TrustTicker from "../components/TrustTicker";
import Showcase from "../components/Showcase";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import MobileStickyCTA from "../components/MobileStickyCTA";
import ErrorBoundary from "../components/ErrorBoundary";
import FloatingEmoji from "../components/FloatingEmoji";
import ClubModal from "../components/ClubModal";
import { buildFaqJsonLd, buildMemoryVideoJsonLd } from "../lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  const faqJsonLd = buildFaqJsonLd();
  const videoJsonLd = buildMemoryVideoJsonLd();

  return (
    <main
      id="main-content"
      className="relative min-h-screen w-full bg-white dark:bg-ink text-ink dark:text-foreground overflow-x-hidden focus:outline-none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      {/* UPDATED: Added top-sentinel div to observe top viewport scroll threshold for MobileStickyCTA */}
      <div id="top-sentinel" className="absolute top-0 left-0 w-px h-px pointer-events-none" />

      {/* Sticky frosted navigation header */}
      <ErrorBoundary sectionName="Header">
        <Header />
      </ErrorBoundary>

      {/* Section 1: Hero (integrates localized 3D Canvas) */}
      <ErrorBoundary sectionName="Hero">
        <Hero />
      </ErrorBoundary>

      {/* Trust & Quality Infinite Marquee Ribbon */}
      <TrustTicker />

      {/* Section 2: Before/After Showcase (Visual Proof First) */}
      <ErrorBoundary sectionName="Showcase">
        <Showcase />
      </ErrorBoundary>

      {/* Section 3: 4 Core Services Bento Grid */}
      <ErrorBoundary sectionName="Services">
        <Services />
      </ErrorBoundary>

      {/* Section 4: Pricing */}
      <ErrorBoundary sectionName="Pricing">
        <Pricing />
      </ErrorBoundary>

      {/* Section 5: Customer FAQ Accordion */}
      <ErrorBoundary sectionName="FAQ">
        <FAQ />
      </ErrorBoundary>

      {/* Section 6: Testimonials */}
      <ErrorBoundary sectionName="Testimonials">
        <Testimonials />
      </ErrorBoundary>

      {/* Section 6: Final CTA + Footer */}
      <ErrorBoundary sectionName="Footer">
        <Footer />
      </ErrorBoundary>

      {/* Mobile-only Sticky bottom CTA bar */}
      <ErrorBoundary sectionName="MobileStickyCTA">
        <MobileStickyCTA />
      </ErrorBoundary>

      {/* Floating interactive Emoji */}
      <ErrorBoundary sectionName="FloatingEmoji">
        <FloatingEmoji />
      </ErrorBoundary>

      {/* 2026 VIP Membership Delayed Invitation Modal (5s timer + sessionStorage) */}
      <ErrorBoundary sectionName="ClubModal">
        <ClubModal />
      </ErrorBoundary>
    </main>
  );
}
