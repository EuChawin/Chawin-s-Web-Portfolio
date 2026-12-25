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

const typeStyleClasses: Record<string, { text: string; dot: string }> = {
  education: {
    text: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-700 border-blue-700 dark:bg-blue-400 dark:border-blue-400",
  },
  work: {
    text: "text-emerald-800 dark:text-emerald-400",
    dot: "bg-emerald-800 border-emerald-800 dark:bg-emerald-400 dark:border-emerald-400",
  },
  project: {
    text: "text-amber-800 dark:text-amber-400",
    dot: "bg-amber-800 border-amber-800 dark:bg-amber-400 dark:border-amber-400",
  },
  life: {
    text: "text-sky-800 dark:text-sky-400",
    dot: "bg-sky-800 border-sky-800 dark:bg-sky-400 dark:border-sky-400",
  },
  award: {
    text: "text-amber-800 dark:text-amber-300",
    dot: "bg-amber-700 border-amber-700 dark:bg-amber-300 dark:border-amber-300",
  },
  travel: {
    text: "text-teal-800 dark:text-teal-400",
    dot: "bg-teal-800 border-teal-800 dark:bg-teal-400 dark:border-teal-400",
  },
  certification: {
    text: "text-violet-700 dark:text-violet-400",
    dot: "bg-violet-700 border-violet-700 dark:bg-violet-400 dark:border-violet-400",
  },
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
            <div
              className="flex flex-wrap gap-2 mb-14"
              role="group"
              aria-label={t.label}
            >
              {visibleFilters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={activeFilter === f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={cn(
                    "px-4 min-h-[40px] rounded-full text-body-sm font-medium transition-all duration-200 border",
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

          <div className="flex flex-col">
            {filtered.map((item) => {
              const isExpanded = expanded === item.id;
              const stylePair = typeStyleClasses[item.type] || {
                text: "text-[var(--text-secondary)]",
                dot: "bg-[var(--text-tertiary)] border-[var(--text-tertiary)]",
              };
              const hasDetails = Boolean(item.description?.trim());
              const dateLabel = formatDateRange(
                item.start_date,
                item.end_date,
                item.is_current
              );

              const itemHeader = (
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <span
                      className={cn(
                        "text-caption uppercase tracking-widest font-medium",
                        stylePair.text
                      )}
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
                        <span
                          className="inline-flex items-center gap-1"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          <MapPin size={12} aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </p>
                  )}
                </div>
              );

              return (
                <div
                  key={item.id}
                  className="relative pl-9 md:pl-12 pb-10 last:pb-0"
                >
                  <div
                    className={cn(
                      "absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center",
                      stylePair.dot
                    )}
                    aria-hidden="true"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-[#10100F]" />
                  </div>

                  {hasDetails ? (
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : item.id)}
                      className="w-full text-left group flex items-start justify-between gap-4 rounded-lg cursor-pointer"
                      aria-expanded={isExpanded}
                      aria-controls={`timeline-panel-${item.id}`}
                    >
                      {itemHeader}
                      <span
                        className={cn(
                          "mt-2 p-1.5 rounded-full transition-all duration-200 flex-shrink-0",
                          "text-[var(--text-tertiary)] group-hover:text-[var(--accent)] group-hover:bg-[var(--bg-surface-2)]",
                          isExpanded && "rotate-180 text-[var(--accent)]"
                        )}
                      >
                        <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <div className="w-full text-left">{itemHeader}</div>
                  )}

                  <AnimatePresence>
                    {isExpanded && hasDetails && (
                      <motion.div
                        id={`timeline-panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
                </div>
              );
            })}

            {filtered.length === 0 && (
              <div className="py-8 text-center text-[var(--text-tertiary)] italic">
                {t.empty}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
