import type { Metadata } from "next";
import { StudioHero } from "@/components/studio/StudioHero";
import { ServicesOverviewSection } from "@/components/studio/ServicesOverviewSection";
import { SelectedWorkSection } from "@/components/studio/SelectedWorkSection";
import { ProcessSection } from "@/components/studio/ProcessSection";
import { FounderSpotlightSection } from "@/components/studio/FounderSpotlightSection";
import { StartProjectCtaSection } from "@/components/studio/StartProjectCtaSection";
import { getProfile, getPublishedProjects } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: {
    absolute: "Studio Chawin — Clean Websites, Landing Pages & Portfolios",
  },
  description:
    "Solo web studio by Chawin Phaikeaw. Clean, mobile-ready landing pages, personal portfolios, small business websites, and quick refreshes for Thailand and worldwide.",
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
      <ServicesOverviewSection />
      <SelectedWorkSection projects={projects} />
      <ProcessSection />
      <FounderSpotlightSection profile={profile} />
      <StartProjectCtaSection />
    </>
  );
}
