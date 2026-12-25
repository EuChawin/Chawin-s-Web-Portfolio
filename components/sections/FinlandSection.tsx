"use client";

import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function FinlandSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.finland;

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{
        background: "var(--bg-surface)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {/* Subtle gradient orb (light mode only to prevent dark-mode banding) */}
      <div
        className="dark:hidden absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="container-main relative">
        <Reveal>
          <p className="section-label mb-4">{t.label}</p>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            className="font-serif text-h1 mb-6 max-w-2xl"
            style={{ color: "var(--text-primary)" }}
          >
            {t.headline}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4 max-w-prose mb-12">
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              {t.p1}
            </p>
            <p
              className="text-body-lg"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              {t.p2}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div
            className="relative w-full h-[340px] md:h-[460px] rounded-2xl overflow-hidden shadow-md"
            style={{ border: "1px solid var(--border)" }}
          >
            <Image
              src="/images/finland/aalto-finland.jpg"
              alt="ODOS Program at Aalto University, Finland"
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />

            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.22) 45%, transparent 100%)",
              }}
            />

            <div className="absolute bottom-7 left-7 md:bottom-10 md:left-10 z-10">
              <h3 className="font-serif text-3xl md:text-4xl text-white">
                {t.captionTitle}
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-white/85">
                {t.captionSub}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
