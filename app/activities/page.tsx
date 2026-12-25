import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
import { getPublishedActivities } from "@/lib/supabase/queries";
import { ActivitiesList } from "./_components/ActivitiesList";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Leadership, competition, international programs, and community — the experiences that shaped who I am beyond the classroom.",
};

export const revalidate = 3600;

export default async function ActivitiesPage() {
  const activities = await getPublishedActivities();

  return (
    <div className="section-padding">
      <div className="container-main">
        <LocalizedPageHeader pageKey="activities" subtitleMaxWidth="max-w-xl" />
        <ActivitiesList initialActivities={activities} />
      </div>
    </div>
  );
}
