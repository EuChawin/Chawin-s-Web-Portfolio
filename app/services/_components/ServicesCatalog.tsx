"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  STUDIO_SERVICES,
  STUDIO_ADDONS,
  STUDIO_PROCESS,
  STUDIO_FAQS,
} from "@/lib/studio/data";
import { cn } from "@/lib/utils";

type CurrencyView = "both" | "THB" | "USD";
const CURRENCY_STORAGE_KEY = "studio_chawin_currency";

export function ServicesCatalog() {
  const [currency, setCurrency] = useState<CurrencyView>("both");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === "both" || saved === "THB" || saved === "USD") {
        setCurrency(saved);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  const handleCurrencyChange = (next: CurrencyView) => {
    setCurrency(next);
    try {
      window.sessionStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // sessionStorage unavailable
    }
  };

  const renderPrice = (thb: string, usd: string) => {
    if (currency === "THB") return thb;
    if (currency === "USD") return usd;
    return `${thb} · ${usd}`;
  };

  return (
    <>
      {/* Currency switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-12 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-body-sm" style={{ color: "var(--text-secondary)" }}>
          Transparent starting ranges — final quotes follow a short written scope.
        </p>
        <div
          className="inline-flex items-center p-1 rounded-full border"
          style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          role="group"
          aria-label="Currency display"
        >
          {(
            [
              { id: "both", label: "THB & USD" },
              { id: "THB", label: "THB (Thailand)" },
              { id: "USD", label: "USD (Intl.)" },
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
        {STUDIO_SERVICES.map((service) => (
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
                      {service.availability}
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
                      Estimated starting range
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
                      Request a Quote
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn-ghost text-sm"
                    >
                      Full Scope & Fit
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:pl-10" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <p className="section-label mb-4">Included Deliverables</p>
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
                    <p className="section-label">Typical Packages</p>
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

      {/* Ongoing Care & Scoping */}
      <section className="mb-20">
        <Reveal>
          <p className="section-label mb-3">Support & Advisory</p>
          <h2
            className="font-serif text-h2 mb-8"
            style={{ color: "var(--text-primary)" }}
          >
            Ongoing Care & Quick Chat.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STUDIO_ADDONS.map((addon) => (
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

      {/* Honest Capabilities Boundary */}
      <section className="mb-20 pt-14 border-t" style={{ borderColor: "var(--border)" }}>
        <p className="section-label mb-3">Honest Scope</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          What I handle directly vs. what needs specialists.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-2xl border p-7"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="text-body-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              What I build
            </p>
            <ul className="space-y-2.5">
              {[
                "Clean responsive landing pages, personal portfolios, and small business websites",
                "Modern Next.js & Tailwind CSS builds",
                "Contact & inquiry forms routed to email or spreadsheets",
                "Visual refreshes, mobile fixes & basic SEO setup",
                "Deployment & full GitHub / domain handover",
              ].map((item) => (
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
              Outside current scope
            </p>
            <ul className="space-y-2.5">
              {[
                "Complex custom SaaS apps, heavy backend engineering, or payment / checkout systems",
                "Native iOS / Android apps",
                "Custom enterprise AI/ML pipelines or large database platforms",
                "Full brand-identity books, custom illustrations, or paid ads",
                "Urgent 24-hour rush rebuilds",
              ].map((item) => (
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
        <p className="section-label mb-3">Process</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          From first message to launch.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_PROCESS.map((p) => (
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
        <p className="section-label mb-3">FAQ</p>
        <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
          Common questions before starting.
        </h2>
        <div className="space-y-3 max-w-3xl">
          {STUDIO_FAQS.map((faq, idx) => {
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
          Ready to scope a project?
        </h2>
        <p className="text-body mb-7 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
          Tell me what you need and your rough budget—even if you&apos;re still exploring. You&apos;ll get an honest reply within 24–48 hours.
        </p>
        <Link href="/start" className="btn-primary">
          Start a Project
          <ArrowRight size={15} />
        </Link>
      </div>
    </>
  );
}
