"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Menu as MenuIcon,
  Sparkles,
  X,
} from "lucide-react";
import { DemoPreviewBar } from "@/components/demos/DemoPreviewBar";

type PriceCategory = "headspa" | "hair" | "addons";

const SIGNATURES = [
  {
    name: "Hinoki Scalp Awakening",
    duration: "75 min",
    price: "฿2,400",
    desc: "Microscopic scalp analysis, warm cypress mist, deep meridian massage, and botanical clay detox.",
  },
  {
    name: "Silk Steam Restoration",
    duration: "90 min",
    price: "฿2,900",
    desc: "A gentle steam-dome ritual pairing camellia oil infusion with neck, shoulder, and scalp release.",
  },
  {
    name: "Signature Aura Ritual",
    duration: "120 min",
    price: "฿3,800",
    desc: "Our full sanctuary experience combining scalp therapy, deep conditioning mask, and slow blow-dry finish.",
  },
  {
    name: "Evening Unwind Express",
    duration: "50 min",
    price: "฿1,650",
    desc: "Targeted tension relief for busy weekdays using warm herbal compresses and calming lavender hydrosol.",
  },
];

const PRICING_DATA: Record<
  PriceCategory,
  Array<{ name: string; duration: string; price: string; note: string }>
> = {
  headspa: [
    {
      name: "Hinoki Scalp Awakening",
      duration: "75 min",
      price: "฿2,400",
      note: "Analysis, herbal mist, exfoliation & blow-dry",
    },
    {
      name: "Silk Steam Restoration",
      duration: "90 min",
      price: "฿2,900",
      note: "Camellia infusion, steam dome & shoulder release",
    },
    {
      name: "Signature Aura Ritual",
      duration: "120 min",
      price: "฿3,800",
      note: "Complete scalp, hair repair & calm styling",
    },
    {
      name: "Evening Unwind Express",
      duration: "50 min",
      price: "฿1,650",
      note: "Focused scalp wash, compress & gentle dry",
    },
  ],
  hair: [
    {
      name: "Tailored Haircut & Blowout",
      duration: "60 min",
      price: "฿1,200",
      note: "Consultation, relaxing wash & soft finish",
    },
    {
      name: "Botanical Gloss Treatment",
      duration: "75 min",
      price: "฿2,200",
      note: "Mirror-shine tonal glaze without harsh ammonia",
    },
    {
      name: "Dimensional Soft Color",
      duration: "150 min",
      price: "฿4,200",
      note: "Natural lived-in color tailored to skin tone",
    },
    {
      name: "Calm Blow-Dry & Styling",
      duration: "45 min",
      price: "฿750",
      note: "Sleek, airy, or soft waves for events",
    },
  ],
  addons: [
    {
      name: "Scalp Microscope Check",
      duration: "15 min",
      price: "฿350",
      note: "Before & after high-res hydration check",
    },
    {
      name: "Aroma Shoulder Compress",
      duration: "20 min",
      price: "฿550",
      note: "Warm linen herbal pouch along neck & shoulders",
    },
    {
      name: "Keratin Bond Shot",
      duration: "15 min",
      price: "฿650",
      note: "Added during any mask or steam service",
    },
    {
      name: "Private Suite Upgrade",
      duration: "Per visit",
      price: "฿500",
      note: "Reserved quiet single-guest room",
    },
  ],
};

const TEAM = [
  {
    initials: "NN",
    name: "Narin N.",
    role: "Lead Scalp Therapist",
    bio: "Specializes in calming meridian techniques and gentle botanical care for sensitive scalps.",
  },
  {
    initials: "PW",
    name: "Pimchanok W.",
    role: "Senior Hair Stylist",
    bio: "Focused on effortless cuts, soft low-maintenance movement, and natural dimensional color.",
  },
  {
    initials: "KS",
    name: "Kornkanok S.",
    role: "Holistic Ritual Specialist",
    bio: "Crafts custom essential-oil blends and restorative evening sessions tailored to each guest.",
  },
];

const TIME_SLOTS = ["10:30", "12:00", "14:00", "16:00", "18:00"];

export function MaisonAuraDemo() {
  const [priceTab, setPriceTab] = useState<PriceCategory>("headspa");
  const [selectedTreatment, setSelectedTreatment] = useState("Hinoki Scalp Awakening");
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [guestNotes, setGuestNotes] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleChooseTreatment = (name: string) => {
    setSelectedTreatment(name);
    setSubmitted(false);
    const el = document.getElementById("reserve");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContact.trim()) {
      setFormError("Please enter your name and preferred contact (LINE ID or phone).");
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#F7F3EE",
        color: "#23201E",
        fontFamily: "var(--font-plus-jakarta), var(--font-inter), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="maison-aura" brandName="Maison Aura" />

      {/* Refined Centered Luxury Header */}
      <header
        className="sticky top-10 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(247, 243, 238, 0.94)",
          borderColor: "#E3DBD1",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <nav aria-label="Maison Aura navigation" className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em]" style={{ color: "#5C544D" }}>
            <a href="#treatments" className="hover:text-[#23201E] transition-colors">
              Treatments
            </a>
            <a href="#pricing" className="hover:text-[#23201E] transition-colors">
              Pricing
            </a>
          </nav>

          <a
            href="#top"
            className="text-xl sm:text-2xl tracking-[0.22em] uppercase font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              color: "#23201E",
            }}
          >
            Maison Aura
          </a>

          <div className="flex items-center gap-6">
            <nav aria-label="Maison Aura actions" className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em]" style={{ color: "#5C544D" }}>
              <a href="#team" className="hover:text-[#23201E] transition-colors">
                Team
              </a>
              <a
                href="#reserve"
                className="px-4 py-2 rounded-full border transition-colors hover:bg-[#23201E] hover:text-[#F7F3EE]"
                style={{ borderColor: "#23201E", color: "#23201E" }}
              >
                Enquire
              </a>
            </nav>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full border flex items-center justify-center"
              style={{ borderColor: "#CFC4B7", color: "#23201E" }}
            >
              {mobileOpen ? <X size={16} aria-hidden="true" /> : <MenuIcon size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden border-t px-5 py-5 space-y-3 text-xs uppercase tracking-[0.16em]"
            style={{ backgroundColor: "#F7F3EE", borderColor: "#E3DBD1" }}
          >
            {[
              { href: "#treatments", label: "Treatments" },
              { href: "#pricing", label: "Pricing" },
              { href: "#team", label: "Team" },
              { href: "#gallery", label: "Gallery" },
              { href: "#reserve", label: "Booking Enquiry" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2"
                style={{ color: "#23201E" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content">
      {/* Full-Bleed Sanctuary Hero */}
      <section id="top" className="relative h-[540px] sm:h-[600px] md:h-[660px] w-full overflow-hidden">
        <Image
          src="/images/demos/aura/hero.jpg"
          alt="Maison Aura luxury head spa sanctuary"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(24,20,17,0.74) 0%, rgba(24,20,17,0.32) 55%, rgba(24,20,17,0.18) 100%)",
          }}
        />
        <div className="relative z-10 h-full max-w-6xl mx-auto px-5 md:px-10 flex flex-col justify-end pb-14 md:pb-20 text-white">
          <p className="text-[11px] uppercase tracking-[0.26em] text-white/80 mb-4">
            Botanical Head Spa &amp; Salon · Thonglor
          </p>
          <h1
            className="text-[2.75rem] sm:text-[4rem] md:text-[4.8rem] leading-[1.03] font-light max-w-3xl mb-5"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            A quiet ritual for scalp, hair, and stillness.
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-8">
            Unhurried Japanese-inspired head spa therapies and understated hair styling in a calm travertine sanctuary designed for pure restoration.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#F7F3EE", color: "#23201E" }}
            >
              Request an Appointment
              <ArrowRight size={14} />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-medium border border-white/50 text-white hover:bg-white/10 transition-colors"
            >
              View Menu &amp; Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Signature Treatments */}
      <section id="treatments" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className="text-[11px] uppercase tracking-[0.22em] mb-3"
            style={{ color: "#6B5644" }}
          >
            Signature Rituals
          </p>
          <h2
            className="text-4xl md:text-5xl font-light leading-tight"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              color: "#23201E",
            }}
          >
            Thoughtfully paced treatments.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SIGNATURES.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border p-7 md:p-8 flex flex-col justify-between transition-colors hover:border-[#B5A899]"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E5DDD3" }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.12em] mb-3" style={{ color: "#6B5644" }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} />
                    {item.duration}
                  </span>
                  <span className="font-semibold" style={{ color: "#23201E" }}>
                    {item.price}
                  </span>
                </div>
                <h3
                  className="text-2xl md:text-3xl font-normal mb-2.5"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    color: "#23201E",
                  }}
                >
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#6E655D" }}>
                  {item.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChooseTreatment(item.name)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium self-start hover:opacity-70 transition-opacity"
                style={{ color: "#6B5644" }}
              >
                Enquire for this ritual <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Pricing Menu */}
      <section
        id="pricing"
        className="py-16 md:py-24 border-t border-b"
        style={{ backgroundColor: "#ECE5DC", borderColor: "#DFD5C8" }}
      >
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="text-center mb-10">
            <p
              className="text-[11px] uppercase tracking-[0.22em] mb-3"
              style={{ color: "#6B5644" }}
            >
              Menu &amp; Pricing
            </p>
            <h2
              className="text-4xl md:text-5xl font-light"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                color: "#23201E",
              }}
            >
              Service Guide
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Service pricing categories"
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {(
              [
                { id: "headspa", label: "Head Spa Rituals" },
                { id: "hair", label: "Hair & Styling" },
                { id: "addons", label: "Add-Ons" },
              ] as const
            ).map((tab) => {
              const active = priceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPriceTab(tab.id)}
                  className="px-5 py-2 rounded-full text-xs uppercase tracking-[0.14em] border transition-colors"
                  style={
                    active
                      ? { backgroundColor: "#23201E", borderColor: "#23201E", color: "#F7F3EE" }
                      : { backgroundColor: "transparent", borderColor: "#C5B9AA", color: "#5C544D" }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y" style={{ borderColor: "#D6CBBF" }}>
            {PRICING_DATA[priceTab].map((row) => (
              <div
                key={row.name}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b"
                style={{ borderColor: "#D6CBBF" }}
              >
                <div>
                  <h3
                    className="text-2xl font-normal"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      color: "#23201E",
                    }}
                  >
                    {row.name}
                  </h3>
                  <p className="text-xs mt-1" style={{ color: "#6E655D" }}>
                    {row.duration} · {row.note}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-base font-medium tabular-nums">{row.price}</span>
                  <button
                    type="button"
                    onClick={() => handleChooseTreatment(row.name)}
                    className="px-4 py-1.5 rounded-full border text-[11px] uppercase tracking-[0.12em] transition-colors hover:bg-[#23201E] hover:text-[#F7F3EE]"
                    style={{ borderColor: "#6B5644", color: "#23201E" }}
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs mt-6" style={{ color: "#6B5644" }}>
            Sample prices shown for concept demonstration. No real charges or bookings occur here.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <figure>
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border mb-3"
              style={{ borderColor: "#E0D7CC" }}
            >
              <Image
                src="/images/demos/aura/ritual.jpg"
                alt="Botanical head spa treatment essentials"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs uppercase tracking-[0.14em]" style={{ color: "#6B5644" }}>
              Botanical Oils &amp; Warm Steam Rituals
            </figcaption>
          </figure>
          <figure>
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden border mb-3"
              style={{ borderColor: "#E0D7CC" }}
            >
              <Image
                src="/images/demos/aura/lounge.jpg"
                alt="Maison Aura styling lounge"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs uppercase tracking-[0.14em]" style={{ color: "#6B5644" }}>
              Quiet Styling Lounge · Private Suites
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Fictional Sample Team */}
      <section
        id="team"
        className="py-16 md:py-24 border-t border-b"
        style={{ backgroundColor: "#FFFFFF", borderColor: "#E5DDD3" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p
              className="text-[11px] uppercase tracking-[0.22em] mb-3"
              style={{ color: "#6B5644" }}
            >
              The Team
            </p>
            <h2
              className="text-4xl md:text-5xl font-light mb-3"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                color: "#23201E",
              }}
            >
              Our Specialists
            </h2>
            <p className="text-xs" style={{ color: "#6B5644" }}>
              Quiet hands, clinical training, and unhurried attention at every appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border p-8 text-center"
                style={{ backgroundColor: "#F7F3EE", borderColor: "#E3DBD1" }}
              >
                <div
                  className="w-16 h-16 mx-auto rounded-full border flex items-center justify-center mb-5 text-xl"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    backgroundColor: "#ECE5DC",
                    borderColor: "#D2C5B6",
                    color: "#23201E",
                  }}
                >
                  {member.initials}
                </div>
                <h3
                  className="text-2xl font-normal mb-1"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    color: "#23201E",
                  }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-[11px] uppercase tracking-[0.14em] mb-3"
                  style={{ color: "#6B5644" }}
                >
                  {member.role}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#6E655D" }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Enquiry Section */}
      <section id="reserve" className="max-w-5xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p
              className="text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "#6B5644" }}
            >
              Booking Enquiry
            </p>
            <h2
              className="text-4xl md:text-5xl font-light leading-tight"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                color: "#23201E",
              }}
            >
              Reserve your quiet hour.
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "#6E655D" }}>
              Select your preferred treatment and time below. This demo simulates a smooth booking enquiry flow without live reservations or payment processing.
            </p>

            <div className="pt-4 space-y-3 text-sm" style={{ color: "#5C544D" }}>
              <p className="flex items-start gap-2.5">
                <MapPin size={16} className="shrink-0 mt-0.5" style={{ color: "#6B5644" }} />
                <span>88 Thonglor Soi 10, Watthana, Bangkok</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock size={16} className="shrink-0 mt-0.5" style={{ color: "#6B5644" }} />
                <span>Tue – Sun · 10:00 – 20:00 (Closed Mondays)</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Sparkles size={16} className="shrink-0 mt-0.5" style={{ color: "#6B5644" }} />
                <span>Complimentary herbal tea served prior to every visit</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="rounded-3xl border p-7 md:p-9"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E3DBD1" }}
            >
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div
                    className="w-14 h-14 mx-auto rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#ECE5DC", color: "#23201E" }}
                  >
                    <CheckCircle2 size={26} />
                  </div>
                  <h3
                    className="text-3xl font-normal"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    Enquiry preview received.
                  </h3>
                  <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: "#6E655D" }}>
                    Demo confirmation for <strong className="text-[#23201E]">{guestName}</strong> —{" "}
                    <strong className="text-[#23201E]">{selectedTreatment}</strong> at{" "}
                    <strong className="text-[#23201E]">{selectedTime}</strong>
                    {preferredDate ? ` on ${preferredDate}` : ""}. No real booking or payment was created.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setGuestName("");
                      setGuestContact("");
                      setGuestNotes("");
                    }}
                    className="px-5 py-2 rounded-full border text-xs uppercase tracking-[0.14em]"
                    style={{ borderColor: "#23201E", color: "#23201E" }}
                  >
                    Try Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="aura-treatment"
                      className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                      style={{ color: "#6E655D" }}
                    >
                      Treatment
                    </label>
                    <select
                      id="aura-treatment"
                      value={selectedTreatment}
                      onChange={(e) => setSelectedTreatment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                      style={{ backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#23201E" }}
                    >
                      {[...PRICING_DATA.headspa, ...PRICING_DATA.hair, ...PRICING_DATA.addons].map(
                        (item) => (
                          <option key={item.name} value={item.name}>
                            {item.name} — {item.price}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="aura-date"
                        className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                        style={{ color: "#6E655D" }}
                      >
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input
                          id="aura-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                          style={{ backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#23201E" }}
                        />
                        <Calendar
                          size={14}
                          className="hidden sm:block pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 opacity-40"
                        />
                      </div>
                    </div>

                    <div>
                      <span
                        className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                        style={{ color: "#6E655D" }}
                      >
                        Time Slot
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={selectedTime === slot}
                            onClick={() => setSelectedTime(slot)}
                            className="px-3 py-1.5 rounded-full text-xs border transition-colors"
                            style={
                              selectedTime === slot
                                ? { backgroundColor: "#23201E", borderColor: "#23201E", color: "#F7F3EE" }
                                : { backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#5C544D" }
                            }
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="aura-name"
                        className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                        style={{ color: "#6E655D" }}
                      >
                        Your Name *
                      </label>
                      <input
                        id="aura-name"
                        type="text"
                        placeholder="Maya Lee"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                        style={{ backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#23201E" }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="aura-contact"
                        className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                        style={{ color: "#6E655D" }}
                      >
                        LINE ID / Phone *
                      </label>
                      <input
                        id="aura-contact"
                        type="text"
                        placeholder="@yourline or 08x-xxx-xxxx"
                        value={guestContact}
                        onChange={(e) => setGuestContact(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                        style={{ backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#23201E" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="aura-notes"
                      className="block text-[11px] uppercase tracking-[0.16em] mb-2"
                      style={{ color: "#6E655D" }}
                    >
                      Notes (Optional)
                    </label>
                    <textarea
                      id="aura-notes"
                      rows={3}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder="Scalp sensitivities, preferred aroma, or questions..."
                      className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D] resize-y"
                      style={{ backgroundColor: "#F7F3EE", borderColor: "#DBD2C7", color: "#23201E" }}
                    />
                  </div>

                  {formError && <p role="alert" className="text-xs text-red-700">{formError}</p>}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#23201E", color: "#F7F3EE" }}
                  >
                    Submit Booking Enquiry (Demo)
                  </button>
                  <p className="text-[11px] text-center" style={{ color: "#6B5644" }}>
                    Simulated concept form — no live reservation or payment is processed.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      </main>

      {/* Footer + Studio Chawin CTA */}
      <footer
        className="border-t"
        style={{ backgroundColor: "#23201E", borderColor: "#332E2B", color: "#F7F3EE" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p
              className="text-2xl tracking-[0.22em] uppercase mb-2"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Maison Aura
            </p>
            <p className="text-sm text-white/65 max-w-sm">
              Concept salon &amp; head spa website built by Studio Chawin. All treatments, team profiles, and addresses are fictional sample data.
            </p>
          </div>

          <div
            className="rounded-2xl p-6 border max-w-sm w-full"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.12)" }}
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#D8BFA8] mb-1.5">
              Built by Studio Chawin
            </p>
            <p className="text-sm text-white/90 mb-4">
              Need an elegant website like this for your salon, spa, or clinic?
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/start?service=business-websites&demo=maison-aura"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#B24C2E" }}
              >
                Request Similar Site
                <ArrowRight size={12} />
              </Link>
              <Link
                href="/demos"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-white/25 text-white/85 hover:bg-white/10"
              >
                More Demos
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
