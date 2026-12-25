"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function DemoPreviewBar({
  slug,
  brandName,
}: {
  slug: string;
  brandName: string;
}) {
  const { lang } = useLanguage();
  const isTh = lang === "th";

  return (
    <aside
      aria-label="Demo preview bar"
      className="sticky top-0 z-50 h-10 w-full flex items-center justify-between gap-3 px-4 md:px-6 text-[12px] border-b"
      style={{
        backgroundColor: "#141413",
        color: "#F4F2EC",
        borderColor: "rgba(255,255,255,0.12)",
        fontFamily: "var(--font-inter), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#B24C2E] focus:text-white focus:text-xs focus:font-medium"
      >
        {isTh ? "ข้ามไปยังเนื้อหาหลัก" : "Skip to main content"}
      </a>

      <div className="flex items-center gap-3 min-w-0">
        <Link
          href="/demos"
          className="inline-flex items-center gap-1.5 py-1.5 min-h-[34px] whitespace-nowrap font-medium text-[#F4F2EC] hover:text-[#EA8A68] transition-colors"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{isTh ? "ตัวอย่างทั้งหมด" : "All Demos"}</span>
        </Link>
        <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>
        <span className="hidden sm:inline text-white/75 truncate">
          Studio Chawin · <span className="text-white">{brandName}</span>
        </span>
      </div>

      <span className="hidden lg:inline text-[11px] tracking-wide text-white/65 whitespace-nowrap">
        {isTh
          ? "เว็บตัวอย่างแนวคิด · แบรนด์สมมติ (ไม่ใช่งานลูกค้าจริง)"
          : "Concept Demonstration · Fictional Brand (Not a real client)"}
      </span>

      <Link
        href={`/start?service=${slug === "kestrel" ? "landing-pages" : "business-websites"}&demo=${slug}`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] rounded-full text-[11px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 shrink-0"
        style={{
          backgroundColor: "#B24C2E",
          color: "#FFFFFF",
        }}
      >
        <span className="hidden sm:inline">
          {isTh ? "ขอทำเว็บสไตล์นี้" : "Request Similar Site"}
        </span>
        <span className="sm:hidden">{isTh ? "อยากได้แบบนี้" : "Build Like This"}</span>
        <ArrowRight size={11} aria-hidden="true" />
      </Link>
    </aside>
  );
}
