"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export type PageHeaderKey =
  | "projects"
  | "blog"
  | "activities"
  | "achievements"
  | "certifications"
  | "recommendations"
  | "services"
  | "start";

export function LocalizedPageHeader({
  pageKey,
  subtitleMaxWidth = "max-w-2xl",
}: {
  pageKey: PageHeaderKey;
  subtitleMaxWidth?: string;
}) {
  const { lang } = useLanguage();
  const content = getTranslations(lang).pageHeaders[pageKey];

  return (
    <>
      <Reveal>
        <p className="section-label mb-3">{content.label}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1
          className="font-serif text-display leading-none mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          {content.title}
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p
          className={`text-body-lg ${content.note ? "mb-3" : "mb-12"} ${subtitleMaxWidth} leading-relaxed`}
          style={{ color: "var(--text-secondary)" }}
        >
          {content.description}
        </p>
        {content.note && (
          <p className="text-caption mb-12" style={{ color: "var(--text-tertiary)" }}>
            {content.note}
          </p>
        )}
      </Reveal>
    </>
  );
}
