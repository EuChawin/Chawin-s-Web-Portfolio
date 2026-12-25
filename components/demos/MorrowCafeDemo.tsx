"use client";

import { useEffect, useState } from "react";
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
type CafeLang = "en" | "th";

const COPY = {
  en: {
    nav: [
      { href: "#story", label: "Our Story" },
      { href: "#menu", label: "Menu" },
      { href: "#gallery", label: "Gallery" },
      { href: "#visit", label: "Visit" },
    ],
    badge: "Specialty Coffee & Bakery · Ari, Bangkok",
    heroTitleBefore: "Slow mornings, roasted ",
    heroTitleAccent: "simply.",
    heroDesc:
      "Small-batch northern Thai beans, hand-poured filter coffee, and laminated pastries baked each morning on Ari Soi 4.",
    heroCtaMenu: "Explore Menu",
    heroCtaLine: "Message on LINE",
    storyLabel: "Our Story",
    storyTitle: "Quiet hospitality over honest cups.",
    storyP1:
      "Morrow started with a simple idea: keep the bar calm, source directly from smallholder farms in Chiang Rai and Nan, and bake every croissant before the neighborhood wakes up.",
    storyP2:
      "Whether you stop in for a five-minute iced americano on the way to BTS Ari or stay for a slow Sunday filter pour, every seat gets warm sunlight and unhurried service.",
    menuLabel: "Daily Menu",
    menuTitle: "Seasonal pours & morning bakes.",
    menuNote: "* Prices in THB. Oat milk substitution +฿20.",
    tabs: [
      { id: "espresso" as MenuCategory, label: "Espresso & Signatures" },
      { id: "filter" as MenuCategory, label: "Filter & Matcha" },
      { id: "bakery" as MenuCategory, label: "Bakery & Brunch" },
    ],
    galleryLabel: "Atmosphere",
    galleryTitle: "Inside Morrow.",
    visitLabel: "Visit & Contact",
    visitTitle: "Pull up a chair in Ari.",
    visitDesc:
      "Pre-order whole pastry boxes, reserve our communal table for small mornings, or drop a message on LINE.",
    addressTitle: "42 Ari Soi 4 (North), Phaya Thai, Bangkok 10400",
    addressSub: "6-min walk from BTS Ari Exit 3 · 6 parking spaces behind the bar",
    hoursTitle: "Daily · 07:30 – 17:30",
    hoursSub: "Last kitchen order at 16:45",
    phoneTitle: "+66 (0) 2-000-0142",
    lineBtn: "Chat on LINE OA",
    footerCta: "Want a bilingual café website like this?",
    footerBtn: "Request Similar Site",
    moreDemos: "More Demos",
    lineModalTitle: "LINE Official Account",
    lineModalDesc:
      "On your live café site, this button opens your real LINE OA chat or displays a scannable QR code for pre-orders and directions.",
    lineIdLabel: "Demo LINE ID",
    done: "Done",
  },
  th: {
    nav: [
      { href: "#story", label: "เรื่องราว" },
      { href: "#menu", label: "เมนู" },
      { href: "#gallery", label: "บรรยากาศ" },
      { href: "#visit", label: "การเดินทาง" },
    ],
    badge: "สเปเชียลตี้คอฟฟี่และเบเกอรี่ · อารีย์ กรุงเทพฯ",
    heroTitleBefore: "เช้าที่เรียบง่าย กับกาแฟคั่วสด",
    heroTitleAccent: "ทุกวัน",
    heroDesc:
      "เมล็ดกาแฟคั่วชุดเล็กจากเกษตรกรภาคเหนือ ดริปสดแก้วต่อแก้ว พร้อมครัวซองต์อบใหม่ทุกเช้าที่อารีย์ ซอย 4",
    heroCtaMenu: "ดูเมนูทั้งหมด",
    heroCtaLine: "ทักแชต LINE",
    storyLabel: "เรื่องราวของเรา",
    storyTitle: "พื้นที่พักใจกลางซอยอารีย์ กับกาแฟที่ตั้งใจชง",
    storyP1:
      "Morrow เกิดจากความตั้งใจง่าย ๆ คืออยากสร้างบาร์กาแฟที่เงียบสงบ คัดเมล็ดกาแฟโดยตรงจากไร่เล็ก ๆ ในเชียงรายและน่าน และอบครัวซองต์สดใหม่ก่อนที่ย่านอารีย์จะเริ่มคึกคัก",
    storyP2:
      "ไม่ว่าจะแวะซื้ออเมริกาโน่เย็นก่อนเดินไป BTS อารีย์ หรือนั่งชิลล์จิบกาแฟดริปในเช้าวันอาทิตย์ ทุกโต๊ะจะได้รับแสงธรรมชาติอุ่น ๆ และการดูแลแบบสบาย ๆ ไม่เร่งรีบ",
    menuLabel: "เมนูประจำวัน",
    menuTitle: "กาแฟตามฤดูกาลและเบเกอรี่อบสด",
    menuNote: "* ราคาเป็นเงินบาท เปลี่ยนเป็นนมโอ๊ตเพิ่ม +฿20",
    tabs: [
      { id: "espresso" as MenuCategory, label: "เอสเพรสโซและซิกเนเจอร์" },
      { id: "filter" as MenuCategory, label: "ฟิลเตอร์และมัทฉะ" },
      { id: "bakery" as MenuCategory, label: "เบเกอรี่และบรันช์" },
    ],
    galleryLabel: "บรรยากาศร้าน",
    galleryTitle: "มุมสงบข้างใน Morrow",
    visitLabel: "ที่ตั้งและเวลาเปิด-ปิด",
    visitTitle: "แวะมานั่งเล่นกันที่อารีย์",
    visitDesc:
      "สั่งกล่องเบเกอรี่ล่วงหน้า จองโต๊ะยาวสำหรับกลุ่มเล็กตอนเช้า หรือทักมาสอบถามทาง LINE ได้เลยครับ",
    addressTitle: "42 อารีย์ ซอย 4 (ฝั่งเหนือ) พญาไท กรุงเทพฯ 10400",
    addressSub: "เดินจาก BTS อารีย์ ทางออก 3 ประมาณ 6 นาที · มีที่จอดรถหลังร้าน 6 คัน",
    hoursTitle: "เปิดทุกวัน · 07:30 – 17:30 น.",
    hoursSub: "ครัวปิดรับออเดอร์ 16:45 น.",
    phoneTitle: "02-000-0142",
    lineBtn: "แชตทาง LINE OA",
    footerCta: "อยากได้เว็บคาเฟ่ 2 ภาษาแบบนี้สำหรับร้านของคุณ?",
    footerBtn: "ขอทำเว็บสไตล์นี้",
    moreDemos: "ดูตัวอย่างอื่น",
    lineModalTitle: "LINE Official Account",
    lineModalDesc:
      "บนเว็บไซต์จริงของร้าน ปุ่มนี้จะเปิดหน้าแชต LINE OA หรือแสดง QR Code ให้ลูกค้าสแกนสั่งล่วงหน้าและถามทางได้ทันทีครับ",
    lineIdLabel: "LINE ID ตัวอย่าง",
    done: "ปิดหน้าต่าง",
  },
} as const;

const MENU_DATA: Record<
  MenuCategory,
  Array<{ name: string; descEn: string; descTh: string; price: string; badgeEn?: string; badgeTh?: string }>
> = {
  espresso: [
    {
      name: "Morrow Dirty",
      descEn: "Chilled house oat-cream milk layered beneath a double ristretto of seasonal Chiang Rai roast.",
      descTh: "นมครีมโอ๊ตแช่เย็นจัดราดช็อตดับเบิลริสเทรตโตเมล็ดเชียงรายประจำฤดูกาล",
      price: "฿135",
      badgeEn: "Signature",
      badgeTh: "แนะนำ",
    },
    {
      name: "Honeycomb Flat White",
      descEn: "Velvety microfoam paired with northern Thai wildflower honey and crisp dark-cocoa notes.",
      descTh: "ฟองนมเนียนละเอียดหอมน้ำผึ้งป่าภาคเหนือ ตัดกับรสโกโก้เข้มปลายช็อต",
      price: "฿125",
    },
    {
      name: "Orange Blossom Americano",
      descEn: "Light-medium espresso over ice with Valencia orange reduction and sparkling tonic.",
      descTh: "เอสเพรสโซคั่วกลาง-อ่อน เสิร์ฟคู่ซอสส้มวาเลนเซียและโทนิคซ่าสดชื่น",
      price: "฿130",
      badgeEn: "House Favorite",
      badgeTh: "ขายดี",
    },
    {
      name: "Classic Cortado",
      descEn: "Equal parts ristretto and lightly steamed milk served warm in a 4.5 oz stoneware glass.",
      descTh: "ริสเทรตโตและนมอุ่นสัดส่วนเท่ากัน เสิร์ฟในแก้วสโตนแวร์ขนาด 4.5 ออนซ์",
      price: "฿105",
    },
    {
      name: "Smoked Vanilla Latte",
      descEn: "House-infused Madagascar vanilla bean syrup balanced with nutty, caramelized espresso.",
      descTh: "ไซรัปวานิลลามาดากัสการ์เคี่ยวเอง หอมหวานกำลังดีคู่เอสเพรสโซโทนถั่วคั่ว",
      price: "฿120",
    },
    {
      name: "Cold Brew Tonic",
      descEn: "16-hour slow-steeped concentrate poured over botanical tonic water and rosemary sprig.",
      descTh: "กาแฟสกัดเย็น 16 ชั่วโมง รินบนโทนิคสมุนไพรหอมโรสแมรี่สด",
      price: "฿125",
    },
  ],
  filter: [
    {
      name: "Doi Pangkhon Washed",
      descEn: "Jasmine tea aroma, Meyer lemon acidity, and a clean honeyed finish. Hand-poured V60.",
      descTh: "หอมกลิ่นชามะลิ เปรี้ยวสดชื่นแบบเลมอน จบด้วยความหวานน้ำผึ้ง ดริป V60",
      price: "฿150",
      badgeEn: "Single Origin",
      badgeTh: "เมล็ดเดียว",
    },
    {
      name: "Ethiopia Yirgacheffe",
      descEn: "Bright bergamot, white peach, and delicate floral sweetness served with tasting card.",
      descTh: "กลิ่นเบอร์กามอต พีชขาว และดอกไม้อ่อน ๆ เสิร์ฟพร้อมการ์ดโน้ตรสชาติ",
      price: "฿180",
    },
    {
      name: "Uji Ceremonial Matcha Latte",
      descEn: "Stone-milled first-harvest Japanese matcha whisked to order with fresh or oat milk.",
      descTh: "มัทฉะเกรดพิธีการจากเมืองอุจิ ตีสดทุกแก้ว เลือกนมสดหรือนมโอ๊ตได้",
      price: "฿155",
      badgeEn: "Popular",
      badgeTh: "ยอดนิยม",
    },
    {
      name: "Hojicha Cream Cloud",
      descEn: "Roasted Kyoto green tea with gentle caramel warmth, topped with lightly salted milk foam.",
      descTh: "ชาเขียวคั่วเกียวโตกลิ่นคาราเมลอุ่น ๆ ท็อปครีมฟองนมเค็มปลายลิ้น",
      price: "฿145",
    },
    {
      name: "Cascara & Plum Spritz",
      descEn: "Chilled coffee-cherry tea steeped with salted umeboshi and sparkling mineral water.",
      descTh: "ชาเปลือกกาแฟแช่เย็นผสมบ๊วยญี่ปุ่นและน้ำแร่ซ่า ดื่มง่ายสดชื่น",
      price: "฿115",
    },
  ],
  bakery: [
    {
      name: "Cultured Butter Croissant",
      descEn: "72-hour laminated sourdough dough baked each morning until shatteringly flaky.",
      descTh: "แป้งซาวโดวจ์รีดเนยหมัก 72 ชั่วโมง อบใหม่ทุกเช้า กรอบนอกฉ่ำเนยข้างใน",
      price: "฿95",
      badgeEn: "Baked Daily",
      badgeTh: "อบใหม่ทุกวัน",
    },
    {
      name: "Cardamom Morning Bun",
      descEn: "Twisted brioche rolled in freshly crushed green cardamom, brown sugar, and orange zest.",
      descTh: "บริยอชคลุกกระวานเขียวบดสด น้ำตาลทรายแดง และผิวส้มหอมอบอุ่น",
      price: "฿110",
    },
    {
      name: "Truffle Egg Brioche Toast",
      descEn: "Soft scrambled pasture eggs, chives, and aged cheddar over toasted milk bread.",
      descTh: "ไข่คนเนื้อนุ่มกลิ่นทรัฟเฟิล ชีสเชดดาร์ และกุยช่ายบนขนมปังนมปิ้งหอมกรุ่น",
      price: "฿210",
    },
    {
      name: "Ricotta & Fig Tartine",
      descEn: "Whipped house ricotta, fresh black figs, toasted walnuts, and thyme honey on country loaf.",
      descTh: "ริคอตต้าตีเอง มะเดื่อฝรั่งสด วอลนัทคั่ว และน้ำผึ้งไทม์บนขนมปังคันทรี",
      price: "฿220",
    },
    {
      name: "Burnt Honey Basque Cheesecake",
      descEn: "Creamy caramelized center finished with flaky sea salt and roasted sesame crumble.",
      descTh: "ชีสเค้กหน้าไหม้เนื้อครีมเยิ้ม โรยเกลือทะเลและครัมเบิลงาคั่วหอมมัน",
      price: "฿155",
      badgeEn: "Weekend",
      badgeTh: "ศุกร์–อาทิตย์",
    },
  ],
};

const GALLERY_ITEMS = [
  {
    src: "/images/demos/morrow/hero.jpg",
    enTitle: "The Morning Bar",
    thTitle: "บาร์กาแฟยามเช้า",
    enCap: "Hand-poured coffee and soft natural light from 07:30 daily.",
    thCap: "กาแฟดริปแก้วต่อแก้วท่ามกลางแสงธรรมชาติตั้งแต่ 07:30 น.",
  },
  {
    src: "/images/demos/morrow/menu-table.jpg",
    enTitle: "Table Rituals",
    thTitle: "โต๊ะเล็กกับขนมอบสด",
    enCap: "Seasonal drinks paired with small-batch laminated pastries.",
    thCap: "เครื่องดื่มตามฤดูกาลจับคู่ครัวซองต์และขนมโฮมเมด",
  },
  {
    src: "/images/demos/morrow/interior.jpg",
    enTitle: "A Quiet Corner in Ari",
    thTitle: "มุมเงียบ ๆ ในอารีย์",
    enCap: "Warm oak tables, soft linen light, and unhurried conversation.",
    thCap: "โต๊ะไม้โอ๊คอบอุ่น แสงนุ่มสบายตา เหมาะสำหรับนั่งพักหรือคุยงาน",
  },
];

export function MorrowCafeDemo() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("espresso");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lineModalOpen, setLineModalOpen] = useState(false);
  const [cafeLang, setCafeLang] = useState<CafeLang>("en");
  const t = COPY[cafeLang];

  useEffect(() => {
    if (!lineModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLineModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lineModalOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <div
      lang={cafeLang}
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#F7F3EC",
        color: "#231B16",
        fontFamily: "var(--font-inter), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="morrow-cafe" brandName="Morrow Café" />

      {/* Header — Distinct Roasted Espresso + Botanical Sage palette */}
      <header
        className="sticky top-10 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(247, 243, 236, 0.94)",
          borderColor: "#DDD4C6",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-2xl tracking-tight font-medium flex items-center gap-2 shrink-0"
            style={{
              fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
              color: "#231B16",
            }}
          >
            <Coffee size={19} style={{ color: "#3B5241" }} />
            <span>morrow</span>
          </a>

          <nav aria-label="Morrow Café navigation" className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: "#52463E" }}>
            {t.nav.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#231B16] transition-colors whitespace-nowrap">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Working In-Demo EN | TH Switcher */}
            <div
              role="group"
              aria-label="Morrow Café language"
              className="inline-flex items-center p-0.5 rounded-full border text-[11px] font-semibold"
              style={{ borderColor: "#CFC4B3", backgroundColor: "#EFE9DE" }}
            >
              {(["en", "th"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={cafeLang === code}
                  onClick={() => setCafeLang(code)}
                  className="px-3 py-1.5 min-h-[34px] rounded-full transition-colors"
                  style={
                    cafeLang === code
                      ? { backgroundColor: "#3B5241", color: "#F7F3EC" }
                      : { color: "#52463E" }
                  }
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setLineModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-90 whitespace-nowrap"
              style={{ backgroundColor: "#3B5241" }}
            >
              <MessageCircle size={13} />
              LINE
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full border flex items-center justify-center"
              style={{ borderColor: "#CFC4B3", color: "#231B16" }}
            >
              {mobileOpen ? <X size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="md:hidden border-t px-5 py-4 space-y-3 text-sm font-medium"
            style={{ backgroundColor: "#F7F3EC", borderColor: "#DDD4C6" }}
          >
            {t.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5"
                style={{ color: "#231B16" }}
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
              className="w-full py-2.5 rounded-full text-white text-xs font-medium"
              style={{ backgroundColor: "#3B5241" }}
            >
              {t.lineBtn}
            </button>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="max-w-6xl mx-auto px-5 md:px-10 pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold"
                style={{ color: "#3B5241" }}
              >
                <span className="w-6 h-px" style={{ backgroundColor: "#3B5241" }} />
                {t.badge}
              </p>
              <h1
                className="text-[2.6rem] sm:text-[3.6rem] lg:text-[4.25rem] leading-[1.08] tracking-[-0.02em] font-medium"
                style={{
                  fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                  color: "#231B16",
                }}
              >
                {t.heroTitleBefore}
                <span style={{ color: "#3B5241", fontStyle: cafeLang === "en" ? "italic" : "normal" }}>
                  {t.heroTitleAccent}
                </span>
              </h1>
              <p className="text-base md:text-lg leading-relaxed max-w-lg" style={{ color: "#52463E" }}>
                {t.heroDesc}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#231B16" }}
                >
                  {t.heroCtaMenu}
                  <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => setLineModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-[#3B5241] hover:text-white hover:border-[#3B5241]"
                  style={{ borderColor: "#3B5241", color: "#3B5241" }}
                >
                  <MessageCircle size={14} />
                  {t.heroCtaLine}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border shadow-md"
                style={{ borderColor: "#DDD4C6", backgroundColor: "#E8E0D2" }}
              >
                <Image
                  src="/images/demos/morrow/hero.jpg"
                  alt="Morrow Café specialty pour-over and coffee bar"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section
          id="story"
          className="border-t border-b py-16 md:py-24"
          style={{ backgroundColor: "#EFE9DE", borderColor: "#DDD4C6" }}
        >
          <div className="max-w-6xl mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div
                className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border"
                style={{ borderColor: "#D6CBB8", backgroundColor: "#E4D9C7" }}
              >
                <Image
                  src="/images/demos/morrow/interior.jpg"
                  alt="Morrow Café calm interior in Ari"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5 lg:pl-6">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold" style={{ color: "#3B5241" }}>
                {t.storyLabel}
              </p>
              <h2
                className="text-3xl md:text-5xl leading-[1.12] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                  color: "#231B16",
                }}
              >
                {t.storyTitle}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "#52463E" }}>
                {t.storyP1}
              </p>
              <p className="text-base leading-relaxed" style={{ color: "#52463E" }}>
                {t.storyP2}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Menu */}
        <section id="menu" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-3" style={{ color: "#3B5241" }}>
                {t.menuLabel}
              </p>
              <h2
                className="text-3xl md:text-5xl leading-[1.12] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                  color: "#231B16",
                }}
              >
                {t.menuTitle}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Menu categories"
              className="inline-flex flex-wrap p-1.5 rounded-2xl md:rounded-full border gap-1 self-start"
              style={{ backgroundColor: "#EFE9DE", borderColor: "#D6CBB8" }}
            >
              {t.tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`morrow-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`morrow-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className="px-4 py-2 min-h-[40px] rounded-xl md:rounded-full text-xs sm:text-sm font-medium transition-colors"
                    style={
                      active
                        ? { backgroundColor: "#3B5241", color: "#F7F3EC" }
                        : { color: "#52463E" }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`morrow-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`morrow-tab-${activeTab}`}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2"
          >
            {MENU_DATA[activeTab].map((item) => {
              const badge = cafeLang === "th" ? item.badgeTh : item.badgeEn;
              return (
                <div
                  key={item.name}
                  className="py-5 border-b flex items-start justify-between gap-5"
                  style={{ borderColor: "#DDD4C6" }}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3
                        className="text-xl font-medium"
                        style={{
                          fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                          color: "#231B16",
                        }}
                      >
                        {item.name}
                      </h3>
                      {badge && (
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider"
                          style={{ backgroundColor: "#E3ECE5", color: "#2D4333" }}
                        >
                          <Sparkles size={9} />
                          {badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "#52463E" }}>
                      {cafeLang === "th" ? item.descTh : item.descEn}
                    </p>
                  </div>
                  <span className="text-base font-semibold tabular-nums shrink-0 pt-0.5" style={{ color: "#231B16" }}>
                    {item.price}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs mt-8" style={{ color: "#73675E" }}>
            {t.menuNote}
          </p>
        </section>

        {/* Gallery */}
        <section
          id="gallery"
          className="py-16 md:py-24 border-t border-b"
          style={{ backgroundColor: "#EFE9DE", borderColor: "#DDD4C6" }}
        >
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-3" style={{ color: "#3B5241" }}>
                {t.galleryLabel}
              </p>
              <h2
                className="text-3xl md:text-5xl leading-[1.12] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                  color: "#231B16",
                }}
              >
                {t.galleryTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item) => (
                <figure key={item.src} className="group">
                  <div
                    className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border mb-3.5"
                    style={{ borderColor: "#D6CBB8", backgroundColor: "#E4D9C7" }}
                  >
                    <Image
                      src={item.src}
                      alt={cafeLang === "th" ? item.thTitle : item.enTitle}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption>
                    <p
                      className="text-lg font-medium mb-0.5"
                      style={{
                        fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                        color: "#231B16",
                      }}
                    >
                      {cafeLang === "th" ? item.thTitle : item.enTitle}
                    </p>
                    <p className="text-sm" style={{ color: "#52463E" }}>
                      {cafeLang === "th" ? item.thCap : item.enCap}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Visit & Contact */}
        <section id="visit" className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold" style={{ color: "#3B5241" }}>
                {t.visitLabel}
              </p>
              <h2
                className="text-3xl md:text-5xl leading-[1.12] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif",
                  color: "#231B16",
                }}
              >
                {t.visitTitle}
              </h2>
              <p className="text-base leading-relaxed max-w-md" style={{ color: "#52463E" }}>
                {t.visitDesc}
              </p>

              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={17} className="shrink-0 mt-0.5" style={{ color: "#3B5241" }} />
                  <div>
                    <p className="font-semibold" style={{ color: "#231B16" }}>{t.addressTitle}</p>
                    <p style={{ color: "#52463E" }}>{t.addressSub}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={17} className="shrink-0 mt-0.5" style={{ color: "#3B5241" }} />
                  <div>
                    <p className="font-semibold" style={{ color: "#231B16" }}>{t.hoursTitle}</p>
                    <p style={{ color: "#52463E" }}>{t.hoursSub}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={17} className="shrink-0 mt-0.5" style={{ color: "#3B5241" }} />
                  <p className="font-semibold" style={{ color: "#231B16" }}>{t.phoneTitle}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram size={17} className="shrink-0 mt-0.5" style={{ color: "#3B5241" }} />
                  <p className="font-semibold" style={{ color: "#231B16" }}>@morrowcafe.bkk</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLineModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#3B5241" }}
              >
                <MessageCircle size={15} />
                {t.lineBtn}
              </button>
            </div>

            <div className="lg:col-span-6">
              <div
                className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border shadow-sm"
                style={{ borderColor: "#DDD4C6", backgroundColor: "#E8E0D2" }}
              >
                <Image
                  src="/images/demos/morrow/menu-table.jpg"
                  alt="Morrow Café table with coffee and pastries"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Studio Chawin Footer Strip */}
      <footer
        className="border-t py-12"
        style={{ backgroundColor: "#231B16", borderColor: "#382D25", color: "#F7F3EC" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-medium text-lg mb-1" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              morrow café
            </p>
            <p className="text-xs text-white/60">
              {cafeLang === "th"
                ? "เว็บตัวอย่างแนวคิดโดย Studio Chawin · ข้อมูลร้านและที่อยู่เป็นข้อมูลสมมติ"
                : "Fictional concept demonstration by Studio Chawin · Address & contacts are illustrative."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-sm text-white/85">{t.footerCta}</p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/start?service=business-websites&demo=morrow-cafe"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#B24C2E" }}
              >
                {t.footerBtn}
                <ArrowRight size={12} />
              </Link>
              <Link
                href="/demos"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-white/25 text-white/85 hover:bg-white/10"
              >
                {t.moreDemos}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* LINE Contact Modal */}
      {lineModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="LINE Official Account"
          onClick={() => setLineModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl p-7 border shadow-2xl relative"
            style={{ backgroundColor: "#F7F3EC", borderColor: "#D6CBB8", color: "#231B16" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              autoFocus
              type="button"
              aria-label="Close modal"
              onClick={() => setLineModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full border flex items-center justify-center"
              style={{ borderColor: "#CFC4B3", color: "#52463E" }}
            >
              <X size={15} />
            </button>

            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: "#E3ECE5", color: "#3B5241" }}
            >
              <MessageCircle size={22} />
            </div>

            <h3
              className="text-2xl font-medium mb-2"
              style={{ fontFamily: "var(--font-playfair), var(--font-ibm-plex-sans-thai), Georgia, serif" }}
            >
              {t.lineModalTitle}
            </h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#52463E" }}>
              {t.lineModalDesc}
            </p>

            <div
              className="rounded-xl p-4 border mb-5 text-center"
              style={{ backgroundColor: "#EFE9DE", borderColor: "#D6CBB8" }}
            >
              <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: "#73675E" }}>
                {t.lineIdLabel}
              </p>
              <p className="font-mono text-base font-semibold" style={{ color: "#231B16" }}>
                @morrowcafe.demo
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLineModalOpen(false)}
              className="w-full py-2.5 rounded-full text-sm font-medium text-white"
              style={{ backgroundColor: "#3B5241" }}
            >
              {t.done}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
