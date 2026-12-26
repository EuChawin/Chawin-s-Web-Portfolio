"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { ORIGOFORM_URL } from "@/lib/studio/data";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import type { Profile } from "@/lib/types/database";

export function HeroSection({ profile }: { profile: Profile | null }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.hero;
  const enFirstName = profile?.full_name?.split(" ")[0] || "Chawin";
  const enLastName = profile?.full_name?.split(" ").slice(1).join(" ") || "Phaikeaw";
  const firstName = lang === "th" ? "ชวิน" : enFirstName;
  const lastName = lang === "th" ? "ไพรเขียว" : enLastName;
  const fullDisplayName = `${firstName} ${lastName}`;
  const initials = `${enFirstName[0]}${enLastName[0]}`;
  const headline =
    lang === "th" ? t.headlineFallback : profile?.headline || t.headlineFallback;
  const bio =
    lang === "th" ? t.bioFallback : profile?.bio_short || t.bioFallback;
  const locationText =
    lang === "th" ? t.locationTh : profile?.location || t.locationTh;

  return (
    <section className="md:min-h-[82vh] flex items-center pt-10 pb-16 md:py-16">
      <div className="container-main w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Text side — rendered immediately at opacity 1 for fast LCP */}
          <div className="md:col-span-7">
            {/* Mobile compact inline portrait + heading */}
            <div className="flex items-center gap-4 mb-5 md:block md:mb-0">
              <div
                className="relative w-16 h-16 rounded-2xl overflow-hidden border shrink-0 md:hidden bg-[var(--bg-surface-2)]"
                style={{ borderColor: "var(--border)" }}
              >
                {profile?.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={lang === "th" ? fullDisplayName : profile.full_name || "Profile Photo"}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center font-serif text-xl"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {initials}
                  </div>
                )}
              </div>

              <div>
                <p className="section-label mb-1.5 md:mb-4">{t.label}</p>
                <h1
                  className={`font-serif text-[2.6rem] sm:text-[3.5rem] md:text-display md:mb-5 ${
                    lang === "th"
                      ? "leading-[1.2] md:leading-[1.15]"
                      : "leading-[1.02] md:leading-none"
                  }`}
                  style={{ color: "var(--text-primary)" }}
                >
                  {firstName}
                  <br />
                  {lastName}
                </h1>
              </div>
            </div>

            <p
              className="text-body-lg font-medium mb-2.5"
              style={{ color: "var(--text-primary)" }}
            >
              {headline}
            </p>
            <p
              className="text-body-lg mb-8 max-w-xl whitespace-pre-wrap leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {bio}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link href="/projects" className="btn-primary">
                {t.viewProjects}
                <ArrowRight size={15} />
              </Link>
              <Link href="/resume" className="btn-ghost">
                <FileText size={15} aria-hidden="true" />
                {t.resume}
              </Link>
            </div>

            <div className="mt-6">
              <a
                href={`${ORIGOFORM_URL}/services?ref=portfolio`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-body-sm transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="live-dot shrink-0" aria-hidden="true" />
                <span>
                  {t.availablePrefix}{" "}
                  <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                    Origoform
                  </span>
                </span>
                <ArrowUpRight size={13} aria-hidden="true" className="shrink-0" style={{ color: "var(--accent)" }} />
              </a>
            </div>
          </div>

          {/* Desktop editorial portrait frame — sole priority LCP image */}
          <div className="hidden md:flex md:col-span-5 justify-end">
            <div className="relative">
              <div
                className="relative w-72 lg:w-80 aspect-[4/5] rounded-[28px] overflow-hidden border bg-[var(--bg-surface-2)]"
                style={{
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                {profile?.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={lang === "th" ? fullDisplayName : profile.full_name || "Profile Photo"}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 288px, 320px"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center font-serif text-7xl"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {initials}
                  </div>
                )}
              </div>
              {locationText && (
                <p
                  className="mt-3 text-right text-caption"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {locationText}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
