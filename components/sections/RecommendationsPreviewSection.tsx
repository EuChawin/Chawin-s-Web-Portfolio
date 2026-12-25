"use client";

import Link from "next/link";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";
import { RECOMMENDATIONS } from "@/lib/data/recommendations-data";
import { RecommenderAvatar } from "@/components/ui/RecommenderAvatar";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

function getPullQuote(text: string, maxLen = 240): string {
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if (out.length + s.length > maxLen && out.length > 0) break;
    out += s;
  }
  return out.trim();
}

export function RecommendationsPreviewSection() {
  const previewRecs = RECOMMENDATIONS.slice(0, 2);
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.recommendationsPreview;

  return (
    <section
      className="section-padding border-t"
      style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
    >
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3">{t.label}</p>
              <h2
                className="font-serif text-h1 leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {t.headline}
              </h2>
              {t.originalNote && (
                <p className="text-caption mt-2" style={{ color: "var(--text-tertiary)" }}>
                  {t.originalNote}
                </p>
              )}
            </div>
            <Link href="/recommendations" className="btn-text shrink-0">
              {t.viewAll}
              <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {previewRecs.map((rec) => {
            const excerpt = getPullQuote(rec.text);
            return (
              <StaggerItem key={rec.id}>
                <article
                  className="p-8 border rounded-2xl h-full flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--accent)]/40"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <blockquote
                    className="font-serif text-[1.35rem] leading-snug mb-8 flex-1"
                    style={{ color: "var(--text-primary)" }}
                  >
                    &ldquo;{excerpt}&rdquo;
                  </blockquote>

                  <div
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-5 border-t mt-auto"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <RecommenderAvatar
                        name={rec.name}
                        initials={rec.initials}
                        image={rec.image}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <h3
                          className="font-medium text-sm leading-snug"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {rec.name}
                        </h3>
                        <p
                          className="text-xs leading-snug mt-0.5"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {rec.position}
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/recommendations"
                      className="text-xs font-medium shrink-0 inline-flex items-center gap-1 transition-opacity hover:opacity-75 self-start sm:self-end"
                      style={{ color: "var(--accent)" }}
                    >
                      {t.readLetter}
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
