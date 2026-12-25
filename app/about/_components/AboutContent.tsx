"use client";

import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Brain,
  Rocket,
  BookOpen,
  Plane,
  Globe,
  FlaskConical,
  Target,
} from "lucide-react";
import Link from "next/link";
import { ORIGOFORM_URL } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

const INTEREST_ICONS = [Cpu, Brain, Rocket, BookOpen, Plane, Globe, FlaskConical, Target];

export function AboutContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).about;

  return (
    <div className="section-padding">
      <div className="container-main">
        {/* Page heading */}
        <p className="section-label mb-3">{t.label}</p>
        <h1
          className="font-serif text-[2.15rem] sm:text-[3rem] lg:text-display mb-10 md:mb-14 max-w-3xl leading-[1.08]"
          style={{ color: "var(--text-primary)" }}
        >
          {t.title}
        </h1>

        {/* Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-20">
          <div className="lg:col-span-7 space-y-5">
            {t.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-body-lg"
                style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
              >
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.1}>
              <div
                className="rounded-2xl border p-6 md:p-7"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <p className="section-label mb-5">{t.quickFactsLabel}</p>
                <div className="flex flex-col">
                  {t.quickFacts.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex items-start justify-between gap-4 py-3 border-b last:border-0"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span
                        className="text-caption uppercase tracking-wider shrink-0 pt-0.5"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-body-sm font-medium text-right"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <Reveal>
            <p className="section-label mb-8">{t.valuesLabel}</p>
          </Reveal>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.values.map((v) => (
              <StaggerItem key={v.title}>
                <div
                  className="rounded-2xl border p-7 h-full"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <h2
                    className="font-serif text-h3 mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {v.title}
                  </h2>
                  <p
                    className="text-body"
                    style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}
                  >
                    {v.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>

        {/* International — Finland highlight */}
        <div className="mb-20">
          <Reveal>
            <p className="section-label mb-6">{t.intlLabel}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div
              className="rounded-2xl border p-8 md:p-12"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span
                  className="inline-flex items-center justify-center w-12 h-9 rounded-md overflow-hidden border shrink-0"
                  style={{ borderColor: "var(--border)" }}
                  aria-label="Flag of Finland"
                >
                  <svg viewBox="0 0 18 11" className="w-full h-full" aria-hidden="true">
                    <rect width="18" height="11" fill="#FFFFFF" />
                    <rect x="5" width="3" height="11" fill="#003580" />
                    <rect y="4" width="18" height="3" fill="#003580" />
                  </svg>
                </span>
                <div>
                  <h2
                    className="font-serif text-h2 leading-tight"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {t.intlTitle}
                  </h2>
                  <p
                    className="text-body-sm mt-1"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {t.intlSub}
                  </p>
                </div>
              </div>
              <div className="space-y-4 max-w-prose">
                <p
                  className="text-body-lg"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
                >
                  {t.intlP1}
                </p>
                <p
                  className="text-body-lg"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
                >
                  {t.intlP2}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interests */}
        <div className="mb-16">
          <Reveal>
            <p className="section-label mb-6">{t.interestsLabel}</p>
          </Reveal>
          <div className="flex flex-wrap gap-2.5">
            {t.interests.map((label, idx) => {
              const Icon = INTEREST_ICONS[idx] || Target;
              return (
                <div key={label} className="skill-chip">
                  <Icon size={14} style={{ color: "var(--accent)" }} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Explore More */}
        <div className="mb-12">
          <p className="section-label mb-4">
            {lang === "th" ? "ดูข้อมูลเพิ่มเติม" : "Explore More"}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {[
              { href: "/skills", label: lang === "th" ? "ทักษะ" : "Skills" },
              { href: "/activities", label: lang === "th" ? "กิจกรรม" : "Activities" },
              { href: "/certifications", label: lang === "th" ? "ใบรับรอง" : "Certifications" },
              { href: "/recommendations", label: lang === "th" ? "จดหมายรับรอง" : "Recommendations" },
              { href: "/achievements", label: lang === "th" ? "รางวัลและความสำเร็จ" : "Achievements" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full border text-body-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                <span>{item.label}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="pt-12 border-t" style={{ borderColor: "var(--border)" }}>
          <p className="text-body-lg mb-6" style={{ color: "var(--text-secondary)" }}>
            {t.ctaText}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              {t.ctaProjects} <ArrowRight size={14} />
            </Link>
            <a
              href={ORIGOFORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {lang === "th" ? "เยี่ยมชม Origoform" : "Visit Origoform"}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link href="/contact" className="btn-text px-2 py-2">
              {t.ctaContact}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
