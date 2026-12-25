"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function StartProjectCtaSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).studio.cta;

  return (
    <section
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-4">{t.label}</p>
            <h2
              className="font-serif text-[2.25rem] sm:text-h1 leading-tight mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              {t.headline}
            </h2>
            <p
              className="text-body-lg leading-relaxed mb-9 max-w-xl mx-auto"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.body}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/start" className="btn-primary">
                {t.primaryCta}
                <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn-ghost">
                {t.secondaryCta}
              </Link>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="btn-text px-2 py-2"
              >
                <Mail size={14} />
                {t.emailCta}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
