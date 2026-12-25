"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import {
  INQUIRY_BUDGETS,
  INQUIRY_SOURCES,
  INQUIRY_TIMELINES,
  STUDIO_CONFIG,
} from "@/lib/studio/data";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  { id: "landing-pages", label: "Portfolio / Landing Page" },
  { id: "business-websites", label: "Small Business Website" },
  { id: "website-refresh", label: "Website Refresh / Fixes" },
  { id: "care-retainer", label: "Monthly Care" },
  { id: "other", label: "Something Else" },
] as const;

type FieldErrors = Partial<
  Record<"name" | "email" | "project_summary" | "service_type", string>
>;

export function StartProjectForm({ initialService }: { initialService?: string }) {
  const mappedInitial =
    initialService === "web-development" ? "business-websites" : initialService;
  const validInitial = SERVICE_OPTIONS.some((s) => s.id === mappedInitial)
    ? mappedInitial!
    : "landing-pages";

  const [serviceType, setServiceType] = useState<string>(validInitial);
  const [market, setMarket] = useState<"THB" | "USD">("THB");
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("1 month");
  const [sourceChannel, setSourceChannel] = useState<string>("");
  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const lastSubmittedRef = useRef<number>(0);

  const budgetOptions = INQUIRY_BUDGETS[market];

  const handleMarketChange = (next: "THB" | "USD") => {
    setMarket(next);
    setBudgetRange("");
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
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (projectSummary.length < 10) {
      nextErrors.project_summary = "Please share a brief description (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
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
      } else {
        setServerError(
          typeof json.error === "string"
            ? json.error
            : "Something went wrong. Please email directly."
        );
        if (json.fieldErrors && typeof json.fieldErrors === "object") {
          setErrors(json.fieldErrors);
        }
        setFormState("error");
      }
    } catch {
      setServerError("Network error. Please try again or email directly.");
      setFormState("error");
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg border text-body outline-none transition-colors duration-150 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-tertiary)]";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Main Form */}
      <div className="lg:col-span-8">
        <div
          className="rounded-2xl border p-6 md:p-9"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {formState === "success" ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: "var(--accent-muted)", color: "var(--accent)" }}
              >
                <Send size={24} />
              </div>
              <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
                Inquiry received.
              </h2>
              <p
                className="text-body-lg mb-8 max-w-md mx-auto leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Thanks for sharing your project. I review every brief personally and will reply within{" "}
                {STUDIO_CONFIG.responseTime} with honest feedback and next steps.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFormState("idle")}
                  className="btn-ghost"
                >
                  Submit another inquiry
                </button>
                <Link href="/projects" className="btn-primary">
                  Browse Selected Work
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Service Selector */}
              <div>
                <p
                  className="text-caption uppercase tracking-wider font-medium mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  What do you need help with? <span style={{ color: "var(--accent)" }}>*</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={serviceType === opt.id}
                      onClick={() => setServiceType(opt.id)}
                      className={cn(
                        "px-3.5 py-2 rounded-lg text-body-sm font-medium border transition-colors",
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
              </div>

              {/* Market & Budget */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <p
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Approximate budget range
                  </p>
                  <div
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
                          "px-3 py-1 rounded-full text-xs font-medium transition-colors",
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
                        {m === "THB" ? "Thailand (THB)" : "Intl. (USD)"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {budgetOptions.map((range) => (
                    <button
                      key={range}
                      type="button"
                      aria-pressed={budgetRange === range}
                      onClick={() => setBudgetRange(budgetRange === range ? "" : range)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-caption font-medium border transition-colors",
                        budgetRange === range
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50"
                      )}
                      style={budgetRange === range ? undefined : { background: "var(--bg)" }}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <p
                  className="text-caption uppercase tracking-wider font-medium mb-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Target timeline
                </p>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TIMELINES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={timeline === t}
                      onClick={() => setTimeline(t)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-caption font-medium border transition-colors",
                        timeline === t
                          ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                          : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50"
                      )}
                      style={timeline === t ? undefined : { background: "var(--bg)" }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-name"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Your Name <span style={{ color: "var(--accent)" }}>*</span>
                  </label>
                  <input
                    id="start-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Alex Tan"
                    onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: errors.name ? "#EF4444" : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-email"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email <span style={{ color: "var(--accent)" }}>*</span>
                  </label>
                  <input
                    id="start-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    placeholder="you@company.com"
                    onChange={() => errors.email && setErrors((e) => ({ ...e, email: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: errors.email ? "#EF4444" : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>
              </div>

              {/* Company & LINE / Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-company"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Company / Project (Optional)
                  </label>
                  <input
                    id="start-company"
                    name="company"
                    type="text"
                    maxLength={160}
                    placeholder="Independent / Startup / Business"
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-contact-handle"
                    className="text-caption uppercase tracking-wider font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    LINE ID / Phone (Optional)
                  </label>
                  <input
                    id="start-contact-handle"
                    name="contact_handle"
                    type="text"
                    maxLength={80}
                    placeholder="@yourline or phone number"
                    className={inputClass}
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              {/* Source */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="start-source"
                  className="text-caption uppercase tracking-wider font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  How did you find us? (Optional)
                </label>
                <select
                  id="start-source"
                  value={sourceChannel}
                  onChange={(e) => setSourceChannel(e.target.value)}
                  className={inputClass}
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="">Select one...</option>
                  {INQUIRY_SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Summary */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="start-summary"
                  className="text-caption uppercase tracking-wider font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Tell me about the project <span style={{ color: "var(--accent)" }}>*</span>
                </label>
                <textarea
                  id="start-summary"
                  name="project_summary"
                  required
                  maxLength={4000}
                  rows={5}
                  placeholder="What are you trying to build or fix? Any existing website links, key features, or deadlines?"
                  onChange={() =>
                    errors.project_summary &&
                    setErrors((e) => ({ ...e, project_summary: undefined }))
                  }
                  className={`${inputClass} resize-y`}
                  style={{
                    background: "var(--bg)",
                    borderColor: errors.project_summary ? "#EF4444" : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.project_summary && (
                  <p className="text-xs text-red-500">{errors.project_summary}</p>
                )}
              </div>

              {formState === "error" && serverError && (
                <p className="text-body-sm text-red-500">{serverError}</p>
              )}

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="btn-primary w-full justify-center disabled:opacity-60"
              >
                {formState === "submitting" ? (
                  <span>Submitting inquiry...</span>
                ) : (
                  <>
                    Submit Project Brief <ArrowRight size={15} />
                  </>
                )}
              </button>

              <p
                className="text-caption text-center"
                style={{ color: "var(--text-tertiary)" }}
              >
                Stored securely in Studio Chawin&apos;s inquiry inbox. No spam, no newsletter signups.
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
          <p className="section-label mb-4">What Happens Next</p>
          <ol className="space-y-4">
            {[
              {
                n: "01",
                t: "Personal review",
                d: `I read every brief myself and reply within ${STUDIO_CONFIG.responseTime}.`,
              },
              {
                n: "02",
                t: "15-min project chat",
                d: "Quick free chat over email, LINE, or a short call to align on pages and confirm fit.",
              },
              {
                n: "03",
                t: "Written fixed-scope quote",
                d: "Clear deliverables, timeline, milestone billing, and zero surprise fees.",
              },
            ].map((s) => (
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
          <p className="section-label">Prefer Direct Contact?</p>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-body-sm font-medium hover:text-[var(--accent)] transition-colors break-all"
              style={{ color: "var(--text-primary)" }}
            >
              <Mail size={15} className="shrink-0" style={{ color: "var(--accent)" }} />
              <span>{STUDIO_CONFIG.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium self-start"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg)",
                color: copied ? "var(--accent)" : "var(--text-secondary)",
              }}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
            {[
              { label: "LinkedIn", href: STUDIO_CONFIG.socials.linkedin, Icon: Linkedin },
              { label: "GitHub", href: STUDIO_CONFIG.socials.github, Icon: Github },
              { label: "Instagram", href: STUDIO_CONFIG.socials.instagram, Icon: Instagram },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-caption font-medium hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--text-secondary)" }}
              >
                <Icon size={13} />
                {label}
                <ArrowUpRight size={11} className="opacity-60" />
              </a>
            ))}
          </div>

          {STUDIO_CONFIG.fastworkUrl ? (
            <a
              href={STUDIO_CONFIG.fastworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full justify-center text-xs mt-2"
            >
              Book via Fastwork Thailand <ArrowUpRight size={13} />
            </a>
          ) : (
            <p className="text-caption pt-2 border-t" style={{ color: "var(--text-tertiary)", borderColor: "var(--border)" }}>
              Thai clients: escrow booking via Fastwork Thailand is opening soon—mention it in your brief if preferred.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
