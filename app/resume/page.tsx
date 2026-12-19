import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutTemplate,
  Trophy,
} from "lucide-react";
import { getActiveResumeFile } from "@/lib/supabase/queries";
import { formatDateShort } from "@/lib/utils/slug";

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

const quickLinks = [
  { href: "/projects", label: "Projects", desc: "Technical builds & case studies", Icon: FolderKanban },
  { href: "/activities", label: "Activities", desc: "Leadership, camps & events", Icon: LayoutTemplate },
  { href: "/achievements", label: "Achievements", desc: "Awards & recognition", Icon: Trophy },
  { href: "/certifications", label: "Certifications", desc: "Verified credentials", Icon: Award },
];

export default async function ResumePage() {
  const activeResume = await getActiveResumeFile();
  const sizeLabel = formatFileSize(activeResume?.file_size_bytes);

  return (
    <div className="section-padding">
      <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">CV</p>
        <h1
          className="font-serif text-display leading-none mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          Resume.
        </h1>
        <p
          className="text-body-lg mb-10 max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          My full curriculum vitae covering education, engineering projects, leadership roles, international programs, and achievements.
        </p>

        {/* Clean Document Card (avoids native Chromium PDF plugin z-index occlusion over sticky navbar) */}
        <section
          className="rounded-2xl border p-8 md:p-10 mb-12"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div
                className="w-14 h-16 rounded-xl border flex items-center justify-center shrink-0"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--border)",
                  color: "var(--accent)",
                }}
              >
                <FileText size={26} />
              </div>
              <div>
                <p className="section-label mb-1.5">Curriculum Vitae · PDF</p>
                <h2
                  className="font-serif text-h3 leading-snug mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeResume?.file_name || "Chawin Phaikeaw Resume.pdf"}
                </h2>
                <p className="text-body-sm" style={{ color: "var(--text-secondary)" }}>
                  {activeResume
                    ? `Updated ${formatDateShort(activeResume.created_at)}${sizeLabel ? ` · ${sizeLabel}` : ""}`
                    : "Resume currently being updated."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={activeResume ? "/api/resume/download" : "#"}
                className={`btn-primary whitespace-nowrap ${
                  !activeResume ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
                }`}
              >
                <Download size={15} />
                Download PDF
              </a>
              <a
                href={activeResume ? "/api/resume/view" : "#"}
                target={activeResume ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`btn-ghost whitespace-nowrap ${
                  !activeResume ? "opacity-50 cursor-not-allowed pointer-events-none" : ""
                }`}
              >
                <ExternalLink size={15} />
                View PDF
              </a>
            </div>
          </div>

          {activeResume && (
            <p
              className="text-caption mt-6 pt-5 border-t"
              style={{ borderColor: "var(--border)", color: "var(--text-tertiary)" }}
            >
              Opens cleanly in your browser&apos;s native PDF reader for full-resolution viewing, printing, and text selection.
            </p>
          )}
        </section>

        {/* Explore Supporting Sections */}
        <div>
          <p className="section-label mb-5">Explore in Detail</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickLinks.map(({ href, label, desc, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-xl border p-5 flex items-center gap-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-sm"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    color: "var(--accent)",
                  }}
                >
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-body-sm" style={{ color: "var(--text-primary)" }}>
                    {label}
                  </p>
                  <p className="text-caption truncate" style={{ color: "var(--text-secondary)" }}>
                    {desc}
                  </p>
                </div>
                <ArrowRight
                  size={15}
                  className="shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] transition-all"
                  style={{ color: "var(--text-tertiary)" }}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
