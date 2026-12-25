import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
import { getPublishedCertifications } from "@/lib/supabase/queries";
import { CertificationsList } from "./_components/CertificationsList";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications and credentials earned by Chawin Phaikeaw.",
};

export const revalidate = 3600;

export default async function CertificationsPage() {
  const certifications = await getPublishedCertifications();

  return (
    <div className="section-padding">
      <div className="container-main">
        <LocalizedPageHeader pageKey="certifications" subtitleMaxWidth="max-w-xl" />
        <CertificationsList certifications={certifications} />
      </div>
    </div>
  );
}
