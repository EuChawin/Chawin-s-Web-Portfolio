"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedAddons, getLocalizedServices } from "@/lib/i18n/studio-localized";
import { cn } from "@/lib/utils";

export function ServicesOverviewSection() {
  const { lang } = useLanguage();
  const allT = getTranslations(lang);
  const t = allT.studio.servicesOverview;
  const servicesT = allT.services;
  const services = getLocalizedServices(lang);
  const addons = getLocalizedAddons(lang);
  const [currency, setCurrency] = useState<"THB" | "USD">(lang === "th" ? "THB" : "USD");

  useEffect(() => {
    setCurrency(lang === "th" ? "THB" : "USD");
  }, [lang]);

  return (
    <section
      className="section-padding border-t"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
      }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Reveal>
              <p className="section-label mb-3">{t.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                className="font-serif text-h1 leading-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {t.headline}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p
                className="text-body-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.subtitle}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
              <div
                className="inline-flex items-center p-1 rounded-full border"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                role="group"
                aria-label={servicesT.currencyLabel}
              >
                {(["THB", "USD"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={currency === code}
                    onClick={() => setCurrency(code)}
                    className={cn(
                      "px-3.5 min-h-[38px] rounded-full text-xs font-medium transition-colors",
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
                    {code === "THB" ? servicesT.currencies.THB : servicesT.currencies.USD}
                  </button>
                ))}
              </div>
              <Link href="/services" className="btn-text shrink-0">
                {t.compareCta}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        <p className="text-caption mb-8" style={{ color: "var(--text-tertiary)" }}>
          {servicesT.pricingMarketNote}
        </p>

        <StaggerChildren className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <article
                className="rounded-2xl border p-7 md:p-8 h-full flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--accent)]/45"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className="font-mono text-caption font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {service.number}
                  </span>
                  <span
                    className={cn(
                      "badge text-[10px]",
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

                <h3
                  className="font-serif text-h3 leading-snug mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {service.title}
                </h3>

                <p
                  className="text-body-sm leading-relaxed mb-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {service.tagline}
                </p>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {service.deliverables.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-body-sm"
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

                <div
                  className="pt-5 border-t mt-auto"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-4">
                    <div>
                      <p
                        className="text-[11px] uppercase tracking-wider mb-0.5"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {t.startingFrom}
                      </p>
                    <p
                      className="font-serif text-[1.45rem] leading-none tabular-nums"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {currency === "THB" ? service.startingThb : service.startingUsd}
                    </p>
                    </div>
                    <span
                      className="text-caption tabular-nums"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {service.timeline}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn-text text-[13px]"
                    >
                      {t.detailsScope}
                      <ArrowRight size={13} />
                    </Link>
                    <Link
                      href={`/start?service=${service.slug}`}
                      className="text-[13px] font-medium hover:underline underline-offset-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t.requestQuote}
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Care retainer & Scoping session compact strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {addons.map((addon) => (
            <div
              key={addon.name}
              className="rounded-xl border px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                background: "var(--bg)",
                borderColor: "var(--border)",
              }}
            >
              <div className="min-w-0">
                <p
                  className="text-body-sm font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {addon.name}
                </p>
                <p
                  className="text-caption leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {addon.summary}
                </p>
              </div>
              <div className="sm:text-right shrink-0">
                <p
                  className="text-body-sm font-medium tabular-nums"
                  style={{ color: "var(--accent)" }}
                >
                  {currency === "THB" ? addon.priceThb : addon.priceUsd}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
