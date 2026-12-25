"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/studio/data";
import { getDemoBySlug } from "@/lib/studio/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { SAFE_EMAIL_REGEX } from "@/lib/security/validation";
import {
  getLocalizedBudgets,
  getLocalizedSources,
  getLocalizedTimelines,
} from "@/lib/i18n/studio-localized";
import { cn } from "@/lib/utils";

const DEMO_BUSINESS_TYPE_MAP: Record<string, string> = {
  "morrow-cafe": "Café / Restaurant",
  "maison-aura": "Salon / Spa / Clinic",
  "forma-studio": "Studio / Consulting",
  kestrel: "Startup / SaaS Product",
};

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app").replace(/\/+$/, "");

type FieldErrors = Partial<
  Record<"name" | "email" | "project_summary" | "service_type", string>
>;

export function StartProjectForm({
  initialService,
  initialDemo,
}: {
  initialService?: string;
  initialDemo?: string;
}) {
  const { lang } = useLanguage();
  const allT = getTranslations(lang);
  const t = allT.start;
  const pricingMarketNote = allT.services.pricingMarketNote;
  const serviceOptions = t.serviceOptions;
  const matchedDemo = getDemoBySlug(initialDemo);

  const mappedInitial =
    initialService === "web-development" ? "business-websites" : initialService;
  const validInitial = serviceOptions.some((s) => s.id === mappedInitial)
    ? mappedInitial!
    : "landing-pages";

  const [serviceType, setServiceType] = useState<string>(validInitial);
  const [market, setMarket] = useState<"THB" | "USD">(lang === "th" ? "THB" : "USD");
  const marketTouchedRef = useRef(false);
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("1 month");
  const [businessType, setBusinessType] = useState<string>(
    matchedDemo ? DEMO_BUSINESS_TYPE_MAP[matchedDemo.slug] || "" : ""
  );
  const [preferredLanguage, setPreferredLanguage] = useState<string>(
    lang === "th" ? "thai" : "english"
  );
  const langTouchedRef = useRef(false);
  const [referenceUrl, setReferenceUrl] = useState<string>(
    matchedDemo ? `${SITE_URL}${matchedDemo.route}` : ""
  );
  const [sourceChannel, setSourceChannel] = useState<string>("");
  const [showOptionalDetails, setShowOptionalDetails] = useState<boolean>(
    Boolean(matchedDemo)
  );
  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const lastSubmittedRef = useRef<number>(0);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!marketTouchedRef.current) {
      setMarket(lang === "th" ? "THB" : "USD");
    }
    if (!langTouchedRef.current) {
      setPreferredLanguage(lang === "th" ? "thai" : "english");
    }
  }, [lang]);

  useEffect(() => {
    if (formState === "success") {
      successHeadingRef.current?.focus();
    }
  }, [formState]);

  const budgetOptions = getLocalizedBudgets(market, lang);
  const timelineOptions = getLocalizedTimelines(lang);
  const sourceOptions = getLocalizedSources(lang);

  const handleMarketChange = (next: "THB" | "USD") => {
    marketTouchedRef.current = true;
    setMarket(next);
    setBudgetRange("");
  };

  const focusFirstError = (nextErrors: FieldErrors) => {
    const order: Array<{ key: keyof FieldErrors; id: string }> = [
      { key: "name", id: "start-name" },
      { key: "email", id: "start-email" },
      { key: "project_summary", id: "start-summary" },
    ];
    for (const item of order) {
      if (nextErrors[item.key]) {
        const el = document.getElementById(item.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.focus({ preventScroll: true });
        }
        break;
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const contactHandle = String(fd.get("contact_handle") || "").trim();
    const projectSummary = String(fd.get("project_summary") || "").trim();
    const gotcha = String(fd.get("_gotcha") || "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = t.errors.name;
    if (!email || !SAFE_EMAIL_REGEX.test(email)) {
      nextErrors.email = t.errors.email;
    }
    if (projectSummary.length < 10) {
      nextErrors.project_summary = t.errors.summary;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setServerError(null);
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setServerError(null);

    const now = Date.now();
    if (now - lastSubmittedRef.current < 10_000) return;

    setFormState("submitting");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          contact_handle: contactHandle,
          service_type: serviceType,
          market,
          budget_range: budgetRange,
          timeline,
          business_type: businessType,
          preferred_language: preferredLanguage,
          reference_url: referenceUrl.trim(),
          project_summary: projectSummary,
          source_channel: sourceChannel,
          _gotcha: gotcha,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        lastSubmittedRef.current = Date.now();
        setFormState("success");
        form.reset();
        setBudgetRange("");
        setBusinessType("");
        setPreferredLanguage(lang === "th" ? "thai" : "english");
        setTimeline("1 month");
        setReferenceUrl("");
        setSourceChannel("");
      } else {
        setServerError(
          lang === "th"
            ? t.errors.generic
            : typeof json.error === "string"
            ? json.error
            : t.errors.generic
        );
        if (json.fieldErrors && typeof json.fieldErrors === "object") {
          setErrors(json.fieldErrors);
          focusFirstError(json.fieldErrors);
        }
        setFormState("error");
      }
    } catch {
      setServerError(t.errors.network);
      setFormState("error");
    }
  };

  const hasValidationErrors = Object.values(errors).some(Boolean);
  const inputClass =
    "w-full px-4 py-2.5 min-h-[44px] rounded-lg border text-body outline-none transition-colors duration-150 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-tertiary)]";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Main Form */}
      <div className="lg:col-span-8">
        <div
          className="rounded-2xl border p-4 sm:p-6 md:p-9"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {formState === "success" ? (
            <div role="status" className="py-12 text-center flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: "var(--accent-muted)", color: "var(--accent)" }}
              >
                <Send size={24} aria-hidden="true" />
              </div>
              <h2
                ref={successHeadingRef}
                tabIndex={-1}
                className="font-serif text-h2 mb-3 focus:outline-none"
                style={{ color: "var(--text-primary)" }}
              >
                {t.successTitle}
              </h2>
              <p
                className="text-body-lg mb-8 max-w-md mx-auto leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.successBody}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFormState("idle")}
                  className="btn-ghost"
                >
                  {t.submitAnother}
                </button>
                <Link href="/demos" className="btn-primary">
                  {t.browseWork}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {matchedDemo && (
                <div
                  className="rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-body-sm"
                  style={{
                    background: "var(--accent-muted)",
                    borderColor: "var(--accent)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span>
                    {t.demoContextPrefix}{" "}
                    <strong style={{ color: "var(--accent)" }}>{matchedDemo.name}</strong>
                  </span>
                  <Link
                    href={matchedDemo.route}
                    className="text-xs font-medium underline underline-offset-4"
                    style={{ color: "var(--accent)" }}
                  >
                    {t.demoContextLink}
                  </Link>
                </div>
              )}

              {/* Service Selector */}
              <fieldset>
                <legend
                  className="text-caption uppercase tracking-wider font-medium mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.serviceLabel}{" "}
                  <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                    *
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={serviceType === opt.id}
                      onClick={() => setServiceType(opt.id)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-lg text-body-sm font-medium border transition-colors",
                        serviceType === opt.id
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]"
                      )}
                      style={serviceType === opt.id ? undefined : { background: "var(--bg)" }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Website Language */}
              <fieldset>
                <legend
                  className="text-caption uppercase tracking-wider font-medium mb-2.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.preferredLangLabel}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {t.preferredLangOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={preferredLanguage === opt.value}
                      onClick={() => {
                        langTouchedRef.current = true;
                        setPreferredLanguage(opt.value);
                      }}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-lg text-caption font-medium border transition-colors",
                        preferredLanguage === opt.value
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50"
                      )}
                      style={
                        preferredLanguage === opt.value
                          ? undefined
                          : { background: "var(--bg)" }
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {preferredLanguage === "bilingual" && (
                  <p className="text-caption mt-2" style={{ color: "var(--text-tertiary)" }}>
                    {lang === "th"
                      ? "ระบบสลับสองภาษาไทย–อังกฤษ เป็นบริการเสริม +฿3,500 / +$150 ครับ"
                      : "Bilingual TH + EN switching is available as a +฿3,500 / +$150 add-on."}
                  </p>
                )}
              </fieldset>

              {/* Market & Budget */}
              <fieldset>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <legend
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t.budgetLabel}
                  </legend>
                  <div
                    role="group"
                    aria-label={allT.services.currencyLabel}
                    className="inline-flex p-0.5 rounded-full border"
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                  >
                    {(["THB", "USD"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={market === m}
                        onClick={() => handleMarketChange(m)}
                        className={cn(
                          "px-3.5 min-h-[40px] rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                          market === m
                            ? "text-white"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        )}
                        style={
                          market === m
                            ? { backgroundColor: "var(--btn-primary-bg)" }
                            : undefined
                        }
                      >
                        {m === "THB" ? t.marketThb : t.marketUsd}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-caption mb-3" style={{ color: "var(--text-tertiary)" }}>
                  {pricingMarketNote}
                </p>
                <div className="flex flex-wrap gap-2">
                  {budgetOptions.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={budgetRange === value}
                      onClick={() => setBudgetRange(budgetRange === value ? "" : value)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-full text-caption font-medium border transition-colors",
                        budgetRange === value
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50"
                      )}
                      style={budgetRange === value ? undefined : { background: "var(--bg)" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Timeline */}
              <fieldset>
                <legend
                  className="text-caption uppercase tracking-wider font-medium mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.timelineLabel}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {timelineOptions.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={timeline === value}
                      onClick={() => setTimeline(value)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-full text-caption font-medium border transition-colors",
                        timeline === value
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50"
                      )}
                      style={timeline === value ? undefined : { background: "var(--bg)" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-name"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t.nameLabel}{" "}
                    <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                      *
                    </span>
                  </label>
                  <input
                    id="start-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "start-name-error" : undefined}
                    maxLength={120}
                    placeholder={t.namePlaceholder}
                    onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: errors.name ? "#B91C1C" : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.name && (
                    <p
                      id="start-name-error"
                      role="alert"
                      className="text-xs text-red-700 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-email"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t.emailLabel}{" "}
                    <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                      *
                    </span>
                  </label>
                  <input
                    id="start-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "start-email-error" : undefined}
                    maxLength={160}
                    placeholder={t.emailPlaceholder}
                    onChange={() => errors.email && setErrors((e) => ({ ...e, email: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: errors.email ? "#B91C1C" : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.email && (
                    <p
                      id="start-email-error"
                      role="alert"
                      className="text-xs text-red-700 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Summary */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="start-summary"
                  className="text-caption uppercase tracking-wider font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.summaryLabel}{" "}
                  <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                    *
                  </span>
                </label>
                <textarea
                  id="start-summary"
                  name="project_summary"
                  required
                  aria-invalid={Boolean(errors.project_summary)}
                  aria-describedby={
                    errors.project_summary ? "start-summary-error" : undefined
                  }
                  maxLength={4000}
                  rows={5}
                  placeholder={t.summaryPlaceholder}
                  onChange={() =>
                    errors.project_summary &&
                    setErrors((e) => ({ ...e, project_summary: undefined }))
                  }
                  className={`${inputClass} resize-y`}
                  style={{
                    background: "var(--bg)",
                    borderColor: errors.project_summary ? "#B91C1C" : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.project_summary && (
                  <p
                    id="start-summary-error"
                    role="alert"
                    className="text-xs text-red-700 dark:text-red-400"
                  >
                    {errors.project_summary}
                  </p>
                )}
              </div>

              {/* Optional secondary project details (collapsed by default unless demo pre-filled) */}
              <div
                className="rounded-xl border overflow-hidden"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}
              >
                <button
                  type="button"
                  aria-expanded={showOptionalDetails}
                  aria-controls="start-optional-details"
                  onClick={() => setShowOptionalDetails((prev) => !prev)}
                  className="w-full px-4 py-3 min-h-[44px] flex items-center justify-between gap-3 text-left text-body-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span>
                    {lang === "th"
                      ? "เพิ่มรายละเอียดเพิ่มเติม (ประเภทธุรกิจ, LINE, ลิงก์เว็บอ้างอิง)"
                      : "Add optional project details (business type, LINE, reference link)"}
                  </span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 transition-transform duration-200",
                      showOptionalDetails && "rotate-180"
                    )}
                  />
                </button>

                {showOptionalDetails && (
                  <div
                    id="start-optional-details"
                    className="px-4 pb-5 pt-2 space-y-5 border-t"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-business-type"
                          className="text-caption uppercase tracking-wider font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {t.businessTypeLabel}
                        </label>
                        <select
                          id="start-business-type"
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className={inputClass}
                          style={{
                            background: "var(--bg-surface)",
                            borderColor: "var(--border)",
                            color: "var(--text-primary)",
                          }}
                        >
                          <option value="">{t.businessTypePlaceholder}</option>
                          {t.businessTypeOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-company"
                          className="text-caption uppercase tracking-wider font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {t.companyLabel}
                        </label>
                        <input
                          id="start-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          maxLength={160}
                          placeholder={t.companyPlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--bg-surface)",
                            borderColor: "var(--border)",
                            color: "var(--text-primary)",
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-contact-handle"
                          className="text-caption uppercase tracking-wider font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {t.contactHandleLabel}
                        </label>
                        <input
                          id="start-contact-handle"
                          name="contact_handle"
                          type="text"
                          maxLength={80}
                          placeholder={t.contactHandlePlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--bg-surface)",
                            borderColor: "var(--border)",
                            color: "var(--text-primary)",
                          }}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-reference-url"
                          className="text-caption uppercase tracking-wider font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {t.referenceUrlLabel}
                        </label>
                        <input
                          id="start-reference-url"
                          name="reference_url"
                          type="text"
                          maxLength={400}
                          value={referenceUrl}
                          onChange={(e) => setReferenceUrl(e.target.value)}
                          placeholder={t.referenceUrlPlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--bg-surface)",
                            borderColor: "var(--border)",
                            color: "var(--text-primary)",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="start-source"
                        className="text-caption uppercase tracking-wider font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {t.sourceLabel}
                      </label>
                      <select
                        id="start-source"
                        value={sourceChannel}
                        onChange={(e) => setSourceChannel(e.target.value)}
                        className={inputClass}
                        style={{
                          background: "var(--bg-surface)",
                          borderColor: "var(--border)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <option value="">{t.sourcePlaceholder}</option>
                        {sourceOptions.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {hasValidationErrors && (
                <p role="alert" className="text-body-sm text-red-700 dark:text-red-400">
                  {lang === "th"
                    ? "กรุณาตรวจสอบช่องที่เน้นสีแดงด้านบนก่อนส่งข้อมูลครับ"
                    : "Please check the highlighted required fields above."}
                </p>
              )}

              {formState === "error" && serverError && (
                <p role="alert" className="text-body-sm text-red-700 dark:text-red-400">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="btn-primary w-full justify-center min-h-[48px] disabled:opacity-60"
              >
                {formState === "submitting" ? (
                  <span>{t.submittingBtn}</span>
                ) : (
                  <>
                    {t.submitBtn} <ArrowRight size={15} aria-hidden="true" />
                  </>
                )}
              </button>

              <p
                className="text-caption text-center"
                style={{ color: "var(--text-tertiary)" }}
              >
                {t.privacyNote}
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
        <div
          className="rounded-2xl border p-6 md:p-7"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="section-label mb-4">{t.nextLabel}</p>
          <ol className="space-y-4">
            {t.nextSteps.map((s) => (
              <li key={s.n} className="flex gap-3">
                <span
                  className="font-mono text-caption font-medium pt-0.5 shrink-0"
                  style={{ color: "var(--accent)" }}
                >
                  {s.n}
                </span>
                <div>
                  <p
                    className="text-body-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {s.t}
                  </p>
                  <p className="text-caption leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="rounded-2xl border p-6 md:p-7 space-y-4"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="section-label">{t.directLabel}</p>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-body-sm font-medium hover:text-[var(--accent)] transition-colors break-all"
              style={{ color: "var(--text-primary)" }}
            >
              <Mail size={15} aria-hidden="true" className="shrink-0" style={{ color: "var(--accent)" }} />
              <span>{STUDIO_CONFIG.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] rounded-md border text-xs font-medium self-start"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg)",
                color: copied ? "var(--accent)" : "var(--text-secondary)",
              }}
            >
              {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              <span>{copied ? t.copied : t.copyEmail}</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? (lang === "th" ? "คัดลอกอีเมลแล้ว" : "Email address copied") : ""}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
            {[
              { label: "LinkedIn", href: STUDIO_CONFIG.socials.linkedin, Icon: Linkedin },
              { label: "GitHub", href: STUDIO_CONFIG.socials.github, Icon: Github },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] text-caption font-medium hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <Icon size={13} aria-hidden="true" />
                {label}
                <ArrowUpRight size={11} aria-hidden="true" className="opacity-60" />
              </a>
            ))}
          </div>

          {STUDIO_CONFIG.lineUrl && (
            <a
              href={STUDIO_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center text-xs mt-2"
            >
              {lang === "th" ? "แชตทาง LINE" : "Message on LINE"} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {STUDIO_CONFIG.fastworkUrl && (
            <a
              href={STUDIO_CONFIG.fastworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full justify-center text-xs mt-2"
            >
              {t.fastworkBtn} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
