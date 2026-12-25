"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/studio/data";

const PRINCIPLES = [
  {
    label: "Direct Access",
    detail: "Work directly with the founder and engineer building your product.",
  },
  {
    label: "Fixed-Scope Clarity",
    detail: "Written deliverables, milestones, and honest cost ranges before you commit.",
  },
  {
    label: "Full Ownership",
    detail: "Your repository, hosting, domain, and API keys stay 100% in your hands.",
  },
];

export function StudioHero() {
  return (
    <section className="pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="container-main">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border mb-8"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border)",
            }}
          >
            <span className="live-dot" />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.1em] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {STUDIO_CONFIG.name} · Bangkok & Worldwide
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[2.75rem] leading-[1.06] sm:text-[3.75rem] md:text-[4.65rem] md:leading-[1.04] tracking-[-0.025em] mb-7"
            style={{ color: "var(--text-primary)" }}
          >
            Practical web software and AI systems, built directly with the{" "}
            <span className="italic" style={{ color: "var(--accent)" }}>
              engineer.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg md:text-[1.2rem] max-w-2xl leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)" }}
          >
            A founder-led digital technology studio helping founders, startups, and small businesses launch fast Next.js websites, automate repetitive workflows, and ship database-backed web apps—without agency bloat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <Link href="/start" className="btn-primary">
              Start a Project
              <ArrowRight size={15} />
            </Link>
            <Link href="/services" className="btn-ghost">
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Studio Principles Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 pt-10 border-t md:divide-x"
          style={{ borderColor: "var(--border)" }}
        >
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.label}
              className="md:px-8 md:first:pl-0 md:last:pr-0 flex items-start gap-3"
              style={{ borderColor: "var(--border)" }}
            >
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0"
                style={{ color: idx === 0 ? "var(--accent)" : "var(--text-tertiary)" }}
              />
              <div>
                <p
                  className="text-body-sm font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-body-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
