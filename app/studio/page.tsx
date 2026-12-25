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
    absolute: "Studio Chawin — Web Software & Practical AI Studio",
  },
  description:
    "Founder-led digital technology studio by Chawin Phaikeaw. Custom Next.js websites, practical AI & workflow automation, and database-backed web apps for Thailand and worldwide.",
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
