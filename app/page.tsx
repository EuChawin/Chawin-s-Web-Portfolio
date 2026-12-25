import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { MilestonesStrip } from "@/components/sections/MilestonesStrip";
import { StudioHomeBand } from "@/components/studio/StudioHomeBand";
import { StorytellingSection } from "@/components/sections/StorytellingSection";
import { FinlandSection } from "@/components/sections/FinlandSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { RecommendationsPreviewSection } from "@/components/sections/RecommendationsPreviewSection";
import { CurrentlySection } from "@/components/sections/CurrentlySection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import {
  getProfile,
  getCurrentlyItems,
  getPublishedTimeline,
  getFeaturedProjects,
} from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: {
    absolute: "Chawin Phaikeaw — Computer Engineering Student & Founder of Studio Chawin",
  },
  description:
    "Personal portfolio of Chawin Phaikeaw — Computer Engineering student at KMITL, founder of Studio Chawin, builder, and international program participant.",
};

export const revalidate = 3600;

export default async function HomePage() {
  const [profile, currentlyItems, timelineItems, featuredProjects] =
    await Promise.all([
      getProfile(),
      getCurrentlyItems(),
      getPublishedTimeline(),
      getFeaturedProjects(),
    ]);

  return (
    <>
      <HeroSection profile={profile} />
      <MilestonesStrip profile={profile} />
      <StudioHomeBand />
      <StorytellingSection />
      <FinlandSection />
      <TimelineSection items={timelineItems} />
      <RecommendationsPreviewSection />
      <CurrentlySection items={currentlyItems} />
      <FeaturedProjectsSection projects={featuredProjects} />
    </>
  );
}
