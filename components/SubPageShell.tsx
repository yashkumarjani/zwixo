// FILE: components/SubPageShell.tsx
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import MobileStickyCTA from "./MobileStickyCTA";

interface BreadcrumbItem {
  name: string;
  href: string;
}

export default function SubPageShell({
  breadcrumbs,
  children,
}: {
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-ink text-ink dark:text-foreground overflow-x-hidden">
      <div id="top-sentinel" className="absolute top-0 left-0 w-px h-px pointer-events-none" />
      <Header />

      <main id="main-content" className="pt-36 sm:pt-40 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
              {breadcrumbs.map((item, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={item.href} className="inline-flex items-center gap-1.5">
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-600" />}
                    {isLast ? (
                      <span className="text-ink dark:text-white font-bold" aria-current="page">
                        {item.name}
                      </span>
                    ) : (
                      <Link href={item.href} className="hover:text-[#F5A623] transition-colors">
                        {item.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {children}
        </div>
      </main>

      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
