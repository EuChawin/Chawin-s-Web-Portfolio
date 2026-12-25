"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import type { TimelineItem } from "@/lib/types/database";
import { cn } from "@/lib/utils";
import { formatDateRange } from "@/lib/utils/format";

const typeLabels: Record<string, string> = {
  education: "Education",
  work: "Work",
  project: "Project",
  life: "Life",
  award: "Award",
  travel: "Travel",
  certification: "Certification",
};

const typeColors: Record<string, string> = {
  education: "#3B5BDB",
  work: "#2D6A4F",
  project: "#B45309",
  life: "#0EA5E9",
  award: "#D97706",
  travel: "#059669",
  certification: "#6741D9",
};

const orderedFilters = [
  { label: "All", value: "all" },
  { label: "Education", value: "education" },
  { label: "Work", value: "work" },
  { label: "Projects", value: "project" },
  { label: "Life", value: "life" },
  { label: "Awards", value: "award" },
  { label: "Travel", value: "travel" },
  { label: "Certifications", value: "certification" },
];

export function TimelineSection({ items }: { items: TimelineItem[] }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.timeline;
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const visibleFilters = useMemo(() => {
    const present = new Set(items.map((i) => i.type));
    return orderedFilters
      .filter((f) => f.value === "all" || present.has(f.value as TimelineItem["type"]))
      .map((f) => ({ value: f.value, label: t.filterLabels[f.value] || f.label }));
  }, [items, t.filterLabels]);

  const filtered = items.filter(
    (item) => activeFilter === "all" || item.type === activeFilter
  );

  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="container-main">
        <Reveal>
          <p className="section-label mb-3">{t.label}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-h1 mb-10" style={{ color: "var(--text-primary)" }}>
            {t.headline}
          </h2>
        </Reveal>

        {visibleFilters.length > 1 && (
          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-2 mb-14">
              {visibleFilters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-body-sm font-medium transition-all duration-200 border",
                    activeFilter === f.value
                      ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                      : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        <div className="relative">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px"
            style={{ background: "var(--border)" }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col"
            >
              {filtered.map((item, i) => {
                const isExpanded = expanded === item.id;
                const color = typeColors[item.type] || "#9E9B96";
                const hasDetails = Boolean(item.description?.trim());
                const dateLabel = formatDateRange(
                  item.start_date,
                  item.end_date,
                  item.is_current
                );

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative pl-9 md:pl-12 pb-10 last:pb-0"
                  >
                    <div
                      className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: color,
                        background: color,
                      }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>

                    <button
                      type="button"
                      onClick={() => hasDetails && setExpanded(isExpanded ? null : item.id)}
                      className={cn(
                        "w-full text-left group flex items-start justify-between gap-4 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]",
                        hasDetails ? "cursor-pointer" : "cursor-default"
                      )}
                      aria-expanded={hasDetails ? isExpanded : undefined}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                          <span
                            className="text-caption uppercase tracking-widest font-medium"
                            style={{ color }}
                          >
                            {t.types[item.type] || typeLabels[item.type] || item.type}
                          </span>
                          {dateLabel && (
                            <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                              {dateLabel}
                            </span>
                          )}
                        </div>
                        <h3
                          className={cn(
                            "font-medium text-body-lg transition-colors duration-150",
                            hasDetails && "group-hover:text-[var(--accent)]"
                          )}
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.title}
                        </h3>
                        {(item.organization || item.location) && (
                          <p
                            className="text-body-sm mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {item.organization && <span>{item.organization}</span>}
                            {item.organization && item.location && (
                              <span style={{ color: "var(--text-tertiary)" }}>·</span>
                            )}
                            {item.location && (
                              <span className="inline-flex items-center gap-1" style={{ color: "var(--text-tertiary)" }}>
                                <MapPin size={12} />
                                {item.location}
                              </span>
                            )}
                          </p>
                        )}
                      </div>

                      {hasDetails && (
                        <span
                          className={cn(
                            "mt-2 p-1.5 rounded-full transition-all duration-200 flex-shrink-0",
                            "text-[var(--text-tertiary)] group-hover:text-[var(--accent)] group-hover:bg-[var(--bg-surface-2)]",
                            isExpanded && "rotate-180 text-[var(--accent)]"
                          )}
                        >
                          <ChevronDown size={16} />
                        </span>
                      )}
                    </button>

                    <AnimatePresence>
                      {isExpanded && hasDetails && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-3 overflow-hidden"
                        >
                          <div className="space-y-2 max-w-prose">
                            {(item.description || "")
                              .split(/\n+/)
                              .map((line) => line.replace(/^[•\-*]\s*/, "").trim())
                              .filter(Boolean)
                              .map((line, idx) => (
                                <p
                                  key={idx}
                                  className="text-body leading-relaxed"
                                  style={{ color: "var(--text-secondary)" }}
                                >
                                  {line}
                                </p>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              {filtered.length === 0 && (
                <div className="py-8 text-center text-[var(--text-tertiary)] italic">
                  {t.empty}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
