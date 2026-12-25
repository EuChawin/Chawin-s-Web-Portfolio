"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StorytellingSection() {
  const { lang } = useLanguage();
  const panels = getTranslations(lang).home.storytelling;

  return (
    <section className="section-padding">
      <div className="container-main">
        {panels.map((panel, i) => (
          <div
            key={i}
            className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 md:py-14 ${
              i < panels.length - 1 ? "border-b" : ""
            }`}
            style={{ borderColor: "var(--border)" }}
          >
            {/* Label column */}
            <div className="md:col-span-3 flex items-start">
              <Reveal delay={0}>
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-caption font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="w-5 h-px"
                    style={{ background: "var(--border)" }}
                  />
                  <span className="section-label">{panel.label}</span>
                </div>
              </Reveal>
            </div>

            {/* Content column */}
            <div className="md:col-span-9 md:col-start-4">
              <Reveal delay={0.05}>
                <h2
                  className="font-serif text-h2 md:text-h1 mb-4 leading-tight"
                  style={{ color: "var(--text-primary)" }}
                >
                  {panel.headline}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className="text-body-lg max-w-prose"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
                >
                  {panel.body}
                </p>
              </Reveal>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
