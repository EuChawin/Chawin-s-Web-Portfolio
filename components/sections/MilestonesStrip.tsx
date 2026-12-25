"use client";

import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import type { Profile } from "@/lib/types/database";

interface Milestone {
  display: string;
  label: string;
}

function buildMilestones(
  profile: Profile | null,
  labels: { gpa: string; ielts: string; certs: string; projects: string }
): Milestone[] {
  const meta = (profile?.metadata as Record<string, unknown> | null) ?? {};
  const parseNum = (v: unknown, fallback: number) => {
    const n = parseFloat(String(v ?? ""));
    return Number.isNaN(n) ? fallback : n;
  };

  const gpa = parseNum(profile?.gpa, 4.0);
  const ielts = parseNum(meta["ielts_score"], 7.0);
  const certs = parseNum(meta["certifications_count"], 10);
  const projects = parseNum(meta["projects_count"], 6);

  return [
    { display: gpa.toFixed(1), label: labels.gpa },
    { display: ielts.toFixed(1), label: labels.ielts },
    { display: `${Math.round(certs)}+`, label: labels.certs },
    { display: `${Math.round(projects)}+`, label: labels.projects },
  ];
}

export function MilestonesStrip({ profile }: { profile: Profile | null }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.milestones;
  const milestones = buildMilestones(profile, t);

  return (
    <section
      className="py-14 md:py-18"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container-main">
        <p className="section-label mb-8 text-center">{t.label}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {milestones.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.05} immediate>
              <div className="text-center">
                <p
                  className="font-serif text-[2.5rem] md:text-[3.5rem] leading-none mb-2 tabular-nums"
                  style={{ color: "var(--text-primary)" }}
                >
                  {m.display}
                </p>
                <p
                  className="text-body-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {m.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
