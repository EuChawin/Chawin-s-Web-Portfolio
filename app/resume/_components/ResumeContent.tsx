"use client";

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
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import type { ResumeFile } from "@/lib/types/database";

const QUICK_LINK_ICONS = [FolderKanban, LayoutTemplate, Trophy, Award];

export function ResumeContent({
  activeResume,
  updatedLabel,
  sizeLabel,
}: {
  activeResume: ResumeFile | null;
  updatedLabel: string;
  sizeLabel: string;
}) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).resume;

  return (
    <div className="section-padding">
      <div className="w-full max-w-4xl mx-auto px-6 md:px-10">
        <p className="section-label mb-3">{t.label}</p>
        <h1
          className="font-serif text-display leading-none mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          {t.title}
        </h1>
        <p
          className="text-body-lg mb-10 max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.subtitle}
        </p>

        {/* Clean Document Card */}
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
                <p className="section-label mb-1.5">{t.cardLabel}</p>
                <h2
                  className="font-serif text-h3 leading-snug mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeResume?.file_name || "Chawin Phaikeaw Resume.pdf"}
                </h2>
                <p className="text-body-sm" style={{ color: "var(--text-secondary)" }}>
                  {activeResume
                    ? `${t.updatedPrefix}${updatedLabel}${sizeLabel ? ` · ${sizeLabel}` : ""}`
                    : t.updatingFallback}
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
                {t.downloadPdf}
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
                {t.viewPdf}
              </a>
            </div>
          </div>

          {activeResume && (
            <p
              className="text-caption mt-6 pt-5 border-t"
              style={{ borderColor: "var(--border)", color: "var(--text-tertiary)" }}
            >
              {t.readerNote}
            </p>
          )}
        </section>

        {/* Explore Supporting Sections */}
        <div>
          <p className="section-label mb-5">{t.exploreLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.quickLinks.map(({ href, label, desc }, idx) => {
              const Icon = QUICK_LINK_ICONS[idx] || FolderKanban;
              return (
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
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
