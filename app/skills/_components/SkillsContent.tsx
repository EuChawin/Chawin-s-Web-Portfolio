"use client";

import { Code2, Cpu, Wrench, Compass } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

const CATEGORY_ICONS = [Code2, Cpu, Wrench, Compass];

export function SkillsContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).skills;

  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">{t.label}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-5"
            style={{ color: "var(--text-primary)" }}
          >
            {t.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-3 max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.subtitle}
          </p>
        </Reveal>
        <p
          className="text-body-sm mb-14 italic"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t.quote}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {t.categories.map(({ name, description, skills }, idx) => {
            const Icon = CATEGORY_ICONS[idx] || Code2;
            return (
              <section
                key={name}
                className="rounded-2xl border p-7 flex flex-col"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--border)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <h2
                    className="font-serif text-h3 leading-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {name}
                  </h2>
                </div>

                <p
                  className="text-body-sm mb-6 leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section
          className="pt-14 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="section-label mb-3">{t.beyondLabel}</p>
          <h2
            className="font-serif text-h2 mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            {t.beyondTitle}
          </h2>
          <p
            className="text-body-sm mb-7 max-w-xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.beyondSub}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {t.interests.map((interest) => (
              <span key={interest} className="skill-chip">
                {interest}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
