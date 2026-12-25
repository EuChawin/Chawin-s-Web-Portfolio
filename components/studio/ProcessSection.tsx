"use client";

import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedProcess } from "@/lib/i18n/studio-localized";

export function ProcessSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).studio.process;
  const process = getLocalizedProcess(lang);

  return (
    <section
      id="process"
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <div className="max-w-2xl mb-14">
          <Reveal>
            <p className="section-label mb-3">{t.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              className="font-serif text-h1 leading-tight mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {t.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.subtitle}
            </p>
          </Reveal>
        </div>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((item) => (
            <StaggerItem key={item.step}>
              <div
                className="rounded-2xl border p-6 md:p-7 h-full flex flex-col"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <span
                  className="font-mono text-caption font-medium mb-4"
                  style={{ color: "var(--accent)" }}
                >
                  {item.step}
                </span>
                <h3
                  className="font-serif text-h3 leading-snug mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-body-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
