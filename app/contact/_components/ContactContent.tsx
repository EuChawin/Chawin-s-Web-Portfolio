"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Send,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { ORIGOFORM_URL, STUDIO_CONFIG } from "@/lib/studio/data";
import { SAFE_EMAIL_REGEX } from "@/lib/security/validation";

const EMAIL_ADDRESS = STUDIO_CONFIG.email;

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export function ContactContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).contact;

  const socialLinks = [
    {
      icon: Linkedin,
      href: STUDIO_CONFIG.socials.linkedin,
      label: "LinkedIn",
      handle: "in/chawin-phaikeaw",
      ariaLabel: "LinkedIn profile",
      external: true,
    },
    {
      icon: Github,
      href: STUDIO_CONFIG.socials.github,
      label: "GitHub",
      handle: "@EuChawin",
      ariaLabel: "GitHub profile",
      external: true,
    },
    {
      icon: Instagram,
      href: STUDIO_CONFIG.socials.instagram,
      label: "Instagram",
      handle: "@eu.chxw_",
      ariaLabel: "Instagram profile",
      external: true,
    },
    {
      icon: Mail,
      href: `mailto:${EMAIL_ADDRESS}`,
      label: t.directEmail,
      handle: EMAIL_ADDRESS,
      ariaLabel: `Email ${EMAIL_ADDRESS}`,
      external: false,
    },
  ];

  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const lastSubmittedRef = useRef<number>(0);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (formState === "success") {
      successHeadingRef.current?.focus();
    }
  }, [formState]);

  const focusFirstError = (nextErrors: FieldErrors) => {
    const order: Array<{ key: keyof FieldErrors; id: string }> = [
      { key: "name", id: "contact-name" },
      { key: "email", id: "contact-email" },
      { key: "subject", id: "contact-subject" },
      { key: "message", id: "contact-message" },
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
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — ignore silently
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Silent honeypot drop for bots
    if (String(formData.get("_gotcha") || "").trim().length > 0) {
      setFormState("success");
      return;
    }

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = t.errors.name;
    if (!email || !SAFE_EMAIL_REGEX.test(email)) {
      nextErrors.email = t.errors.email;
    }
    if (!subject) nextErrors.subject = t.errors.subject;
    if (message.length < 5) nextErrors.message = t.errors.message;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});

    const now = Date.now();
    if (now - lastSubmittedRef.current < 15_000) {
      return;
    }

    setFormState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: subject ? `[${subject}]\n\n${message}` : message,
          _gotcha: String(formData.get("_gotcha") || "").trim(),
        }),
      });
      if (response.ok) {
        lastSubmittedRef.current = Date.now();
        setFormState("success");
        form.reset();
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg border text-body outline-none transition-colors duration-150 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-tertiary)]";

  return (
    <div className="section-padding">
      <div className="container-main">
        <p className="section-label mb-3">{t.label}</p>
        <h1
          className="font-serif text-display leading-none mb-6"
          style={{ color: "var(--text-primary)" }}
        >
          {t.title}
        </h1>
        <p
          className="text-body-lg mb-10 max-w-xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.subtitle}
        </p>

        {/* Studio Inquiry CTA Banner */}
        <div
          className="rounded-2xl border p-5 md:p-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <p className="section-label mb-1">{t.bannerLabel}</p>
            <p className="text-body-sm md:text-body" style={{ color: "var(--text-primary)" }}>
              {t.bannerBody}
            </p>
          </div>
          <a
            href={`${ORIGOFORM_URL}/start`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm shrink-0 justify-center"
          >
            {t.bannerCta}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Info & Social Cards */}
          <div className="md:col-span-5">
            <h2
              className="font-serif text-h3 mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {t.leftTitle}
            </h2>
            <p
              className="text-body mb-7 leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.leftBody}
            </p>

            <div className="flex flex-col gap-3">
              {socialLinks.map(({ icon: Icon, href, label, handle, ariaLabel, external }) => (
                <div
                  key={label}
                  className="group flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 p-4 rounded-xl border transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]/50"
                  style={{
                    background: "var(--bg-surface)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 flex-1 min-w-[190px]"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors group-hover:text-[var(--accent)] group-hover:bg-[var(--accent-muted)]"
                      style={{
                        background: "var(--bg-surface-2)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-body-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {label}
                      </p>
                      <p
                        className={external ? "text-caption truncate" : "text-caption break-all"}
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {handle}
                      </p>
                    </div>
                  </a>

                  {!external ? (
                    <>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md border text-xs font-medium shrink-0 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        style={{
                          borderColor: "var(--border)",
                          background: "var(--bg)",
                          color: copied ? "var(--accent)" : "var(--text-secondary)",
                        }}
                      >
                        {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                        <span>{copied ? t.copied : t.copy}</span>
                      </button>
                      <span className="sr-only" aria-live="polite">
                        {copied ? (lang === "th" ? "คัดลอกอีเมลแล้ว" : "Email address copied") : ""}
                      </span>
                    </>
                  ) : (
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 opacity-60 group-hover:opacity-100 group-hover:text-[var(--accent)] transition-all"
                      style={{ color: "var(--text-tertiary)" }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="md:col-span-7">
            <div
              className="rounded-2xl border p-6 md:p-8"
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
                    style={{
                      background: "var(--accent-muted)",
                      color: "var(--accent)",
                    }}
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
                    className="text-body-lg mb-8 max-w-xs mx-auto"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormState("idle")}
                    className="btn-ghost"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <input
                    type="text"
                    name="_gotcha"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-caption uppercase tracking-wider font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {t.nameLabel} <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        maxLength={100}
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
                        <p id="contact-name-error" role="alert" className="text-xs text-red-700 dark:text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-caption uppercase tracking-wider font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {t.emailLabel} <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        maxLength={150}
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
                        <p id="contact-email-error" role="alert" className="text-xs text-red-700 dark:text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="text-caption uppercase tracking-wider font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t.subjectLabel} <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      maxLength={200}
                      placeholder={t.subjectPlaceholder}
                      onChange={() => errors.subject && setErrors((e) => ({ ...e, subject: undefined }))}
                      className={inputClass}
                      style={{
                        background: "var(--bg)",
                        borderColor: errors.subject ? "#B91C1C" : "var(--border)",
                        color: "var(--text-primary)",
                      }}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="text-xs text-red-700 dark:text-red-400">{errors.subject}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 mb-1">
                    <label
                      htmlFor="contact-message"
                      className="text-caption uppercase tracking-wider font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t.messageLabel} <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      maxLength={3000}
                      rows={6}
                      placeholder={t.messagePlaceholder}
                      onChange={() => errors.message && setErrors((e) => ({ ...e, message: undefined }))}
                      className={`${inputClass} resize-none`}
                      style={{
                        background: "var(--bg)",
                        borderColor: errors.message ? "#B91C1C" : "var(--border)",
                        color: "var(--text-primary)",
                      }}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-xs text-red-700 dark:text-red-400">{errors.message}</p>
                    )}
                  </div>

                  {formState === "error" && (
                    <p role="alert" className="text-body-sm text-red-700 dark:text-red-400">
                      {t.errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {formState === "submitting" ? (
                      <span>{t.sendingBtn}</span>
                    ) : (
                      <>
                        {t.sendBtn} <ArrowRight size={15} />
                      </>
                    )}
                  </button>

                  <p
                    className="text-caption text-center mt-2"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {t.formNote}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
