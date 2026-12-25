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
      className="py-14 md:py-20 border-b"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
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
                className="text-body-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.bodyPrefix}
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                  {STUDIO_CONFIG.name}
                </span>
                {t.bodySuffix}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/studio" className="btn-primary">
                {t.visitStudio}
                <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn-ghost">
                {t.servicesPricing}
              </Link>
              <Link href="/start" className="btn-text px-2 py-2">
                {t.startProject}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
