"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { DemoPreviewBar } from "@/components/demos/DemoPreviewBar";

type PreviewTab = "pipeline" | "health" | "alerts";

const PREVIEW_TABS: Array<{
  id: PreviewTab;
  label: string;
  title: string;
  summary: string;
  icon: typeof Layers;
}> = [
  {
    id: "pipeline",
    label: "Live Pipeline",
    title: "See every trial account converting in real time.",
    summary:
      "Replace scattered spreadsheets with one calm queue sorted by product activation and renewal window.",
    icon: Layers,
  },
  {
    id: "health",
    label: "Account Health",
    title: "Spot silent churn weeks before renewal.",
    summary:
      "Automated usage checks flag dropping weekly logins and uninvited team seats before customers go dark.",
    icon: Activity,
  },
  {
    id: "alerts",
    label: "Smart Alerts",
    title: "Send the right brief to Slack at the exact moment.",
    summary:
      "Only actionable triggers — high-intent upgrades, blocked onboarding steps, and overdue follow-ups.",
    icon: Bell,
  },
];

const PRICING_TIERS = [
  {
    name: "Starter",
    monthly: 49,
    annual: 39,
    desc: "For lean founder-led teams replacing spreadsheets.",
    features: [
      "Up to 250 tracked accounts",
      "Email & Slack activation alerts",
      "Basic health score rules",
      "CSV & webhook sync",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    monthly: 149,
    annual: 119,
    desc: "For seed-stage SaaS teams scaling onboarding and renewals.",
    features: [
      "Up to 2,500 tracked accounts",
      "Custom cohort playbooks",
      "HubSpot & Stripe sync",
      "Role-based workspace views",
      "Priority email support",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    monthly: 349,
    annual: 279,
    desc: "For multi-product teams needing custom telemetry pipelines.",
    features: [
      "Unlimited tracked accounts",
      "Warehouse SQL connectors",
      "SAML SSO & audit logs",
      "Dedicated onboarding review",
    ],
    highlighted: false,
  },
];

const FAQS = [
  {
    q: "How long does setup take?",
    a: "Most teams connect Stripe and product events in under 15 minutes using our webhook helper or Segment destination.",
  },
  {
    q: "Does Kestrel replace our CRM?",
    a: "No — Kestrel sits beside HubSpot or Pipedrive and surfaces only the product signals that actually change a renewal or upgrade conversation.",
  },
  {
    q: "Can we switch between monthly and annual billing?",
    a: "Yes. You can switch plans or cancel anytime with zero lock-in fees.",
  },
];

export function KestrelDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PreviewTab>("pipeline");
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("1–10");
  const [submitted, setSubmitted] = useState(false);

  const currentTab = PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#F8FAFC",
        color: "#0F172A",
        fontFamily: "var(--font-plus-jakarta), var(--font-inter), system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="kestrel" brandName="Kestrel" />

      {/* Header */}
      <header className="sticky top-10 z-40 border-b border-slate-200 bg-[#F8FAFC]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-slate-950 text-lg">
            <span className="w-7 h-7 rounded-lg bg-[#0B1120] text-white flex items-center justify-center text-xs font-bold">
              K
            </span>
            <span>Kestrel</span>
          </a>

          <nav aria-label="Kestrel navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#product" className="hover:text-slate-950 transition-colors">Product</a>
            <a href="#pricing" className="hover:text-slate-950 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-slate-950 transition-colors">FAQ</a>
            <a
              href="#waitlist"
              className="px-4 py-2 rounded-lg bg-[#0B1120] text-white hover:bg-[#1E293B] transition-colors"
            >
              Request Early Access
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-900"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-[#F8FAFC] px-5 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700">
            <a href="#product" onClick={() => setMenuOpen(false)}>Product</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a
              href="#waitlist"
              onClick={() => setMenuOpen(false)}
              className="mt-1 py-2.5 text-center rounded-lg bg-[#0B1120] text-white"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="pt-16 pb-20 md:pt-24 md:pb-28 bg-[#0B1120] text-slate-50">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-200 text-xs font-medium mb-7">
                <Sparkles size={13} />
                <span>Private Beta · Built for B2B SaaS teams</span>
              </div>
              <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.06] mb-6 text-white">
                Catch silent churn before renewal day.
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-9">
                Kestrel turns raw product events and billing status into one clear daily brief — helping lean founder and customer-success teams retain more revenue without building another BI dashboard.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#waitlist"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                >
                  Join Early Access
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#product"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 hover:border-white/40 text-slate-100 text-sm font-medium transition-colors"
                >
                  Explore Interactive Preview
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Product Preview */}
        <section id="product" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="max-w-2xl mb-10">
              <p
                className="text-xs uppercase tracking-[0.14em] font-semibold text-[#2563EB] mb-3"
                style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
              >
                Interactive Product Preview
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-950 mb-3">
                One workspace for trials, health, and alerts.
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Switch between views below to inspect how Kestrel surfaces customer signals automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div role="tablist" aria-orientation="vertical" aria-label="Product feature views" className="lg:col-span-4 flex flex-col gap-3">
                {PREVIEW_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`kestrel-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`kestrel-panel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`text-left p-5 rounded-xl border transition-all ${
                        active
                          ? "bg-white border-[#2563EB] shadow-sm"
                          : "bg-slate-100/70 border-slate-200 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon size={16} className={active ? "text-[#2563EB]" : "text-slate-500"} />
                        <span className="font-semibold text-sm text-slate-950">{tab.label}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{tab.summary}</p>
                    </button>
                  );
                })}
              </div>

              <div
                id={`kestrel-panel-${currentTab.id}`}
                role="tabpanel"
                aria-labelledby={`kestrel-tab-${currentTab.id}`}
                className="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#0B1120] text-slate-100 p-6 md:p-8 shadow-xl"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div>
                    <p className="text-xs font-mono text-blue-300 mb-1">
                      kestrel.app / {currentTab.id}
                    </p>
                    <h3 className="text-lg font-semibold text-white">{currentTab.title}</h3>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/20">
                    <ShieldCheck size={12} /> Synced 2m ago
                  </span>
                </div>

                {activeTab === "pipeline" && (
                  <div className="space-y-3">
                    {[
                      { acct: "Northstar Logistics", plan: "Growth · $149/mo", step: "API key live", score: "88%" },
                      { acct: "Siam Cloud Retail", plan: "Starter · $49/mo", step: "Invited 4 seats", score: "74%" },
                      { acct: "Banyan Health Ops", plan: "Scale · $349/mo", step: "SSO enabled", score: "94%" },
                      { acct: "Harbor Freight Co.", plan: "Growth · $149/mo", step: "Stalled Day 5", score: "41%" },
                    ].map((r) => (
                      <div key={r.acct} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-sm text-white">{r.acct}</p>
                          <p className="text-xs text-slate-400">{r.plan}</p>
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded bg-white/10 text-slate-200">{r.step}</span>
                        <span className="font-mono text-sm text-blue-300 font-medium">{r.score}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "health" && (
                  <div className="space-y-4">
                    {[
                      { name: "Weekly Active Seats", value: "82%", width: "82%", note: "+9% vs last week" },
                      { name: "Core Workflow Completion", value: "64%", width: "64%", note: "2 accounts dropped below 50%" },
                      { name: "Renewal Confidence Index", value: "91%", width: "91%", note: "Based on 30-day usage" },
                    ].map((metric) => (
                      <div key={metric.name} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-white font-medium">{metric.name}</span>
                          <span className="font-mono text-blue-300">{metric.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-2">
                          <div className="h-full rounded-full bg-[#2563EB]" style={{ width: metric.width }} />
                        </div>
                        <p className="text-xs text-slate-400">{metric.note}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "alerts" && (
                  <div className="space-y-3">
                    {[
                      { tag: "HIGH INTENT", title: "Banyan Health Ops hit 90% seat limit", detail: "Auto-queued upgrade draft for account owner · 14m ago", tone: "text-emerald-300 bg-emerald-500/15 border-emerald-400/25" },
                      { tag: "RISK FLAG", title: "Harbor Freight Co. paused onboarding for 5 days", detail: "Slack alert sent to #onboarding · 2h ago", tone: "text-amber-300 bg-amber-500/15 border-amber-400/25" },
                      { tag: "RENEWAL", title: "Siam Cloud Retail annual check-in due in 14 days", detail: "Usage summary prepared automatically · Today", tone: "text-blue-300 bg-blue-500/15 border-blue-400/25" },
                    ].map((a) => (
                      <div key={a.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                        <span className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border mb-2 ${a.tone}`}>
                          {a.tag}
                        </span>
                        <p className="text-sm font-medium text-white mb-1">{a.title}</p>
                        <p className="text-xs text-slate-400">{a.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 md:py-28 border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p
                  className="text-xs uppercase tracking-[0.14em] font-semibold text-[#2563EB] mb-3"
                  style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
                >
                  Transparent Pricing
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-950">
                  Simple plans that scale with your accounts.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Billing interval"
                className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200 self-start"
              >
                <button
                  type="button"
                  aria-pressed={billing === "monthly"}
                  onClick={() => setBilling("monthly")}
                  className={`px-4 min-h-[40px] rounded-md text-xs font-semibold transition-colors ${
                    billing === "monthly" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={billing === "annual"}
                  onClick={() => setBilling("annual")}
                  className={`px-4 min-h-[40px] rounded-md text-xs font-semibold transition-colors ${
                    billing === "annual" ? "bg-white text-slate-950 shadow-sm" : "text-slate-600"
                  }`}
                >
                  Annual · Save 20%
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRICING_TIERS.map((tier) => {
                const price = billing === "annual" ? tier.annual : tier.monthly;
                return (
                  <div
                    key={tier.name}
                    className={`rounded-2xl p-7 border flex flex-col ${
                      tier.highlighted
                        ? "bg-[#0B1120] text-white border-[#0B1120] shadow-xl"
                        : "bg-[#F8FAFC] text-slate-950 border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{tier.name}</h3>
                      {tier.highlighted && (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-200">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className={`text-sm mb-6 ${tier.highlighted ? "text-slate-300" : "text-slate-600"}`}>
                      {tier.desc}
                    </p>
                    <p className="text-4xl font-semibold tracking-tight tabular-nums mb-1">
                      ${price}
                      <span className={`text-sm font-normal ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                        {" "}/ month
                      </span>
                    </p>
                    <p className={`text-xs mb-6 ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                      {billing === "annual" ? "Billed annually" : "Billed monthly"}
                    </p>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <Check size={15} className="mt-0.5 shrink-0 text-[#2563EB]" />
                          <span className={tier.highlighted ? "text-slate-200" : "text-slate-700"}>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#waitlist"
                      className={`py-2.5 rounded-lg text-center text-sm font-semibold transition-colors ${
                        tier.highlighted
                          ? "bg-[#2563EB] hover:bg-blue-500 text-white"
                          : "bg-slate-900 hover:bg-slate-800 text-white"
                      }`}
                    >
                      Join Waitlist
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 border-t border-slate-200">
          <div className="max-w-3xl mx-auto px-5 md:px-8">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-slate-950 mb-8 text-center">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-medium text-slate-950"
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={16} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Waitlist Form */}
        <section id="waitlist" className="py-20 bg-[#0B1120] text-white">
          <div className="max-w-xl mx-auto px-5 md:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] mb-3">
              Reserve early access.
            </h2>
            <p className="text-slate-300 mb-8 leading-relaxed">
              We onboard 10 teams each month to review event schemas personally.
            </p>

            {submitted ? (
              <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-6 text-left">
                <p className="font-semibold text-white mb-1">You&apos;re on the list (demo confirmation).</p>
                <p className="text-sm text-slate-300">
                  Simulated waitlist receipt for <span className="font-mono text-blue-200">{email}</span> (team size: {teamSize}). No data was transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setEmail(""); }}
                  className="mt-4 text-xs font-medium text-blue-300 underline underline-offset-4"
                >
                  Reset demo form
                </button>
              </div>
            ) : (
              <form onSubmit={handleWaitlist} className="space-y-3 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="kestrel-email" className="sr-only">Work email</label>
                    <input
                      id="kestrel-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/15 text-white placeholder:text-slate-400 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="kestrel-team" className="sr-only">Team size</label>
                    <select
                      id="kestrel-team"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      className="w-full px-3 py-3 rounded-lg bg-slate-900 border border-white/15 text-white outline-none focus:border-blue-400"
                    >
                      <option value="1–10">1–10 people</option>
                      <option value="11–50">11–50 people</option>
                      <option value="50+">50+ people</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
                >
                  Request Early Access
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0B1120] text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>© 2026 Kestrel (Fictional Concept Demo by Studio Chawin)</span>
          <span>No real product, billing, or data submission</span>
        </div>
      </footer>
    </div>
  );
}
