import type { Metadata } from "next";
import { StudioHero } from "@/components/studio/StudioHero";
import { DemosPreviewSection } from "@/components/studio/DemosPreviewSection";
import { ServicesOverviewSection } from "@/components/studio/ServicesOverviewSection";
import { SelectedWorkSection } from "@/components/studio/SelectedWorkSection";
import { ProcessSection } from "@/components/studio/ProcessSection";
import { FounderSpotlightSection } from "@/components/studio/FounderSpotlightSection";
import { StartProjectCtaSection } from "@/components/studio/StartProjectCtaSection";
import { getProfile, getPublishedProjects } from "@/lib/supabase/queries";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { escapeJsonLd } from "@/lib/security/validation";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export const metadata: Metadata = {
  title: {
    absolute: "Studio Chawin — Design-Led Websites, Engineered from Scratch",
  },
  description:
    "Independent digital studio by Chawin Phaikeaw (KMITL). Custom landing pages, portfolios, and small business websites built with modern web engineering, fixed starter pricing, and 100% code ownership.",
  alternates: {
    canonical: `${siteUrl}/studio`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/studio`,
    title: "Studio Chawin — Design-Led Websites, Engineered from Scratch",
    description:
      "Custom landing pages, portfolios, and small business websites built directly with the engineer. Explore live demos and transparent pricing.",
  },
};

const studioJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: STUDIO_CONFIG.name,
  url: `${siteUrl}/studio`,
  description:
    "Independent digital studio specializing in design-led landing pages, personal portfolios, small business websites, and website refreshes.",
  email: `mailto:${STUDIO_CONFIG.email}`,
  areaServed: ["TH", "Worldwide"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangkok",
    addressCountry: "TH",
  },
  founder: {
    "@type": "Person",
    name: STUDIO_CONFIG.founderName,
    url: siteUrl,
  },
  sameAs: [STUDIO_CONFIG.socials.github, STUDIO_CONFIG.socials.linkedin],
};

export const revalidate = 3600;

export default async function StudioPage() {
  const [profile, projects] = await Promise.all([
    getProfile(),
    getPublishedProjects(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(studioJsonLd) }}
      />
      <StudioHero />
      <DemosPreviewSection />
      <ServicesOverviewSection />
      <SelectedWorkSection projects={projects} />
      <ProcessSection />
      <FounderSpotlightSection profile={profile} />
      <StartProjectCtaSection />
    </>
  );
}
