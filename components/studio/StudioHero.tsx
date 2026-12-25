"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StudioHero() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).studio.hero;

  return (
    <section className="pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="container-main">
        <div className="max-w-4xl">
          <div
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border mb-7"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border)",
            }}
          >
            <span className="live-dot" />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.1em] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.badge}
            </span>
          </div>

          <h1
            className="font-serif text-[2.5rem] leading-[1.08] sm:text-[3.75rem] md:text-[4.5rem] md:leading-[1.04] tracking-[-0.025em] mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            {t.titleBefore}
            <span className="italic" style={{ color: "var(--accent)" }}>
              {t.titleItalic}
            </span>
          </h1>

          <p
            className="text-body-lg md:text-[1.2rem] max-w-2xl leading-relaxed mb-9"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-14">
            <Link href="/demos" className="btn-primary">
              {t.primaryCta}
              <ArrowRight size={15} />
            </Link>
            <Link href="/start" className="btn-ghost">
              {t.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Studio Principles Strip */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 pt-9 border-t md:divide-x"
          style={{ borderColor: "var(--border)" }}
        >
          {t.principles.map((item, idx) => (
            <div
              key={item.label}
              className="md:px-8 md:first:pl-0 md:last:pr-0 flex items-start gap-3"
              style={{ borderColor: "var(--border)" }}
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0"
                style={{ color: idx === 0 ? "var(--accent)" : "var(--text-tertiary)" }}
              />
              <div>
                <p
                  className="text-body-sm font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-caption leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
