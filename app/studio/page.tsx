import type { Metadata } from "next";
import { StudioHero } from "@/components/studio/StudioHero";
import { DemosPreviewSection } from "@/components/studio/DemosPreviewSection";
import { ServicesOverviewSection } from "@/components/studio/ServicesOverviewSection";
import { SelectedWorkSection } from "@/components/studio/SelectedWorkSection";
import { ProcessSection } from "@/components/studio/ProcessSection";
import { FounderSpotlightSection } from "@/components/studio/FounderSpotlightSection";
import { StartProjectCtaSection } from "@/components/studio/StartProjectCtaSection";
import { getProfile, getPublishedProjects } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: {
    absolute: "Studio Chawin — Clean Websites. No Agency Bloat.",
  },
  description:
    "Solo web studio by Chawin Phaikeaw. Explore interactive website demonstrations, clear starter pricing, and direct development for landing pages, portfolios, and small business websites.",
};

export const revalidate = 3600;

export default async function StudioPage() {
  const [profile, projects] = await Promise.all([
    getProfile(),
    getPublishedProjects(),
  ]);

  return (
    <>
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
