import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
import { getPublishedAchievements } from "@/lib/supabase/queries";
import { AchievementsTimeline } from "./_components/AchievementsTimeline";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Awards, academic achievements, scholarships, and recognition earned by Chawin Phaikeaw.",
};

export const revalidate = 3600;

export default async function AchievementsPage() {
  const achievements = await getPublishedAchievements();

  return (
    <div className="section-padding">
      <div className="container-main">
        <LocalizedPageHeader pageKey="achievements" subtitleMaxWidth="max-w-xl" />
        <AchievementsTimeline achievements={achievements} />
      </div>
    </div>
  );
}
