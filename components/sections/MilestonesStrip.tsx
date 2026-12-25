"use client";

import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import type { Profile } from "@/lib/types/database";

interface Milestone {
  numericValue: number;
  suffix: string;
  label: string;
  decimals: number;
}

function buildMilestones(
  profile: Profile | null,
  labels: { gpa: string; ielts: string; certs: string; projects: string }
): Milestone[] {
  const meta = (profile?.metadata as Record<string, unknown> | null) ?? {};
  const parseNum = (v: unknown, fallback: number) => {
    const n = parseFloat(String(v ?? ""));
    return Number.isNaN(n) ? fallback : n;
  };

  const gpa = parseNum(profile?.gpa, 4.0);
  const ielts = parseNum(meta["ielts_score"], 7.0);
  const certs = parseNum(meta["certifications_count"], 10);
  const projects = parseNum(meta["projects_count"], 6);

  return [
    { numericValue: gpa, suffix: "", label: labels.gpa, decimals: 1 },
    { numericValue: ielts, suffix: "", label: labels.ielts, decimals: 1 },
    { numericValue: certs, suffix: "+", label: labels.certs, decimals: 0 },
    { numericValue: projects, suffix: "+", label: labels.projects, decimals: 0 },
  ];
}

function CountUp({
  target,
  suffix,
  decimals = 0,
}: {
  target: number;
  suffix: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const duration = 550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutCubic for snappy editorial settle
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    setCount(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function MilestonesStrip({ profile }: { profile: Profile | null }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.milestones;
  const milestones = buildMilestones(profile, t);

  return (
    <section
      className="py-16 md:py-20"
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container-main">
        <Reveal className="mb-10">
          <p className="section-label">{t.label}</p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-8 md:gap-0 md:divide-x divide-[var(--border)]">
          {milestones.map((m, i) => (
            <Reveal
              key={m.label}
              delay={i * 0.05}
              className="md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex flex-col">
                <span
                  className="font-serif text-display leading-none mb-2 tabular-nums"
                  style={{ color: "var(--text-primary)" }}
                >
                  <CountUp
                    target={m.numericValue}
                    suffix={m.suffix}
                    decimals={m.decimals}
                  />
                </span>
                <span className="section-label">{m.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
