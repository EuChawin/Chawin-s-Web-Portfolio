"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Menu as MenuIcon, X } from "lucide-react";
import { DemoPreviewBar } from "@/components/demos/DemoPreviewBar";

type ProjectCategory = "all" | "residential" | "hospitality" | "workspace";

interface FormaProject {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  location: string;
  year: string;
  area: string;
  timeline: string;
  image: string;
  summary: string;
  brief: string;
  materials: string[];
  deliverables: string[];
}

const PROJECTS: FormaProject[] = [
  {
    id: "sathorn-penthouse",
    code: "F-01",
    title: "Sathorn Penthouse",
    category: "residential",
    categoryLabel: "Residential",
    location: "Bangkok, TH",
    year: "2026",
    area: "310 m²",
    timeline: "6 months",
    image: "/images/demos/forma/hero.jpg",
    summary:
      "A quiet private residence anchored in honed travertine, smoked oak, and filtered high-rise daylight.",
    brief:
      "Reconfigure a dark corner penthouse into a calm, gallery-like family residence prioritizing acoustic softness, concealed storage, and generous natural light across living and dining zones.",
    materials: ["Honed Roman Travertine", "Smoked European Oak", "Brushed Bronze", "Limewash Plaster"],
    deliverables: ["Spatial Reconfiguration", "Material & Lighting Spec", "Bespoke Millwork Drawings", "Site Coordination"],
  },
  {
    id: "khao-yai-pavilion",
    code: "F-02",
    title: "Khao Yai Residence & Kitchen",
    category: "hospitality",
    categoryLabel: "Hospitality",
    location: "Nakhon Ratchasima, TH",
    year: "2025",
    area: "240 m²",
    timeline: "5 months",
    image: "/images/demos/forma/residence.jpg",
    summary:
      "Monolithic limestone dining kitchen crafted for slow weekend gatherings overlooking the hills.",
    brief:
      "Design the centerpiece dining hall and open prep kitchen for a boutique retreat villa, balancing durable stone surfaces with warm tactile cabinetry and understated hospitality lighting.",
    materials: ["Monolithic Limestone", "Quarter-Sawn White Oak", "Raw Linen", "Matte Black Steel"],
    deliverables: ["Concept Architecture", "FF&E Curation", "Custom Island Fabrication", "Lighting Direction"],
  },
  {
    id: "wireless-road-studio",
    code: "F-03",
    title: "Wireless Road Reception & Gallery",
    category: "workspace",
    categoryLabel: "Workspace",
    location: "Pathum Wan, Bangkok",
    year: "2026",
    area: "185 m²",
    timeline: "4 months",
    image: "/images/demos/forma/gallery.jpg",
    summary:
      "A restrained reception hall and client gallery for an independent investment advisory firm.",
    brief:
      "Replace a conventional partitioned corporate lobby with an architectural arrival sequence using sculpted concrete, indirect warm cove lighting, and private consultation acoustics.",
    materials: ["Board-Formed Concrete", "Acoustic Wool Felt", "Natural Travertine", "Anodized Aluminum"],
    deliverables: ["Workplace Strategy", "Arrival & Gallery Design", "Acoustic Specification", "Handover Review"],
  },
];

const SERVICES = [
  {
    n: "01",
    title: "Interior Architecture",
    desc: "Full spatial planning, circulation studies, material palettes, and technical drawing sets for residences and commercial interiors.",
  },
  {
    n: "02",
    title: "Hospitality & Retail Concepts",
    desc: "Memorable guest-facing environments for boutique hotels, galleries, showrooms, and independent cafés.",
  },
  {
    n: "03",
    title: "Workplace & Advisory Spaces",
    desc: "Calm, high-focus studios and client reception halls engineered around acoustics, light, and durability.",
  },
  {
    n: "04",
    title: "Bespoke Millwork & Curation",
    desc: "Custom cabinetry, monolithic stone islands, lighting schedules, and furniture procurement direction.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Brief & Spatial Audit",
    detail: "Site walk, functional priorities, budget envelope, and architectural constraints documented clearly.",
  },
  {
    step: "02",
    title: "Concept & Materiality",
    detail: "Spatial layouts, massing studies, physical stone/timber samples, and lighting intent.",
  },
  {
    step: "03",
    title: "Technical Documentation",
    detail: "Detailed construction drawings, millwork packages, and contractor coordination specs.",
  },
  {
    step: "04",
    title: "On-Site Direction",
    detail: "Periodic site reviews, finish approvals, and final styling through client handover.",
  },
];

export function FormaStudioDemo() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<FormaProject | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Residential Interior");
  const [enquiryScope, setEnquiryScope] = useState("");
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        modalTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const closeModal = () => {
    setSelectedProject(null);
    modalTriggerRef.current?.focus();
  };

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim() || !enquiryEmail.trim() || !enquiryScope.trim()) {
      setEnquiryError("Please complete name, email, and a short project brief.");
      return;
    }
    setEnquiryError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#F6F6F3",
        color: "#141413",
        fontFamily: "var(--font-plus-jakarta), var(--font-inter), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="forma-studio" brandName="FORMA Studio" />

      {/* Swiss Architectural Header */}
      <header
        className="sticky top-10 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(246, 246, 243, 0.95)",
          borderColor: "#DDDDD6",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-base md:text-lg font-bold tracking-[0.06em] uppercase whitespace-nowrap shrink-0"
            style={{ color: "#141413" }}
          >
            FORMA<span className="text-[11px] align-top ml-0.5 font-normal">®</span>
          </a>

          <nav
            aria-label="FORMA Studio navigation"
            className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.1em] whitespace-nowrap"
            style={{ fontFamily: "var(--font-jetbrains-mono), monospace", color: "#5C5C57" }}
          >
            <a href="#work" className="hover:text-[#141413] transition-colors">
              01 Work
            </a>
            <a href="#services" className="hover:text-[#141413] transition-colors">
              02 Services
            </a>
            <a href="#process" className="hover:text-[#141413] transition-colors">
              03 Process
            </a>
            <a href="#contact" className="hover:text-[#141413] transition-colors">
              04 Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-opacity hover:opacity-85"
              style={{ backgroundColor: "#141413", color: "#F6F6F3" }}
            >
              Project Enquiry
              <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 border flex items-center justify-center"
              style={{ borderColor: "#C8C8C0", color: "#141413" }}
            >
              {mobileOpen ? <X size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="lg:hidden border-t px-5 py-5 space-y-3 text-xs uppercase tracking-[0.12em]"
            style={{
              backgroundColor: "#F6F6F3",
              borderColor: "#DDDDD6",
              fontFamily: "var(--font-jetbrains-mono), monospace",
            }}
          >
            {[
              { href: "#work", label: "01 Work" },
              { href: "#services", label: "02 Services" },
              { href: "#process", label: "03 Process" },
              { href: "#contact", label: "04 Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5"
                style={{ color: "#141413" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content">
      {/* Asymmetric Swiss Grid Hero */}
      <section id="top" className="max-w-7xl mx-auto px-5 md:px-10 pt-10 pb-14 md:pt-16 md:pb-20">
        <div
          className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-8 border-b text-[11px] uppercase tracking-[0.12em]"
          style={{
            borderColor: "#DDDDD6",
            color: "#5C5C57",
            fontFamily: "var(--font-jetbrains-mono), monospace",
          }}
        >
          <span>Interior Architecture &amp; Spatial Consulting</span>
          <span>13.7563° N, 100.5018° E · Bangkok</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-8">
            <h1 className="text-[2.45rem] sm:text-[3.8rem] lg:text-[4.8rem] font-medium leading-[1.02] tracking-[-0.035em]">
              Quiet architecture shaped by light, material, and restraint.
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm md:text-base leading-relaxed" style={{ color: "#5C5C57" }}>
              An independent interior architecture practice in Bangkok designing private residences, boutique hospitality, and acoustic workspaces built to age well.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-medium"
                style={{ backgroundColor: "#141413", color: "#F6F6F3" }}
              >
                Selected Works
                <ArrowRight size={13} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.1em] font-medium border"
                style={{ borderColor: "#141413", color: "#141413" }}
              >
                Capabilities
              </a>
            </div>
          </div>
        </div>

        <div
          className="relative aspect-[16/9] md:aspect-[21/10] w-full overflow-hidden border"
          style={{ borderColor: "#D8D8D0", backgroundColor: "#E7E7E2" }}
        >
          <Image
            src="/images/demos/forma/hero.jpg"
            alt="FORMA Studio minimalist travertine living room"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Filterable Portfolio / Case Studies */}
      <section id="work" className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24 border-t" style={{ borderColor: "#DDDDD6" }}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.14em] mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
            >
              01 / Selected Works
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em]">
              Concept Case Studies.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "residential", label: "Residential" },
                { id: "hospitality", label: "Hospitality" },
                { id: "workspace", label: "Workspace" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className="px-4 min-h-[38px] text-[11px] uppercase tracking-[0.1em] border transition-colors"
                  style={
                    active
                      ? { backgroundColor: "#141413", borderColor: "#141413", color: "#F6F6F3" }
                      : { backgroundColor: "transparent", borderColor: "#CBCBC3", color: "#5C5C57" }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {visibleProjects.map((proj) => (
            <article key={proj.id} className="group flex flex-col border bg-white" style={{ borderColor: "#DDDDD6" }}>
              <button
                type="button"
                aria-label={`Open project sheet for ${proj.title}`}
                onClick={(e) => {
                  modalTriggerRef.current = e.currentTarget;
                  setSelectedProject(proj);
                }}
                className="relative aspect-[4/3] w-full overflow-hidden block text-left"
                style={{ backgroundColor: "#E7E7E2" }}
              >
                <Image
                  src={proj.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="p-6 flex flex-col flex-1">
                <div
                  className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.1em] mb-3"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
                >
                  <span>{proj.code} · {proj.categoryLabel}</span>
                  <span>{proj.year}</span>
                </div>
                <h3 className="text-xl font-medium tracking-[-0.015em] mb-2">
                  {proj.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "#5C5C57" }}>
                  {proj.summary}
                </p>
                <div className="flex items-center justify-between pt-4 border-t text-xs" style={{ borderColor: "#E7E7E2" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}>
                    {proj.area} · {proj.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1 font-medium hover:opacity-70 transition-opacity"
                  >
                    View Sheet <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services Index */}
      <section
        id="services"
        className="border-t border-b py-16 md:py-24"
        style={{ backgroundColor: "#ECECE7", borderColor: "#D8D8D0" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <p
            className="text-[11px] uppercase tracking-[0.14em] mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
          >
            02 / Capabilities
          </p>
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] mb-12">
            Services.
          </h2>

          <div className="divide-y border-t border-b" style={{ borderColor: "#CDCDC5" }}>
            {SERVICES.map((svc) => (
              <div
                key={svc.n}
                className="py-7 md:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline border-b last:border-0"
                style={{ borderColor: "#CDCDC5" }}
              >
                <span
                  className="md:col-span-2 text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
                >
                  {svc.n}
                </span>
                <h3 className="md:col-span-4 text-2xl font-medium tracking-[-0.015em]">
                  {svc.title}
                </h3>
                <p className="md:col-span-6 text-sm md:text-base leading-relaxed" style={{ color: "#4D4D48" }}>
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Process */}
      <section id="about" className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <p
              className="text-[11px] uppercase tracking-[0.14em] mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
            >
              03 / Practice
            </p>
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] leading-tight">
              Precision without visual noise.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base leading-relaxed" style={{ color: "#5C5C57" }}>
            <p>
              Founded in Bangkok, FORMA approaches every interior from proportion, daylight, and honest materials — stone, timber, and limewash — before a single finish is selected.
            </p>
            <p>
              We take on six commissions a year so principals stay on site from first spatial survey to final handover.
            </p>
          </div>
        </div>

        <div id="process" className="pt-12 border-t" style={{ borderColor: "#DDDDD6" }}>
          <p
            className="text-[11px] uppercase tracking-[0.14em] mb-8"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
          >
            Process · 01 — 04
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p) => (
              <div key={p.step} className="border-t-2 pt-5" style={{ borderColor: "#141413" }}>
                <span
                  className="text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
                >
                  {p.step}
                </span>
                <h3 className="text-lg font-medium mt-2 mb-2">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5C5C57" }}>
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Project Enquiry */}
      <section
        id="contact"
        className="border-t py-16 md:py-24"
        style={{ backgroundColor: "#141413", borderColor: "#262624", color: "#F6F6F3" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-[11px] uppercase tracking-[0.14em] text-white/55"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              04 / Project Enquiry
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] leading-tight">
              Discuss a new commission.
            </h2>
            <p className="text-sm leading-relaxed text-white/70 max-w-md">
              Share your site location, approximate floor area, and target timeline. We respond to new commissions within two business days.
            </p>
            <div
              className="pt-4 space-y-1.5 text-xs text-white/60"
              style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
            >
              <p>hello@formastudio.example</p>
              <p>Wireless Road, Pathum Wan, Bangkok</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border p-7 md:p-9" style={{ borderColor: "rgba(255,255,255,0.16)", backgroundColor: "#1C1C1A" }}>
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 size={32} className="mx-auto text-white/90" />
                  <h3 className="text-2xl font-medium">Concept enquiry logged.</h3>
                  <p className="text-sm text-white/70 max-w-md mx-auto">
                    Demo receipt for <strong>{enquiryName}</strong> ({enquiryType}). No message was sent and no data was stored.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEnquiryName("");
                      setEnquiryEmail("");
                      setEnquiryScope("");
                    }}
                    className="px-5 py-2 text-xs uppercase tracking-[0.1em] border border-white/30 text-white hover:bg-white/10"
                  >
                    Reset Demo Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="forma-name" className="block text-[11px] uppercase tracking-[0.12em] text-white/60 mb-2" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                        Name *
                      </label>
                      <input
                        id="forma-name"
                        type="text"
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Nattapong K."
                        className="w-full px-4 py-2.5 bg-[#141413] border border-white/20 text-sm text-white outline-none focus:border-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="forma-email" className="block text-[11px] uppercase tracking-[0.12em] text-white/60 mb-2" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                        Email *
                      </label>
                      <input
                        id="forma-email"
                        type="email"
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 bg-[#141413] border border-white/20 text-sm text-white outline-none focus:border-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="forma-type" className="block text-[11px] uppercase tracking-[0.12em] text-white/60 mb-2" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                      Project Type
                    </label>
                    <select
                      id="forma-type"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-4 py-2.5 bg-[#141413] border border-white/20 text-sm text-white outline-none focus:border-white"
                    >
                      <option>Residential Interior</option>
                      <option>Hospitality / Café / Hotel</option>
                      <option>Workspace / Gallery</option>
                      <option>Advisory / Concept Study</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="forma-brief" className="block text-[11px] uppercase tracking-[0.12em] text-white/60 mb-2" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                      Project Brief *
                    </label>
                    <textarea
                      id="forma-brief"
                      rows={4}
                      value={enquiryScope}
                      onChange={(e) => setEnquiryScope(e.target.value)}
                      placeholder="Location, approximate area (m²), desired timeline..."
                      className="w-full px-4 py-2.5 bg-[#141413] border border-white/20 text-sm text-white outline-none focus:border-white resize-y"
                    />
                  </div>
                  {enquiryError && <p role="alert" className="text-xs text-red-400">{enquiryError}</p>}
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#F6F6F3] text-[#141413] text-xs uppercase tracking-[0.12em] font-semibold hover:opacity-90 transition-opacity"
                  >
                    Submit Project Enquiry (Demo)
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* Studio Chawin Footer Strip */}
      <footer
        className="border-t py-10"
        style={{ backgroundColor: "#0D0D0C", borderColor: "#262624", color: "#F6F6F3" }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.06em] uppercase mb-1">
              FORMA® · Concept Demonstration
            </p>
            <p className="text-xs text-white/55">
              Fictional studio built by Studio Chawin to demonstrate professional service &amp; architecture websites.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/start?service=business-websites&demo=forma-studio"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#B24C2E" }}
            >
              Request Similar Site
              <ArrowRight size={12} />
            </Link>
            <Link
              href="/demos"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-white/25 text-white/85 hover:bg-white/10"
            >
              More Demos
            </Link>
          </div>
        </div>
      </footer>

      {/* Project Spec Sheet Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="forma-modal-title"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border shadow-2xl"
            style={{ backgroundColor: "#F6F6F3", borderColor: "#D8D8D0", color: "#141413" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b" style={{ borderColor: "#D8D8D0" }}>
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                autoFocus
                aria-label="Close project sheet"
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 bg-[#141413] text-[#F6F6F3] flex items-center justify-center hover:opacity-85"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="p-7 md:p-9 space-y-6">
              <div>
                <p
                  className="text-[11px] uppercase tracking-[0.12em] mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}
                >
                  {selectedProject.code} · {selectedProject.categoryLabel} · {selectedProject.year}
                </p>
                <h2 id="forma-modal-title" className="text-3xl font-medium tracking-[-0.02em]">
                  {selectedProject.title}
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-t border-b text-xs" style={{ borderColor: "#D8D8D0" }}>
                <div>
                  <p className="text-[#5C5C57] uppercase tracking-wider mb-0.5">Location</p>
                  <p className="font-medium">{selectedProject.location}</p>
                </div>
                <div>
                  <p className="text-[#5C5C57] uppercase tracking-wider mb-0.5">Area</p>
                  <p className="font-medium">{selectedProject.area}</p>
                </div>
                <div>
                  <p className="text-[#5C5C57] uppercase tracking-wider mb-0.5">Timeline</p>
                  <p className="font-medium">{selectedProject.timeline}</p>
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] mb-2" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}>
                  Project Brief
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#3D3D39" }}>
                  {selectedProject.brief}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] mb-2" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}>
                    Material Palette
                  </p>
                  <ul className="space-y-1 text-[#3D3D39]">
                    {selectedProject.materials.map((m) => (
                      <li key={m}>— {m}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] mb-2" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#5C5C57" }}>
                    Scope Delivered
                  </p>
                  <ul className="space-y-1 text-[#3D3D39]">
                    {selectedProject.deliverables.map((d) => (
                      <li key={d}>— {d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t" style={{ borderColor: "#D8D8D0" }}>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 min-h-[40px] text-xs uppercase tracking-[0.1em] font-medium"
                  style={{ backgroundColor: "#141413", color: "#F6F6F3" }}
                >
                  Close Sheet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
