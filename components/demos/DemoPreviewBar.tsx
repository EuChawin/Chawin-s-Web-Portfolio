"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function DemoPreviewBar({
  slug,
  brandName,
}: {
  slug: string;
  brandName: string;
}) {
  return (
    <div
      className="sticky top-0 z-50 h-10 w-full flex items-center justify-between gap-3 px-4 md:px-6 text-[12px] border-b"
      style={{
        backgroundColor: "#141413",
        color: "#F4F2EC",
        borderColor: "rgba(255,255,255,0.12)",
        fontFamily: "'Inter', 'IBM Plex Sans Thai', system-ui, sans-serif",
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <Link
          href="/demos"
          className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#F4F2EC] hover:text-[#DF7A57] transition-colors"
        >
          <ArrowLeft size={13} />
          <span>All Demos</span>
        </Link>
        <span className="hidden sm:inline text-white/25">|</span>
        <span className="hidden sm:inline text-white/70 truncate">
          Studio Chawin · <span className="text-white/95">{brandName}</span>
        </span>
      </div>

      <span className="hidden lg:inline text-[11px] tracking-wide text-white/60 whitespace-nowrap">
        Concept Demonstration · Fictional Brand (Not a real client)
      </span>

      <Link
        href={`/start?service=business-websites&demo=${slug}`}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 shrink-0"
        style={{
          backgroundColor: "#B24C2E",
          color: "#FFFFFF",
        }}
      >
        <span className="hidden sm:inline">Request Similar Site</span>
        <span className="sm:hidden">Build Like This</span>
        <ArrowRight size={11} />
      </Link>
    </div>
  );
}
