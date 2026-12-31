// FILE: app/forever-moments-club/page.tsx
import type { Metadata } from "next";
import ServiceLandingPage from "../../components/ServiceLandingPage";
import { SERVICE_PAGES } from "../../lib/servicePages";
import { buildPageMetadata } from "../../lib/seo";

const config = SERVICE_PAGES.find((s) => s.slug === "forever-moments-club")!;

export const metadata: Metadata = buildPageMetadata({
  title: config.metaTitle,
  description: config.metaDescription,
  path: config.path,
  imageAlt: config.title,
});

export default function ForeverMomentsClubPage() {
  return <ServiceLandingPage config={config} />;
}
