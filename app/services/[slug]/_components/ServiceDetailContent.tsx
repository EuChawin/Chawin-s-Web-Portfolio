"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { STUDIO_DEMOS, getDemoCopy } from "@/lib/studio/demos";
import {
  getLocalizedEngagementMeta,
  getLocalizedServiceBySlug,
} from "@/lib/i18n/studio-localized";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types/database";

const RELEVANT_DEMO_SLUGS: Record<string, string[]> = {
  "business-websites": ["morrow-cafe", "maison-aura", "forma-studio"],
  "landing-pages": ["kestrel"],
  "website-refresh": ["morrow-cafe", "forma-studio", "kestrel"],
};

export function ServiceDetailContent({
  slug,
  allProjects,
}: {
  slug: string;
  allProjects: Project[];
}) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const service = getLocalizedServiceBySlug(slug, lang);
  const [currency, setCurrency] = useState<"THB" | "USD">(lang === "th" ? "THB" : "USD");

  useEffect(() => {
    setCurrency(lang === "th" ? "THB" : "USD");
  }, [lang]);

  if (!service) return null;

  const related = allProjects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const relevantDemoSlugs = RELEVANT_DEMO_SLUGS[service.slug] || [];
  const relevantDemos = STUDIO_DEMOS.filter((d) => relevantDemoSlugs.includes(d.slug));

  return (
    <div className="section-padding">
      <div className="container-main">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-body-sm mb-8 transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <ArrowLeft size={14} /> {t.common.backToServices}
        </Link>

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="font-mono text-caption font-medium"
                style={{ color: "var(--accent)" }}
              >
                {service.number}
              </span>
              <span
                className={cn(
                  "badge",
                  service.availability === "Available Now"
                    ? "badge-success"
                    : "badge-default"
                )}
              >
                {lang === "th"
                  ? service.availability === "Available Now"
                    ? "เปิดรับงาน"
                    : "เสนอราคาตามขอบเขต"
                  : service.availability}
              </span>
            </div>
            <h1
              className="font-serif text-display leading-[1.06] mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              {service.title}
            </h1>
            <p
              className="text-body-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.tagline}
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div
              className="rounded-2xl border p-6 md:p-7"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="section-label">{t.services.detail.startingRange}</p>
                <div
                  className="inline-flex items-center p-0.5 rounded-full border"
                  style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  role="group"
                  aria-label={t.services.currencyLabel}
                >
                  {(["THB", "USD"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={currency === code}
                      onClick={() => setCurrency(code)}
                      className={cn(
                        "px-2.5 min-h-[34px] rounded-full text-[11px] font-medium transition-colors",
                        currency === code
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      )}
                      style={
                        currency === code
                          ? { backgroundColor: "var(--btn-primary-bg)" }
                          : undefined
                      }
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              <p
                className="font-serif text-[1.85rem] leading-tight tabular-nums mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {currency === "THB" ? service.rangeThb : service.rangeUsd}
              </p>
              <p
                className="text-caption leading-relaxed mb-5"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t.services.pricingMarketNote}
              </p>
              <div
                className="flex justify-between text-body-sm py-3 border-t border-b mb-6"
                style={{ borderColor: "var(--border)" }}
              >
                <span style={{ color: "var(--text-secondary)" }}>
                  {t.services.detail.typicalTimeline}
                </span>
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                  {service.timeline}
                </span>
              </div>
              <Link
                href={`/start?service=${service.slug}`}
                className="btn-primary w-full justify-center"
              >
                {t.services.requestQuote}
                <ArrowRight size={14} />
              </Link>
              <p
                className="text-caption text-center mt-3"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t.services.detail.freeChatNote}
              </p>
            </div>
          </aside>
        </div>

        {/* Problem & Approach */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12 border-t border-b mb-16"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <p className="section-label mb-3">{t.services.detail.problemLabel}</p>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.problem}
            </p>
          </div>
          <div>
            <p className="section-label mb-3">{t.services.detail.approachLabel}</p>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.approach}
            </p>
          </div>
        </div>

        {/* Packages */}
        <section className="mb-16">
          <p className="section-label mb-3">{t.services.detail.packagesLabel}</p>
          <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
            {t.services.detail.packagesHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-2xl border p-7 flex flex-col"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-serif text-h3" style={{ color: "var(--text-primary)" }}>
                    {pkg.name}
                  </h3>
                  <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                    {pkg.timeline}
                  </span>
                </div>
                <p
                  className="text-body-sm font-semibold tabular-nums mb-4"
                  style={{ color: "var(--accent)" }}
                >
                  {currency === "THB" ? pkg.priceThb : pkg.priceUsd}
                </p>
                <p
                  className="text-body-sm leading-relaxed mb-5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {pkg.summary}
                </p>
                <ul className="space-y-2 mt-auto">
                  {pkg.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-body-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables + Fit */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">{t.services.detail.deliverablesLabel}</p>
            <ul className="space-y-2.5">
              {service.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">{t.services.detail.goodFitLabel}</p>
            <ul className="space-y-2.5">
              {service.goodFit.map((g) => (
                <li
                  key={g}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--success)" }} />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">{t.services.detail.notFitLabel}</p>
            <ul className="space-y-2.5">
              {service.notAFit.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Minus size={14} className="mt-1 shrink-0" style={{ color: "var(--text-tertiary)" }} />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Relevant Live Demos */}
        {relevantDemos.length > 0 && (
          <section className="mb-16 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
            <p className="section-label mb-3">
              {lang === "th" ? "ตัวอย่างเว็บไซต์ที่เกี่ยวข้อง" : "Relevant Live Demos"}
            </p>
            <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
              {lang === "th"
                ? "ลองกดดูสไตล์งานจริงที่ใกล้เคียง"
                : "Explore live concept demos for this service."}
            </h2>
            <p className="text-body-sm mb-8" style={{ color: "var(--text-secondary)" }}>
              {lang === "th"
                ? "เว็บตัวอย่างแนวคิดแบรนด์สมมติที่เปิดใช้งานได้จริง ไม่ใช่งานลูกค้าจริง"
                : "Interactive fictional concept sites you can click through right now — not real client engagements."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relevantDemos.map((demo) => {
                const copy = getDemoCopy(demo, lang);
                return (
                  <Link
                    key={demo.slug}
                    href={demo.route}
                    className="group rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
                    style={{
                      background: "var(--bg-surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ background: "var(--bg-surface-2)" }}
                    >
                      {demo.coverImage ? (
                        <Image
                          src={demo.coverImage}
                          alt={demo.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col justify-between p-5"
                          style={{
                            background: "linear-gradient(145deg, #0B1120 0%, #162647 100%)",
                            color: "#F8FAFC",
                          }}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                            <span>kestrel.app</span>
                            <span className="text-blue-300">SaaS Launch</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 my-2">
                            {[
                              { l: "Trials", v: "148" },
                              { l: "Retention", v: "96%" },
                              { l: "Reply", v: "11m" },
                            ].map((s) => (
                              <div key={s.l} className="rounded-lg p-2 bg-white/[0.06] border border-white/10">
                                <p className="text-[10px] text-slate-400">{s.l}</p>
                                <p className="text-base font-semibold text-white">{s.v}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="badge badge-accent text-[10px] self-start mb-2.5">
                        {copy.categoryLabel}
                      </span>
                      <h3
                        className="font-serif text-xl mb-1.5 group-hover:text-[var(--accent)] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {demo.name}
                      </h3>
                      <p
                        className="text-body-sm line-clamp-2"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {copy.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
              {service.slug === "landing-pages" && (
                <Link
                  href="/"
                  className="group rounded-2xl border p-6 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div>
                    <span className="badge badge-default text-[10px] mb-3 inline-flex">
                      {lang === "th" ? "เว็บจริงที่ใช้งานอยู่" : "Live Portfolio Benchmark"}
                    </span>
                    <h3
                      className="font-serif text-xl mb-2 group-hover:text-[var(--accent)] transition-colors"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {lang === "th" ? "พอร์ตโฟลิโอส่วนตัวของชวิน" : "Chawin's Personal Portfolio"}
                    </h3>
                    <p
                      className="text-body-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {lang === "th"
                        ? "ดูโครงสร้างหน้าเว็บพอร์ตโฟลิโอจริงที่ใช้ Next.js รองรับ 2 ภาษา และโหมดสว่าง/มืด"
                        : "See how a multi-page personal portfolio runs live with Next.js, bilingual EN/TH, and dark/light modes."}
                    </p>
                  </div>
                  <span className="btn-text text-sm mt-5">
                    {lang === "th" ? "เปิดดูหน้าแรก" : "View Portfolio"}
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
          </section>
        )}

        {/* Related Portfolio Evidence */}
        {related.length > 0 && (
          <section className="pt-14 border-t" style={{ borderColor: "var(--border)" }}>
            <p className="section-label mb-3">{t.services.detail.relatedLabel}</p>
            <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
              {t.services.detail.relatedHeading}
            </h2>
            <p className="text-body-sm mb-8" style={{ color: "var(--text-secondary)" }}>
              {t.services.detail.relatedSub}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((project) => {
                const meta = project.metadata as Record<string, unknown> | null;
                const engagement = getLocalizedEngagementMeta(meta?.engagement_type, lang);
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
                    style={{
                      background: "var(--bg-surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ background: "var(--bg-surface-2)" }}
                    >
                      {project.cover_image_url && (
                        <Image
                          src={project.cover_image_url}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      {engagement && (
                        <span
                          className={cn(
                            "badge text-[10px] self-start mb-2.5",
                            engagement.className
                          )}
                        >
                          {engagement.shortLabel}
                        </span>
                      )}
                      <h3
                        className="font-serif text-xl mb-1.5 group-hover:text-[var(--accent)] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-body-sm line-clamp-2"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Closing Quote CTA */}
        <section
          className="mt-16 rounded-2xl border p-8 md:p-10 text-center"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
        >
          <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
            {lang === "th" ? "พร้อมเริ่มโปรเจกต์นี้หรือยังครับ?" : "Ready to scope your website?"}
          </h2>
          <p className="text-body mb-6 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            {lang === "th"
              ? "ส่งรายละเอียดสั้น ๆ มาได้เลย ผมจะตอบกลับพร้อมขอบเขตงานและใบเสนอราคาชัดเจนภายใน 24–48 ชั่วโมง"
              : "Share a quick note about your site and timeline. You'll get a clear written scope and fixed quote within 24–48 hours."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href={`/start?service=${service.slug}`} className="btn-primary">
              {t.services.requestQuote}
              <ArrowRight size={14} />
            </Link>
            <Link href="/demos" className="btn-ghost">
              {lang === "th" ? "ดูตัวอย่างเว็บไซต์จริง" : "Explore Live Demos"}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
