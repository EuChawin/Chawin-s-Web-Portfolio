"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import {
  getLocalizedAddons,
  getLocalizedFaqs,
  getLocalizedProcess,
  getLocalizedServices,
} from "@/lib/i18n/studio-localized";
import { cn } from "@/lib/utils";

type CurrencyView = "both" | "THB" | "USD";
const CURRENCY_STORAGE_KEY = "studio_chawin_currency";

export function ServicesCatalog() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).services;
  const services = getLocalizedServices(lang);
  const addons = getLocalizedAddons(lang);
  const process = getLocalizedProcess(lang);
  const faqs = getLocalizedFaqs(lang);

  const [currency, setCurrency] = useState<CurrencyView>(lang === "th" ? "THB" : "USD");
  const [hasExplicitCurrency, setHasExplicitCurrency] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === "both" || saved === "THB" || saved === "USD") {
        setCurrency(saved);
        setHasExplicitCurrency(true);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  useEffect(() => {
    if (!hasExplicitCurrency) {
      setCurrency(lang === "th" ? "THB" : "USD");
    }
  }, [lang, hasExplicitCurrency]);

  const handleCurrencyChange = (next: CurrencyView) => {
    setCurrency(next);
    setHasExplicitCurrency(true);
    try {
      window.sessionStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // sessionStorage unavailable
    }
  };

  const renderPrice = (thb: string, usd: string) => {
    if (currency === "THB") return thb;
    if (currency === "USD") return usd;
    if (thb === usd) return thb;
    return `${thb} · ${usd}`;
  };

  return (
    <>
      {/* Currency switcher */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-body-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
            {t.intro}
          </p>
          <Link href="/start" className="btn-primary text-sm lg:hidden">
            {t.requestQuote}
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-4 mb-8">
          <div
            className="inline-flex items-center p-1 rounded-full border"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
            role="group"
            aria-label={t.currencyLabel}
          >
            {(
              [
                { id: "THB", label: t.currencies.THB },
                { id: "USD", label: t.currencies.USD },
                { id: "both", label: t.currencies.both },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={currency === opt.id}
                onClick={() => handleCurrencyChange(opt.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors",
                  currency === opt.id
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
                style={
                  currency === opt.id
                    ? { backgroundColor: "var(--btn-primary-bg)" }
                    : undefined
                }
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

      {/* 3 Core Service Pillars */}
      <div className="space-y-8 mb-20">
        {services.map((service) => (
          <Reveal key={service.slug}>
            <article
              className="rounded-2xl border p-7 md:p-10"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-5 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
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
                    <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                      {service.timeline}
                    </span>
                  </div>

                  <h2
                    className="font-serif text-h2 leading-tight mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-body leading-relaxed mb-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {service.tagline}
                  </p>

                  <div
                    className="rounded-xl border p-5 mb-6"
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  >
                    <p
                      className="text-[11px] uppercase tracking-wider mb-1"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {t.startingRange}
                    </p>
                    <p
                      className="font-serif text-[1.6rem] leading-tight tabular-nums"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {renderPrice(service.rangeThb, service.rangeUsd)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-auto">
                    <Link
                      href={`/start?service=${service.slug}`}
                      className="btn-primary text-sm"
                    >
                      {t.requestQuote}
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn-ghost text-sm"
                    >
                      {t.fullScopeFit}
                    </Link>
                  </div>
                </div>

                <div
                  className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:pl-10"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div>
                    <p className="section-label mb-4">{t.includedDeliverables}</p>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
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
                  </div>

                  <div className="flex flex-col gap-4">
                    <p className="section-label">{t.typicalPackages}</p>
                    {service.packages.map((pkg) => (
                      <div
                        key={pkg.name}
                        className="rounded-xl border p-4"
                        style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                      >
                        <p
                          className="text-body-sm font-semibold mb-1"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {pkg.name}
                        </p>
                        <p
                          className="text-caption font-medium tabular-nums mb-1.5"
                          style={{ color: "var(--accent)" }}
                        >
                          {renderPrice(pkg.priceThb, pkg.priceUsd)}
                        </p>
                        <p
                          className="text-caption leading-relaxed"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {pkg.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Ongoing Care & Quick Chat */}
      <section className="mb-20">
        <Reveal>
          <p className="section-label mb-3">{t.addonsLabel}</p>
          <h2
            className="font-serif text-h2 mb-8"
            style={{ color: "var(--text-primary)" }}
          >
            {t.addonsHeading}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addons.map((addon) => (
            <div
              key={addon.name}
              className="rounded-2xl border p-7 flex flex-col justify-between"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div>
                <h3
                  className="font-serif text-h3 mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {addon.name}
                </h3>
                <p
                  className="text-body-sm leading-relaxed mb-5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {addon.summary}
                </p>
              </div>
              <p
                className="font-serif text-xl tabular-nums"
                style={{ color: "var(--accent)" }}
              >
                {renderPrice(addon.priceThb, addon.priceUsd)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Terms & Responsibilities */}
      <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <p className="section-label mb-3">{t.termsLabel}</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          {t.termsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.termsCards.map((card, idx) => (
            <div
              key={card.title}
              className="rounded-2xl border p-7"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
            >
              <span
                className="font-mono text-caption font-medium block mb-2"
                style={{ color: "var(--accent)" }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3
                className="font-serif text-h3 mb-2.5"
                style={{ color: "var(--text-primary)" }}
              >
                {card.title}
              </h3>
              <p
                className="text-body-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Technical & AI Prototypes Bridge */}
      <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <div
          className="rounded-2xl border p-7 md:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div className="max-w-2xl">
            <span className="badge badge-accent text-[10px] mb-3 inline-flex">
              {lang === "th" ? "รับจำนวนจำกัด · เสนอราคาตามโปรเจกต์" : "Limited Inquiry Slots · Custom Scope"}
            </span>
            <h2
              className="font-serif text-h2 mb-2.5"
              style={{ color: "var(--text-primary)" }}
            >
              {lang === "th"
                ? "โปรเจกต์เว็บแอป และต้นแบบระบบ AI เฉพาะทาง"
                : "Custom Technical & AI Prototypes"}
            </h2>
            <p
              className="text-body-sm md:text-body leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {lang === "th"
                ? "นอกจากเว็บไซต์ธุรกิจแล้ว ผมยังเปิดรับปรึกษาและสร้างต้นแบบเว็บแอปขนาดเล็ก แดชบอร์ด หรือระบบอัตโนมัติที่เชื่อมกับ API / AI เป็นกรณีพิเศษตามคิวว่าง โดยอ้างอิงพื้นฐานวิศวกรรมคอมพิวเตอร์และงาน ML ที่ทำจริง"
                : "Beyond marketing websites, I occasionally take on small custom web apps, internal dashboards, or API/AI workflow prototypes for select founders — drawing directly on my Computer Engineering and ML background."}
            </p>
          </div>
          <Link
            href="/start?service=consulting"
            className="btn-ghost whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            {lang === "th" ? "คุยรายละเอียดโปรเจกต์" : "Discuss a Prototype"}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Honest Capabilities Boundary */}
      <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <p className="section-label mb-3">{t.scopeLabel}</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          {t.scopeHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-2xl border p-7"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="text-body-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              {t.scopeYesTitle}
            </p>
            <ul className="space-y-2.5">
              {t.scopeYes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--success)" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-2xl border p-7"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="text-body-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              {t.scopeNoTitle}
            </p>
            <ul className="space-y-2.5">
              {t.scopeNo.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Minus size={14} className="mt-1 shrink-0" style={{ color: "var(--text-tertiary)" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <p className="section-label mb-3">{t.processLabel}</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          {t.processHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {process.map((p) => (
            <div
              key={p.step}
              className="rounded-xl border p-6"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
            >
              <span className="font-mono text-caption font-medium" style={{ color: "var(--accent)" }}>
                {p.step}
              </span>
              <h3 className="font-serif text-xl mt-2 mb-2" style={{ color: "var(--text-primary)" }}>
                {p.title}
              </h3>
              <p className="text-body-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <p className="section-label mb-3">{t.faqLabel}</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          {t.faqHeading}
        </h2>
        <div className="space-y-3 max-w-3xl">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-xl border overflow-hidden"
                style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span
                    className="text-body font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={cn(
                      "shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    style={{ color: "var(--text-tertiary)" }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-6 pb-5 text-body-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <div
        className="rounded-2xl border p-8 md:p-12 text-center"
        style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
      >
        <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
          {t.closingHeading}
        </h2>
        <p className="text-body mb-7 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
          {t.closingBody}
        </p>
        <Link href="/start" className="btn-primary">
          {t.closingCta}
          <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
