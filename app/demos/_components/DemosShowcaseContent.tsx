"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { STUDIO_DEMOS, getDemoCopy, type DemoCategory } from "@/lib/studio/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function DemosShowcaseContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).demos;
  const [filter, setFilter] = useState<"all" | DemoCategory>("all");

  const visibleDemos =
    filter === "all"
      ? STUDIO_DEMOS
      : STUDIO_DEMOS.filter((d) => d.category === filter);

  return (
    <div className="section-padding">
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">{t.label}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1
            className="font-serif text-display leading-none mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            {t.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="text-body-lg mb-4 max-w-2xl leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.subtitle}
          </p>
          <p
            className="text-caption mb-10 max-w-2xl"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t.disclaimer}
          </p>
        </Reveal>

        {/* Filter pills */}
        <div
          className="flex flex-wrap gap-2 mb-12 pb-6 border-b"
          style={{ borderColor: "var(--border)" }}
          role="group"
          aria-label="Filter demonstrations"
        >
          {(
            [
              { id: "all", label: t.filters.all },
              { id: "cafe", label: t.filters.cafe },
              { id: "salon", label: t.filters.salon },
              { id: "service", label: t.filters.service },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-body-sm font-medium border transition-colors",
                  active
                    ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                    : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Rich Showcase Cards */}
        <StaggerChildren key={filter} className="space-y-8 mb-20">
          {visibleDemos.map((demo) => {
            const copy = getDemoCopy(demo, lang);
            return (
              <StaggerItem key={demo.slug}>
                <article
                  className="group rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-300 hover:shadow-lg hover:border-[var(--accent)]/40"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <Link
                    href={demo.route}
                    className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden block"
                    style={{ background: "var(--bg-surface-2)" }}
                  >
                    <Image
                      src={demo.coverImage}
                      alt={`${demo.name} — ${copy.categoryLabel}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
                    />
                    <div
                      className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider backdrop-blur-md"
                      style={{
                        backgroundColor: "rgba(20, 20, 19, 0.72)",
                        color: "#F4F2EC",
                      }}
                    >
                      <span>{demo.number}</span>
                      <span className="opacity-40">·</span>
                      <span>{t.conceptBadge}</span>
                    </div>
                  </Link>

                  <div className="lg:col-span-5 p-7 md:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="badge badge-accent text-[10px]">
                          {copy.categoryLabel}
                        </span>
                        <span
                          className="text-[11px] font-mono"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {demo.typography}
                        </span>
                      </div>

                      <h2
                        className="font-serif text-h2 leading-tight mb-2.5"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {demo.name}
                      </h2>

                      <p
                        className="text-body-sm font-medium mb-3"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {copy.tagline}
                      </p>

                      <p
                        className="text-body-sm leading-relaxed mb-5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {copy.description}
                      </p>

                      {/* Color palette swatches */}
                      <div className="flex items-center gap-2 mb-5">
                        <span
                          className="text-[11px] uppercase tracking-wider mr-1"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {t.paletteLabel}
                        </span>
                        {demo.palette.map((swatch) => (
                          <span
                            key={swatch.hex}
                            title={`${swatch.name} (${swatch.hex})`}
                            className="w-5 h-5 rounded-full border shrink-0"
                            style={{
                              backgroundColor: swatch.hex,
                              borderColor: "var(--border)",
                            }}
                          />
                        ))}
                      </div>

                      <ul className="space-y-2 mb-7">
                        {copy.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-body-sm"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <Check
                              size={14}
                              className="mt-1 shrink-0"
                              style={{ color: "var(--accent)" }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="flex flex-wrap items-center gap-3 pt-5 border-t"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Link href={demo.route} className="btn-primary text-sm">
                        {t.openDemo}
                        <ArrowUpRight size={14} />
                      </Link>
                      <Link href={demo.startUrl} className="btn-ghost text-sm">
                        {t.requestSimilar}
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>

        {/* Closing CTA */}
        <div
          className="rounded-2xl border p-8 md:p-12 text-center"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
        >
          <p className="section-label mb-3">{t.ctaLabel}</p>
          <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
            {t.ctaHeading}
          </h2>
          <p
            className="text-body mb-7 max-w-lg mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.ctaBody}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/start?service=business-websites" className="btn-primary">
              {t.ctaPrimary}
              <ArrowRight size={15} />
            </Link>
            <Link href="/services" className="btn-ghost">
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
