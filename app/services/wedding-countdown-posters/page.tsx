// FILE: app/services/wedding-countdown-posters/page.tsx
import type { Metadata } from "next";
import ServiceLandingPage from "../../../components/ServiceLandingPage";
import { SERVICE_PAGES } from "../../../lib/servicePages";
import { buildPageMetadata } from "../../../lib/seo";

const config = SERVICE_PAGES.find((s) => s.slug === "wedding-countdown-posters")!;

export const metadata: Metadata = buildPageMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  path: config.path,
  imageAlt: config.title,
});

export default function WeddingCountdownPage() {
  return <ServiceLandingPage config={config} />;
}
