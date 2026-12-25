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

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      {demo.coverImage ? (
                        <Image
                          src={demo.coverImage}
                          alt={demo.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col justify-between p-6"
                          style={{
                            background: "linear-gradient(145deg, #0B1120 0%, #162647 100%)",
                            color: "#F8FAFC",
                          }}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                            <span>kestrel.app</span>
                            <span className="text-blue-300">B2B SaaS Launch</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2.5 my-2">
                            {[
                              { l: "Trials", v: "148" },
                              { l: "Retention", v: "96%" },
                              { l: "Reply", v: "11m" },
                            ].map((s) => (
                              <div key={s.l} className="rounded-lg p-2.5 bg-white/[0.06] border border-white/10">
                                <p className="text-[10px] text-slate-400">{s.l}</p>
                                <p className="text-lg font-semibold text-white">{s.v}</p>
                              </div>
                            ))}
                          </div>
                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full w-3/4 rounded-full bg-blue-500" />
                          </div>
                        </div>
                      )}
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
