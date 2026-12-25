"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Coffee,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { DemoPreviewBar } from "@/components/demos/DemoPreviewBar";

type MenuCategory = "espresso" | "filter" | "bakery";

const MENU_DATA: Record<
  MenuCategory,
  Array<{ name: string; desc: string; price: string; badge?: string }>
> = {
  espresso: [
    {
      name: "Morrow Dirty",
      desc: "Chilled house oat-cream milk layered beneath a double ristretto of our seasonal Chiang Rai roast.",
      price: "฿135",
      badge: "Signature",
    },
    {
      name: "Honeycomb Flat White",
      desc: "Velvety microfoam paired with northern Thai wildflower honey and crisp dark-cocoa notes.",
      price: "฿125",
    },
    {
      name: "Orange Blossom Americano",
      desc: "Light-medium espresso over ice with fresh Valencia orange reduction and sparkling tonic.",
      price: "฿130",
      badge: "House Favorite",
    },
    {
      name: "Classic Cortado",
      desc: "Equal parts ristretto and lightly steamed milk served warm in a 4.5 oz stoneware glass.",
      price: "฿105",
    },
    {
      name: "Smoked Vanilla Latte",
      desc: "House-infused Madagascar vanilla bean syrup balanced with nutty, caramelized espresso.",
      price: "฿120",
    },
    {
      name: "Cold Brew Tonic",
      desc: "16-hour slow-steeped concentrate poured over botanical tonic water and rosemary sprig.",
      price: "฿125",
    },
  ],
  filter: [
    {
      name: "Doi Pangkhon Washed",
      desc: "Jasmine tea aroma, Meyer lemon acidity, and a clean honeyed finish. Hand-poured V60.",
      price: "฿150",
      badge: "Single Origin",
    },
    {
      name: "Ethiopia Yirgacheffe",
      desc: "Bright bergamot, white peach, and delicate floral sweetness served with tasting card.",
      price: "฿180",
    },
    {
      name: "Uji Ceremonial Matcha Latte",
      desc: "Stone-milled first-harvest Japanese matcha whisked to order with fresh milk or oat milk.",
      price: "฿155",
      badge: "Popular",
    },
    {
      name: "Hojicha Cream Cloud",
      desc: "Roasted Kyoto green tea with gentle caramel warmth, topped with lightly salted milk foam.",
      price: "฿145",
    },
    {
      name: "Cascara & Plum Spritz",
      desc: "Chilled coffee-cherry tea steeped with salted umeboshi and sparkling mineral water.",
      price: "฿115",
    },
  ],
  bakery: [
    {
      name: "Cultured Butter Croissant",
      desc: "72-hour laminated sourdough dough baked each morning until shatteringly flaky.",
      price: "฿95",
      badge: "Baked Daily",
    },
    {
      name: "Cardamom Morning Bun",
      desc: "Twisted brioche rolled in freshly crushed green cardamom, brown sugar, and orange zest.",
      price: "฿110",
    },
    {
      name: "Truffle Egg Brioche Toast",
      desc: "Soft scrambled pasture eggs, chives, and aged cheddar over toasted milk bread.",
      price: "฿210",
    },
    {
      name: "Ricotta & Fig Tartine",
      desc: "Whipped house ricotta, fresh black figs, toasted walnuts, and thyme honey on country loaf.",
      price: "฿220",
    },
    {
      name: "Burnt Honey Basque Cheesecake",
      desc: "Creamy caramelized center finished with flaky sea salt and roasted sesame crumble.",
      price: "฿155",
      badge: "Weekend",
    },
  ],
};

const MENU_TABS: Array<{ id: MenuCategory; label: string }> = [
  { id: "espresso", label: "Espresso & Signatures" },
  { id: "filter", label: "Filter & Matcha" },
  { id: "bakery", label: "Bakery & Brunch" },
];

const GALLERY_ITEMS = [
  {
    src: "/images/demos/morrow/hero.jpg",
    title: "The Morning Bar",
    caption: "Hand-poured coffee and soft natural light from 07:30 daily.",
  },
  {
    src: "/images/demos/morrow/menu-table.jpg",
    title: "Table Rituals",
    caption: "Seasonal drinks paired with small-batch laminated pastries.",
  },
  {
    src: "/images/demos/morrow/interior.jpg",
    title: "A Quiet Corner in Ari",
    caption: "Warm oak tables, soft linen light, and unhurried conversation.",
  },
];

export function MorrowCafeDemo() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("espresso");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lineModalOpen, setLineModalOpen] = useState(false);

  const navLinks = [
    { href: "#story", label: "Our Story" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#visit", label: "Visit" },
  ];

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#FAF6F0",
        color: "#2B1D16",
        fontFamily: "'Inter', 'IBM Plex Sans Thai', system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="morrow-cafe" brandName="Morrow Café" />

      {/* Custom Café Navbar */}
      <header
        className="sticky top-10 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(250, 246, 240, 0.94)",
          borderColor: "#E5D9C8",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-2xl tracking-[-0.02em] font-semibold"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: "#2B1D16",
            }}
          >
            Morrow<span style={{ color: "#9C5A31" }}>.</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-[#9C5A31]"
                style={{ color: "#574339" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLineModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#2B1D16", color: "#FAF6F0" }}
            >
              <MessageCircle size={13} />
              LINE Contact
            </button>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full border flex items-center justify-center"
              style={{ borderColor: "#D8C8B4", color: "#2B1D16" }}
            >
              {mobileOpen ? <X size={17} /> : <MenuIcon size={17} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden border-t px-5 py-5 space-y-3"
            style={{ backgroundColor: "#FAF6F0", borderColor: "#E5D9C8" }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-base font-medium"
                style={{ color: "#2B1D16" }}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setLineModalOpen(true);
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium"
              style={{ backgroundColor: "#2B1D16", color: "#FAF6F0" }}
            >
              <MessageCircle size={15} />
              LINE Contact
            </button>
          </div>
        )}
      </header>

      {/* Editorial Split Hero */}
      <section id="top" className="max-w-6xl mx-auto px-5 md:px-10 pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium mb-7 border"
              style={{
                backgroundColor: "#F1E9DD",
                borderColor: "#E0D2BE",
                color: "#7C4A28",
              }}
            >
              <Coffee size={12} />
              Small-Batch Roasters · Ari, Bangkok
            </div>

            <h1
              className="text-[2.85rem] sm:text-[3.75rem] lg:text-[4.35rem] leading-[1.06] tracking-[-0.02em] mb-6"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "#2B1D16",
              }}
            >
              Slow mornings, warm bread, and honest{" "}
              <span className="italic" style={{ color: "#9C5A31" }}>
                coffee.
              </span>
            </h1>

            <p
              className="text-base md:text-lg leading-relaxed max-w-lg mb-9"
              style={{ color: "#6C5549" }}
            >
              An independent neighborhood café tucked down a quiet Ari soi. We roast seasonal Thai beans in small batches, laminate butter croissants at dawn, and save a sunny corner for unhurried mornings.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#2B1D16", color: "#FAF6F0" }}
              >
                Explore the Menu
                <ArrowRight size={15} />
              </a>
              <button
                type="button"
                onClick={() => setLineModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-[#F1E9DD]"
                style={{ borderColor: "#C8B39B", color: "#2B1D16" }}
              >
                Message on LINE
              </button>
            </div>

            <div
              className="grid grid-cols-3 gap-4 pt-6 border-t max-w-md text-xs"
              style={{ borderColor: "#E5D9C8", color: "#6C5549" }}
            >
              <div>
                <p className="font-semibold text-[#2B1D16] mb-0.5">Open Daily</p>
                <p>07:30 – 18:00</p>
              </div>
              <div>
                <p className="font-semibold text-[#2B1D16] mb-0.5">Location</p>
                <p>Ari Soi 4 (Sample)</p>
              </div>
              <div>
                <p className="font-semibold text-[#2B1D16] mb-0.5">Roast</p>
                <p>Northern Thailand</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-[28px] overflow-hidden border shadow-xl"
              style={{ borderColor: "#E0D2BE", backgroundColor: "#EAE0D0" }}
            >
              <Image
                src="/images/demos/morrow/hero.jpg"
                alt="Morrow Café sunlit espresso bar"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="text-[11px] mt-3 text-right" style={{ color: "#8C7365" }}>
              Concept Café Photography · Fictional Demo Brand
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section
        id="story"
        className="py-16 md:py-24 border-t border-b"
        style={{ backgroundColor: "#F1E9DD", borderColor: "#E2D5C3" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p
                className="text-xs uppercase tracking-[0.16em] font-medium mb-3"
                style={{ color: "#9C5A31" }}
              >
                Our Story
              </p>
              <h2
                className="text-3xl md:text-5xl leading-[1.12] tracking-[-0.02em]"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  color: "#2B1D16",
                }}
              >
                Crafted for the hours before the city rushes in.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed" style={{ color: "#574339" }}>
              <p>
                Morrow started as a simple neighborhood idea: a warm room with plenty of daylight, direct-trade beans from Chiang Rai and Nan, and pastries baked honestly with cultured butter instead of shortcuts.
              </p>
              <p>
                Whether you drop in for a quick dirty latte before work, bring a notebook for a quiet afternoon, or pick up a box of cardamom buns for friends, everything on the bar is brewed to order and served without pretense.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 mt-6 border-t" style={{ borderColor: "#DACBB6" }}>
                {[
                  {
                    n: "01",
                    title: "Seasonal Origins",
                    desc: "Rotating Thai single origins roasted lightly for clarity and sweetness.",
                  },
                  {
                    n: "02",
                    title: "Baked at Dawn",
                    desc: "Small trays of sourdough croissants and buns pulled fresh every morning.",
                  },
                  {
                    n: "03",
                    title: "Unrushed Seating",
                    desc: "Natural light, oak tables, and warm playlists meant for lingering.",
                  },
                ].map((pillar) => (
                  <div key={pillar.n}>
                    <span className="text-xs font-mono" style={{ color: "#9C5A31" }}>
                      {pillar.n}
                    </span>
                    <h3
                      className="text-lg font-semibold mt-1 mb-1.5"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        color: "#2B1D16",
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#6C5549" }}>
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu Section */}
      <section id="menu" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="text-xs uppercase tracking-[0.16em] font-medium mb-3"
              style={{ color: "#9C5A31" }}
            >
              Daily Menu
            </p>
            <h2
              className="text-3xl md:text-5xl leading-[1.1] tracking-[-0.02em]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "#2B1D16",
              }}
            >
              Seasonal pours &amp; morning bakes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex flex-wrap p-1 rounded-full border gap-1"
            style={{ backgroundColor: "#F1E9DD", borderColor: "#DFD1BE" }}
          >
            {MENU_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors"
                  style={
                    active
                      ? { backgroundColor: "#2B1D16", color: "#FAF6F0" }
                      : { color: "#6C5549" }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
          {MENU_DATA[activeTab].map((item) => (
            <div
              key={item.name}
              className="py-5 border-b flex items-start justify-between gap-5"
              style={{ borderColor: "#E5D9C8" }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h3
                    className="text-xl font-medium"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      color: "#2B1D16",
                    }}
                  >
                    {item.name}
                  </h3>
                  {item.badge && (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider"
                      style={{ backgroundColor: "#EFE2D3", color: "#8C4E27" }}
                    >
                      <Sparkles size={9} />
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#6C5549" }}>
                  {item.desc}
                </p>
              </div>
              <span
                className="text-base font-semibold tabular-nums shrink-0 pt-0.5"
                style={{ color: "#2B1D16" }}
              >
                {item.price}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs mt-8" style={{ color: "#8C7365" }}>
          * Sample menu prices shown in THB for demonstration purposes. Oat milk substitution +฿20.
        </p>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="py-16 md:py-24 border-t border-b"
        style={{ backgroundColor: "#F4EDE2", borderColor: "#E2D5C3" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10">
          <div className="mb-10">
            <p
              className="text-xs uppercase tracking-[0.16em] font-medium mb-3"
              style={{ color: "#9C5A31" }}
            >
              Atmosphere
            </p>
            <h2
              className="text-3xl md:text-5xl leading-[1.1] tracking-[-0.02em]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "#2B1D16",
              }}
            >
              Inside Morrow.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.title} className="group">
                <div
                  className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border mb-3.5"
                  style={{ borderColor: "#DDD0BD", backgroundColor: "#E6DAC8" }}
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption>
                  <p
                    className="text-lg font-medium mb-0.5"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      color: "#2B1D16",
                    }}
                  >
                    {item.title}
                  </p>
                  <p className="text-sm" style={{ color: "#6C5549" }}>
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Hours, Location & Contact */}
      <section id="visit" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p
              className="text-xs uppercase tracking-[0.16em] font-medium"
              style={{ color: "#9C5A31" }}
            >
              Visit &amp; Contact
            </p>
            <h2
              className="text-3xl md:text-5xl leading-[1.1] tracking-[-0.02em]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                color: "#2B1D16",
              }}
            >
              Pull up a chair in Ari.
            </h2>
            <p className="text-base leading-relaxed max-w-md" style={{ color: "#6C5549" }}>
              Pre-order whole pastry boxes, reserve our communal table for small mornings, or simply say hello via LINE.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="shrink-0 mt-0.5" style={{ color: "#9C5A31" }} />
                <div>
                  <p className="font-semibold" style={{ color: "#2B1D16" }}>
                    42 Ari Soi 4 (North), Phaya Thai, Bangkok 10400
                  </p>
                  <p style={{ color: "#6C5549" }}>
                    Sample fictional address · 6-min walk from BTS Ari Exit 3
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={17} className="shrink-0 mt-0.5" style={{ color: "#9C5A31" }} />
                <div>
                  <p className="font-semibold" style={{ color: "#2B1D16" }}>
                    Monday – Sunday · 07:30 – 18:00
                  </p>
                  <p style={{ color: "#6C5549" }}>Last espresso pour at 17:30</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={17} className="shrink-0 mt-0.5" style={{ color: "#9C5A31" }} />
                <div>
                  <p className="font-semibold" style={{ color: "#2B1D16" }}>
                    +66 (0) 2-000-0142 (Sample)
                  </p>
                  <p style={{ color: "#6C5549" }}>hello@morrowcafe.example</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <button
                type="button"
                onClick={() => setLineModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#2B1D16", color: "#FAF6F0" }}
              >
                <MessageCircle size={15} />
                Chat on LINE (@morrowcafe.demo)
              </button>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium border"
                style={{ borderColor: "#C8B39B", color: "#2B1D16" }}
              >
                Back to Menu
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-3xl border p-8 md:p-10 space-y-6"
              style={{ backgroundColor: "#2B1D16", borderColor: "#3D2B21", color: "#FAF6F0" }}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#D8A885]">
                    Neighborhood Map Card
                  </p>
                  <h3
                    className="text-2xl mt-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Ari Soi 4 · North Side
                  </h3>
                </div>
                <MapPin size={22} className="text-[#D8A885] shrink-0" />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                  <p className="text-white/60 text-xs mb-1">Transit</p>
                  <p className="font-medium">BTS Ari · 6 min walk</p>
                </div>
                <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                  <p className="text-white/60 text-xs mb-1">Parking</p>
                  <p className="font-medium">6 spaces behind bar</p>
                </div>
                <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                  <p className="text-white/60 text-xs mb-1">Seating</p>
                  <p className="font-medium">28 indoor + patio</p>
                </div>
                <div className="rounded-xl p-4 bg-white/5 border border-white/10">
                  <p className="text-white/60 text-xs mb-1">Wi-Fi &amp; Plugs</p>
                  <p className="font-medium">Available weekdays</p>
                </div>
              </div>

              <p className="text-xs text-white/55">
                Note: This is a fictional café demonstration created by Studio Chawin. In a real client build, this block links directly to your live Google Maps pin and LINE Official Account.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Café Footer + Studio Chawin Conversion Strip */}
      <footer
        className="border-t"
        style={{ backgroundColor: "#211610", borderColor: "#332219", color: "#FAF6F0" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p
              className="text-2xl font-semibold mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Morrow<span style={{ color: "#D8A885" }}>.</span>
            </p>
            <p className="text-sm text-white/65 max-w-sm">
              Concept café demonstration website crafted by Studio Chawin. All menus, addresses, and contact details are fictional sample data.
            </p>
            <div className="flex items-center gap-4 mt-4 text-white/65 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Instagram size={13} /> @morrowcafe.demo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle size={13} /> LINE: @morrowcafe.demo
              </span>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border max-w-sm w-full"
            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.12)" }}
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#D8A885] mb-1.5">
              Built by Studio Chawin
            </p>
            <p className="text-sm text-white/90 mb-4">
              Want a warm, custom website like this for your café or restaurant?
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/start?service=business-websites&demo=morrow-cafe"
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

      {/* Simulated LINE Contact Modal */}
      {lineModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="LINE Contact Demo"
          onClick={() => setLineModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl p-7 border shadow-2xl relative"
            style={{ backgroundColor: "#FAF6F0", borderColor: "#DFD1BE", color: "#2B1D16" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setLineModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full border flex items-center justify-center"
              style={{ borderColor: "#D8C8B4", color: "#6C5549" }}
            >
              <X size={15} />
            </button>

            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "#E8F5E9", color: "#1E7E34" }}
            >
              <MessageCircle size={22} />
            </div>

            <h3
              className="text-2xl font-medium mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              LINE Official Account
            </h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#6C5549" }}>
              On a real café website, this button opens your live LINE OA chat or displays your scannable QR code for pre-orders and directions.
            </p>

            <div
              className="rounded-xl p-4 border mb-5 text-center"
              style={{ backgroundColor: "#F1E9DD", borderColor: "#DFD1BE" }}
            >
              <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "#8C7365" }}>
                Sample LINE ID
              </p>
              <p className="font-mono text-base font-semibold" style={{ color: "#2B1D16" }}>
                @morrowcafe.demo
              </p>
              <p className="text-[11px] mt-1" style={{ color: "#8C7365" }}>
                Simulated preview — no live account linked
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLineModalOpen(false)}
              className="w-full py-2.5 rounded-full text-sm font-medium"
              style={{ backgroundColor: "#2B1D16", color: "#FAF6F0" }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
