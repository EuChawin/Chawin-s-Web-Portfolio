import type { Metadata } from "next";
import { getActiveResumeFile } from "@/lib/supabase/queries";
import { formatDateShort } from "@/lib/utils/slug";
import { ResumeContent } from "./_components/ResumeContent";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download or view the resume of Chawin Phaikeaw, Computer Engineering student.",
};

export const revalidate = 3600;

function formatFileSize(bytes: number | null | undefined): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function ResumePage() {
  const activeResume = await getActiveResumeFile();
  const updatedLabel = activeResume ? formatDateShort(activeResume.created_at) : "";
  const sizeLabel = formatFileSize(activeResume?.file_size_bytes);

  return (
    <ResumeContent
      activeResume={activeResume}
      updatedLabel={updatedLabel}
      sizeLabel={sizeLabel}
    />
  );
}
