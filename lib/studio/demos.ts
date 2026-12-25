import type { Locale } from "@/lib/i18n/LanguageProvider";

export type DemoCategory = "cafe" | "salon" | "service";

export interface StudioDemo {
  slug: "morrow-cafe" | "maison-aura" | "forma-studio";
  number: string;
  category: DemoCategory;
  name: string;
  route: string;
  startUrl: string;
  coverImage: string;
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
      { name: "Warm Cream", hex: "#FAF6F0" },
      { name: "Oat", hex: "#F1E9DD" },
      { name: "Caramel", hex: "#9C5A31" },
      { name: "Espresso", hex: "#2B1D16" },
    ],
    typography: "Playfair Display + Inter",
    en: {
      categoryLabel: "Café & Restaurant",
      tagline: "Warm editorial website for an independent Bangkok specialty café.",
      description:
        "Built to help small cafés and restaurants turn casual search traffic into visits—featuring a categorized interactive menu, calm gallery, opening hours, sample map details, and a LINE contact flow.",
      highlights: [
        "Interactive category menu with THB pricing",
        "Editorial story, gallery & opening hours",
        "LINE contact modal (concept preview)",
        "Warm cream & espresso visual identity",
      ],
    },
    th: {
      categoryLabel: "คาเฟ่และร้านอาหาร",
      tagline: "เว็บไซต์โทนอบอุ่นสไตล์ Editorial สำหรับคาเฟ่สเปเชียลตี้อิสระในกรุงเทพฯ",
      description:
        "ออกแบบมาช่วยให้ร้านกาแฟและร้านอาหารเล็ก ๆ ดูน่าเชื่อถือและชวนแวะจริง ครบทั้งเมนูแยกหมวดหมู่แบบกดสลับได้ แกลเลอรี เวลาเปิด-ปิด แผนที่ตัวอย่าง และปุ่มติดต่อทาง LINE",
      highlights: [
        "เมนูอาหารและเครื่องดื่มแยกหมวดหมู่พร้อมราคาบาท",
        "หน้าเรื่องราวร้าน แกลเลอรี และเวลาเปิด-ปิด",
        "หน้าต่างติดต่อ LINE (ตัวอย่างจำลอง)",
        "โทนสีครีมอุ่นและน้ำตาลเอสเพรสโซ",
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
        "Designed for wellness studios, clinics, and salons that rely on calm presentation and effortless enquiry—complete with treatment menus, interactive pricing tabs, sample team profiles, and a pre-filled booking enquiry form.",
      highlights: [
        "Interactive pricing tabs with one-click Enquire",
        "Signature treatments & sample team profiles",
        "Booking enquiry form (no live payment)",
        "Soft beige, taupe & charcoal elegance",
      ],
    },
    th: {
      categoryLabel: "ซาลอนและเฮดสปา",
      tagline: "เว็บไซต์เรียบหรูชวนผ่อนคลายสำหรับร้านเฮดสปาและซาลอนระดับพรีเมียม",
      description:
        "เหมาะกับคลินิก สปา และซาลอนที่ต้องการภาพลักษณ์สงบและน่าเชื่อถือ ครบทั้งรายละเอียดทรีตเมนต์ ตารางราคาแบบกดสลับหมวด ทีมงานตัวอย่าง และฟอร์มสอบถามคิวที่เลือกบริการให้อัตโนมัติ",
      highlights: [
        "ตารางราคาแยกหมวด กดเลือกจองเพื่อส่งต่อได้ทันที",
        "รายละเอียดบริการและโปรไฟล์ทีมงานตัวอย่าง",
        "ฟอร์มสอบถามคิวจอง (จำลอง ไม่มีระบบชำระเงิน)",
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
        "Demonstrates clean multi-section structure beyond hospitality—built for design studios, consultants, and B2B firms with filterable case studies, expandable project spec sheets, services index, and enquiry flow.",
      highlights: [
        "Filterable portfolio with Project Sheet modal",
        "Numbered services & 4-phase process index",
        "Project enquiry form with concept receipt",
        "Minimalist Swiss grid & neutral palette",
      ],
    },
    th: {
      categoryLabel: "สถาปัตยกรรมและบริการธุรกิจ",
      tagline: "เว็บไซต์สไตล์มินิมอล Swiss-Editorial สำหรับสตูดิโอออกแบบและที่ปรึกษา",
      description:
        "โชว์ให้เห็นการทำเว็บสำหรับธุรกิจบริการนอกเหนือจากร้านอาหารและสปา เหมาะกับสตูดิโอ บริษัทที่ปรึกษา และงาน B2B พร้อมพอร์ตกรองหมวดได้ หน้าสเปกโปรเจกต์แบบเปิดดูได้ รายการบริการ และฟอร์มติดต่อ",
      highlights: [
        "พอร์ตโฟลิโอกรองหมวดหมู่ พร้อมหน้าต่างรายละเอียดงาน",
        "รายการบริการและขั้นตอนการทำงานแบบเป็นลำดับ",
        "ฟอร์มส่งรายละเอียดโปรเจกต์พร้อมใบยืนยันจำลอง",
        "กริดมินิมอลสไตล์สวิสและโทนสีกลางคมชัด",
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
