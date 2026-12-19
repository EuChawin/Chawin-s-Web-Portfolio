import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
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
        <Reveal>
          <p className="section-label mb-3">Recognition</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Achievements.
          </h1>
        </Reveal>
        <p
          className="text-body-lg mb-14 max-w-xl"
          style={{ color: "var(--text-secondary)" }}
        >
          Milestones and accomplishments that mark important moments in my academic, personal, and extracurricular journey.
        </p>

        <AchievementsTimeline achievements={achievements} />
      </div>
    </div>
  );
}
