"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StudioHomeBand() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.studioBand;

  return (
    <section
      className="py-16 md:py-20 border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <Reveal>
          <div
            className="rounded-2xl border p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            style={{
              background: "var(--bg)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="live-dot" />
                <p className="section-label">{STUDIO_CONFIG.name}</p>
              </div>
              <h2
                className="font-serif text-h2 leading-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {t.heading}
              </h2>
              <p
                className="text-body-lg leading-relaxed max-w-xl"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.bodyPrefix}
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                  {STUDIO_CONFIG.name}
                </span>
                {t.bodySuffix}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center lg:justify-end gap-3">
              <Link href="/studio" className="btn-primary justify-center whitespace-nowrap">
                {t.visitStudio}
                <ArrowRight size={15} />
              </Link>
              <Link href="/demos" className="btn-ghost justify-center whitespace-nowrap">
                {lang === "th" ? "ดูตัวอย่างเว็บ" : "Explore Demos"}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
