// FILE: components/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="bg-neutral-50 dark:bg-ink text-neutral-800 dark:text-white border-t border-neutral-100 dark:border-neutral-900 select-none relative overflow-hidden">
      {/* Main Footer Container */}
      <div className="responsive-container max-w-5xl mx-auto px-6 pt-24 pb-12 relative z-10 flex flex-col items-center">
        {/* CTA Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-center mb-4 max-w-3xl leading-none text-ink dark:text-white">
          Your Memory Deserves Zwixo
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center mb-8 max-w-md">
          Every celebration deserves beautiful memories. Every memory deserves
          Zwixo.
        </p>

        {/* WhatsApp Button (Variant A) */}
        <a
          href={`https://wa.me/918320870517?text=${encodeURIComponent("Hi ZWIXO, I want to order a design package.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#F5A623] text-ink px-6 py-3 rounded-full font-bold hover:bg-amber-400 transition-colors inline-flex items-center justify-center focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 cursor-pointer text-sm mb-16"
          aria-label="Order on WhatsApp"
        >
          Order on WhatsApp
        </a>

        {/* Structured Grid Directory */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left border-t border-neutral-100 dark:border-neutral-900 pt-16 pb-12">
          {/* Column 1: Brand details */}
          <div className="flex flex-col items-start gap-4">
            <Link
              href="/"
              className="flex flex-col cursor-pointer select-none text-left focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 rounded-xl p-1"
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              aria-label="Zwixo Home"
            >
              <span className="text-2xl font-black text-ink dark:text-white leading-none -tracking-[0.04em]">
                ZWI<span className="text-[#F5A623]">X</span>O
              </span>
              <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none mt-1">
                Memory &amp; Business Studio
              </span>
            </Link>
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 leading-relaxed mt-1 max-w-sm">
              Hand-crafted studio designs — enhanced with complimentary AI motion videos. No generic cookie-cutter templates.
            </p>
          </div>

          {/* Column 2: Services */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
              Services
            </span>
            <ul className="space-y-2.5 text-sm font-semibold text-neutral-600 dark:text-neutral-400">
              <li>
                <Link href="/services/business-marketing" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Business Marketing Posters
                </Link>
              </li>
              <li>
                <Link href="/services/photo-restoration" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Photo Restoration &amp; AI Video
                </Link>
              </li>
              <li>
                <Link href="/services/wedding-countdown-posters" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Wedding Countdown Posters
                </Link>
              </li>
              <li>
                <Link href="/services/baby-milestone-cards" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Baby Milestone Cards
                </Link>
              </li>
              <li>
                <Link href="/forever-moments-club" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Forever Moments Club
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Policies */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
              Studio
            </span>
            <ul className="space-y-2.5 text-sm font-semibold text-neutral-600 dark:text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  About ZWIXO
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Guides &amp; Pricing Tips
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Terms &amp; Service Scope
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#F5A623] transition-colors rounded px-0.5">
                  Revision &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacts */}
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
              Ahmedabad HQ
            </span>
            <address className="not-italic text-sm font-semibold text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-2">
              <p>Satellite, Ahmedabad, Gujarat 380015, India</p>
              <p className="font-bold text-ink dark:text-white">
                Founded by Gautami
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                WhatsApp: +91 83208 70517 · 9 AM – 9 PM IST
              </p>
              <div className="flex items-center gap-4 pt-2 font-bold text-ink dark:text-white">
                <a
                  href="https://www.instagram.com/zwixostudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5A623] transition-colors focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 rounded px-1"
                  aria-label="ZWIXO Instagram page"
                >
                  Instagram
                </a>
                <a
                  href={`https://wa.me/918320870517?text=${encodeURIComponent("Hi Zwixo! I would like to chat about your memory studio services.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5A623] transition-colors focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 rounded px-1"
                  aria-label="Chat on WhatsApp about Zwixo"
                >
                  WhatsApp
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* 2026 Fix: Static Large wordmark with saffron X and no mouse physics */}
        <div className="w-full text-center overflow-hidden py-4 select-none cursor-default border-t border-neutral-100 dark:border-neutral-900 mb-8">
          <div className="text-[clamp(3rem,12vw,8rem)] font-black tracking-tighter leading-none flex justify-center text-neutral-200/40 dark:text-white/5 whitespace-nowrap">
            ZWI
            <span className="text-[#F5A623]/40 dark:text-[#F5A623]/15">X</span>O
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-neutral-100 dark:border-neutral-900 pt-8 text-xs font-bold text-neutral-400 dark:text-neutral-500">
          <span>&copy; 2027 Zwixo. All rights reserved.</span>
          <span>Designed with Love in Ahmedabad by Gautami.</span>
        </div>
      </div>
    </footer>
  );
}
