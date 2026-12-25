"use client";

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
      <p className="section-label mb-3">{content.label}</p>
      <h1
        className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-display leading-[1.08] mb-5"
        style={{ color: "var(--text-primary)" }}
      >
        {content.title}
      </h1>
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
    </>
  );
}
