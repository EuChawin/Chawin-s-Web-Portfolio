import type { Locale } from "@/lib/i18n/LanguageProvider";

export type DemoCategory = "cafe" | "salon" | "service" | "saas";

export interface StudioDemo {
  slug: "morrow-cafe" | "maison-aura" | "forma-studio" | "kestrel";
  number: string;
  category: DemoCategory;
  name: string;
  route: string;
  startUrl: string;
  coverImage?: string;
  palette: Array<{ name: string; hex: string }>;
  typography: string;
  en: {
    categoryLabel: string;
    tagline: string;
    description: string;
    highlights: string[];
  };
  th: {
    categoryLabel: string;
    tagline: string;
    description: string;
    highlights: string[];
  };
}

export const STUDIO_DEMOS: StudioDemo[] = [
  {
    slug: "morrow-cafe",
    number: "01",
    category: "cafe",
    name: "Morrow Café",
    route: "/demos/morrow-cafe",
    startUrl: "/start?service=business-websites&demo=morrow-cafe",
    coverImage: "/images/demos/morrow/hero.jpg",
    palette: [
      { name: "Warm Oat", hex: "#F7F3EC" },
      { name: "Stone", hex: "#EBE4D8" },
      { name: "Botanical Sage", hex: "#3B5241" },
      { name: "Roasted Espresso", hex: "#231B16" },
    ],
    typography: "Playfair Display + Inter",
    en: {
      categoryLabel: "Café & Restaurant",
      tagline: "Bilingual editorial website for an independent Bangkok specialty café.",
      description:
        "Built to turn search traffic into walk-in visits — featuring a live EN | TH switcher, categorized interactive menu, calm gallery, opening hours, map details, and a LINE contact modal.",
      highlights: [
        "Working in-demo EN | TH language toggle",
        "Interactive category menu with THB pricing",
        "Story, gallery, hours & LINE contact modal",
        "Warm oat, botanical sage & espresso identity",
      ],
    },
    th: {
      categoryLabel: "คาเฟ่และร้านอาหาร",
      tagline: "เว็บไซต์ 2 ภาษา (EN | TH) โทนอบอุ่นสำหรับคาเฟ่สเปเชียลตี้ในกรุงเทพฯ",
      description:
        "ออกแบบให้ลูกค้าค้นเจอแล้วอยากแวะจริง ครบทั้งปุ่มสลับภาษาไทย–อังกฤษในหน้าเว็บ เมนูแยกหมวดหมู่กดสลับได้ แกลเลอรี เวลาเปิด-ปิด แผนที่ และหน้าต่างติดต่อทาง LINE",
      highlights: [
        "สลับภาษาไทย–อังกฤษ (EN | TH) ได้จริงในหน้าเว็บ",
        "เมนูเครื่องดื่มและเบเกอรี่แยกหมวดพร้อมราคาบาท",
        "เรื่องราวร้าน แกลเลอรี เวลาเปิด-ปิด และติดต่อ LINE",
        "โทนสีข้าวโอ๊ต เขียวเสจ และน้ำตาลเอสเพรสโซ",
      ],
    },
  },
  {
    slug: "maison-aura",
    number: "02",
    category: "salon",
    name: "Maison Aura",
    route: "/demos/maison-aura",
    startUrl: "/start?service=business-websites&demo=maison-aura",
    coverImage: "/images/demos/aura/hero.jpg",
    palette: [
      { name: "Soft Beige", hex: "#F7F3EE" },
      { name: "Sand", hex: "#ECE5DC" },
      { name: "Muted Taupe", hex: "#B5A899" },
      { name: "Charcoal", hex: "#23201E" },
    ],
    typography: "Cormorant Garamond + Plus Jakarta Sans",
    en: {
      categoryLabel: "Salon & Head Spa",
      tagline: "Serene luxury website for a botanical head spa and hair sanctuary.",
      description:
        "Designed for wellness studios, clinics, and salons that rely on calm presentation and effortless enquiry — complete with treatment menus, interactive pricing tabs, team profiles, and a pre-filled booking enquiry form.",
      highlights: [
        "Interactive pricing tabs with one-click Enquire",
        "Signature rituals & specialist team profiles",
        "Booking enquiry flow with instant confirmation",
        "Soft beige, taupe & charcoal elegance",
      ],
    },
    th: {
      categoryLabel: "ซาลอนและเฮดสปา",
      tagline: "เว็บไซต์เรียบหรูชวนผ่อนคลายสำหรับร้านเฮดสปาและซาลอนระดับพรีเมียม",
      description:
        "เหมาะกับคลินิก สปา และซาลอนที่ต้องการภาพลักษณ์สงบและน่าเชื่อถือ ครบทั้งรายละเอียดทรีตเมนต์ ตารางราคาแบบกดสลับหมวด ทีมงานผู้เชี่ยวชาญ และฟอร์มสอบถามคิวที่เลือกบริการให้อัตโนมัติ",
      highlights: [
        "ตารางราคาแยกหมวด กดเลือกจองเพื่อส่งต่อได้ทันที",
        "รายละเอียดบริการและโปรไฟล์ผู้เชี่ยวชาญ",
        "ฟอร์มสอบถามคิวจองพร้อมหน้ายืนยันทันที",
        "โทนสีเบจ เทาตุ่น และชาร์โคลที่เรียบหรู",
      ],
    },
  },
  {
    slug: "forma-studio",
    number: "03",
    category: "service",
    name: "FORMA Studio",
    route: "/demos/forma-studio",
    startUrl: "/start?service=business-websites&demo=forma-studio",
    coverImage: "/images/demos/forma/hero.jpg",
    palette: [
      { name: "Alabaster", hex: "#F6F6F3" },
      { name: "Concrete", hex: "#E7E7E2" },
      { name: "Slate", hex: "#5C5C57" },
      { name: "Obsidian", hex: "#141413" },
    ],
    typography: "Plus Jakarta Sans + JetBrains Mono",
    en: {
      categoryLabel: "Architecture & Services",
      tagline: "Minimalist Swiss-editorial website for an interior & consulting practice.",
      description:
        "Built for design studios, consultants, and B2B firms — featuring filterable case studies, expandable project spec sheets, numbered services, a 4-phase process index, and a clean project enquiry form.",
      highlights: [
        "Filterable portfolio with Project Sheet modal",
        "Numbered services & 4-phase process index",
        "Accessible project enquiry form & receipt",
        "Minimalist Swiss grid & neutral palette",
      ],
    },
    th: {
      categoryLabel: "สถาปัตยกรรมและบริการธุรกิจ",
      tagline: "เว็บไซต์สไตล์มินิมอล Swiss-Editorial สำหรับสตูดิโอออกแบบและที่ปรึกษา",
      description:
        "เหมาะกับสตูดิโอ บริษัทที่ปรึกษา และธุรกิจ B2B พร้อมพอร์ตโฟลิโอกรองหมวดได้ หน้าต่างสเปกโปรเจกต์ รายการบริการ ขั้นตอนการทำงาน 4 ระยะ และฟอร์มส่งรายละเอียดโปรเจกต์",
      highlights: [
        "พอร์ตโฟลิโอกรองหมวดหมู่ พร้อมหน้าต่างรายละเอียดงาน",
        "รายการบริการและขั้นตอนการทำงานแบบเป็นลำดับ",
        "ฟอร์มส่งรายละเอียดโปรเจกต์พร้อมใบยืนยันจำลอง",
        "กริดมินิมอลสไตล์สวิสและโทนสีกลางคมชัด",
      ],
    },
  },
  {
    slug: "kestrel",
    number: "04",
    category: "saas",
    name: "Kestrel",
    route: "/demos/kestrel",
    startUrl: "/start?service=landing-pages&demo=kestrel",
    palette: [
      { name: "Ice Alabaster", hex: "#F8FAFC" },
      { name: "Slate Mist", hex: "#E2E8F0" },
      { name: "Electric Cobalt", hex: "#2563EB" },
      { name: "Deep Slate", hex: "#0B1120" },
    ],
    typography: "Plus Jakarta Sans + JetBrains Mono",
    en: {
      categoryLabel: "SaaS & Tech Product",
      tagline: "High-clarity product launch landing page for an early-stage B2B SaaS.",
      description:
        "Shows how Studio Chawin builds conversion-ready launch pages for founders — featuring a coded interactive product UI preview, monthly/annual pricing toggle, FAQ accordion, and early-access waitlist form.",
      highlights: [
        "Interactive 3-tab coded product UI preview",
        "Monthly / Annual (Save 20%) pricing toggle",
        "Conversion hierarchy & FAQ accordion",
        "Waitlist form with simulated confirmation",
      ],
    },
    th: {
      categoryLabel: "SaaS และเทคโนโลยี",
      tagline: "Landing Page เปิดตัวสินค้า SaaS สำหรับสตาร์ตอัปและผู้ก่อตั้งรุ่นใหม่",
      description:
        "ตัวอย่างหน้าเปิดตัวสินค้าเทคโนโลยีที่เน้นความชัดเจนและการเปลี่ยนผู้เข้าชมเป็นรายชื่อผู้สนใจ ครบทั้งพรีวิวหน้าจอโปรดักต์แบบกดสลับได้ สวิตช์ราคารายเดือน/รายปี คำถามที่พบบ่อย และฟอร์มลงชื่อ waitlist",
      highlights: [
        "พรีวิว UI โปรดักต์ 3 แท็บที่เขียนด้วยโค้ดจริง",
        "ปุ่มสลับราคารายเดือน / รายปี (ประหยัด 20%)",
        "โครงสร้างเน้น Conversion พร้อม FAQ Accordion",
        "ฟอร์มลงชื่อรอใช้งานพร้อมหน้ายืนยันจำลอง",
      ],
    },
  },
];

export function getDemoBySlug(slug?: string | null) {
  if (!slug) return undefined;
  return STUDIO_DEMOS.find((d) => d.slug === slug);
}

export function getDemoCopy(demo: StudioDemo, lang: Locale) {
  return demo[lang];
}
