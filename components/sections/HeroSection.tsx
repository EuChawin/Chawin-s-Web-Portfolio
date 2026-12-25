"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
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
    <section className="md:min-h-[85vh] flex items-center pt-10 pb-16 md:py-20">
      <div className="container-main w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Text side */}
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
                    priority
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
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="section-label mb-1.5 md:mb-4"
                >
                  {t.label}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`font-serif text-[2.75rem] sm:text-[3.5rem] md:text-display md:mb-5 ${
                    lang === "th"
                      ? "leading-[1.2] md:leading-[1.15]"
                      : "leading-[1.02] md:leading-none"
                  }`}
                  style={{ color: "var(--text-primary)" }}
                >
                  {firstName}
                  <br />
                  {lastName}
                </motion.h1>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-body-lg font-medium mb-2.5"
              style={{ color: "var(--text-primary)" }}
            >
              {headline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-body-lg mb-9 max-w-xl whitespace-pre-wrap leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link href="/projects" className="btn-primary">
                {t.viewProjects}
                <ArrowRight size={15} />
              </Link>
              <Link href="/resume" className="btn-ghost">
                <Download size={15} />
                {t.resume}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 text-body-sm transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="live-dot shrink-0" />
                <span>
                  {t.availablePrefix}{" "}
                  <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                    Studio Chawin
                  </span>
                </span>
                <ArrowRight size={13} className="shrink-0" style={{ color: "var(--accent)" }} />
              </Link>
            </motion.div>
          </div>

          {/* Desktop editorial portrait frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex md:col-span-5 justify-end"
          >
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
                <div
                  className="mt-4 flex items-center justify-end gap-2 text-caption"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  <span className="live-dot" />
                  <span>{locationText}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="hidden md:flex justify-center mt-16"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="section-label">{t.scrollExplore}</p>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-8"
              style={{ background: "var(--border)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
