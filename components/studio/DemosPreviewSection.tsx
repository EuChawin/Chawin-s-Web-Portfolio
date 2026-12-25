"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { STUDIO_DEMOS, getDemoCopy } from "@/lib/studio/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function DemosPreviewSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).studio.demosPreview;

  return (
    <section
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <p className="section-label mb-3">{t.label}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                className="font-serif text-h1 leading-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {t.headline}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p
                className="text-body-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.subtitle}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <Link href="/demos" className="btn-text shrink-0">
              {t.viewAll}
              <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <StaggerChildren className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STUDIO_DEMOS.map((demo) => {
            const copy = getDemoCopy(demo, lang);
            return (
              <StaggerItem key={demo.slug}>
                <article
                  className="group rounded-2xl border overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--accent)]/45"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <Link href={demo.route} className="flex flex-col flex-1">
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ background: "var(--bg-surface-2)" }}
                    >
                      <Image
                        src={demo.coverImage}
                        alt={demo.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="badge badge-accent text-[10px]">
                          {copy.categoryLabel}
                        </span>
                        <span
                          className="font-mono text-[11px]"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {demo.number}
                        </span>
                      </div>

                      <h3
                        className="font-serif text-h3 leading-snug mb-2 group-hover:text-[var(--accent)] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {demo.name}
                      </h3>
                      <p
                        className="text-body-sm leading-relaxed mb-4 flex-1"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {copy.tagline}
                      </p>

                      <div className="flex items-center gap-1.5 mt-auto">
                        {demo.palette.map((s) => (
                          <span
                            key={s.hex}
                            className="w-3.5 h-3.5 rounded-full border"
                            style={{ backgroundColor: s.hex, borderColor: "var(--border)" }}
                            title={s.name}
                          />
                        ))}
                      </div>
                    </div>
                  </Link>

                  <div
                    className="flex items-center justify-between gap-3 px-6 py-4 border-t"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Link href={demo.route} className="btn-text text-[13px]">
                      {t.openDemo}
                      <ArrowUpRight size={13} />
                    </Link>
                    <Link
                      href={demo.startUrl}
                      className="text-[12px] font-medium hover:underline underline-offset-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t.similar}
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
