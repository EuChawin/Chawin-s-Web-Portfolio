"use client";

import { useMemo, useState } from "react";
import { Search, Github, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { formatDateRange, getProjectStatusMeta } from "@/lib/utils/format";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedEngagementMeta } from "@/lib/i18n/studio-localized";
import type { Project } from "@/lib/types/database";

const STATUS_FILTER_ORDER = ["all", "completed", "concept", "in_progress"] as const;
const EXCLUDED_TECH_TAGS = new Set(["concept", "completed", "in progress"]);
const DEFAULT_VISIBLE_TAGS = 8;

export function ProjectsList({ initialProjects }: { initialProjects: Project[] }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).projects;
  const tCommon = getTranslations(lang).common;

  const [search, setSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState<string>("all");
  const [activeTag, setActiveTag] = useState<string>("All");
  const [showAllTags, setShowAllTags] = useState(false);

  // Status filter counts
  const statusFilters = useMemo(() => {
    const counts: Record<string, number> = { all: initialProjects.length };
    initialProjects.forEach((p) => {
      counts[p.status] = (counts[p.status] || 0) + 1;
    });
    return STATUS_FILTER_ORDER.filter((s) => s === "all" || (counts[s] || 0) > 0).map((s) => ({
      value: s,
      label:
        s === "all"
          ? t.allStatus
          : tCommon.status[s] || getProjectStatusMeta(s).label,
      count: counts[s] || 0,
    }));
  }, [initialProjects, t.allStatus, tCommon.status]);

  // Extract unique tags & tech_stack sorted by frequency descending (excluding status duplicates)
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    initialProjects.forEach((p) => {
      const uniqueForProject = new Set([...(p.tags || []), ...(p.tech_stack || [])]);
      uniqueForProject.forEach((raw) => {
        const tag = raw.trim();
        if (!tag || EXCLUDED_TECH_TAGS.has(tag.toLowerCase())) return;
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0])))
      .map(([tag]) => tag);
  }, [initialProjects]);

  const visibleTags = useMemo(() => {
    if (showAllTags) return allTags;
    const top = allTags.slice(0, DEFAULT_VISIBLE_TAGS);
    if (activeTag !== "All" && !top.includes(activeTag) && allTags.includes(activeTag)) {
      return [...top, activeTag];
    }
    return top;
  }, [allTags, showAllTags, activeTag]);

  const hiddenTagCount = Math.max(0, allTags.length - DEFAULT_VISIBLE_TAGS);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialProjects.filter((p) => {
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.tagline || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        (p.tags || []).some((tag) => tag.toLowerCase().includes(q)) ||
        (p.tech_stack || []).some((tag) => tag.toLowerCase().includes(q));
      const matchStatus = activeStatus === "all" || p.status === activeStatus;
      const combined = [...(p.tags || []), ...(p.tech_stack || [])];
      const matchTag = activeTag === "All" || combined.includes(activeTag);
      return matchSearch && matchStatus && matchTag;
    });
  }, [initialProjects, search, activeStatus, activeTag]);

  // Prevent orphan card in the 2-column grid by spotlighting the top featured item when odd
  const spotlight =
    filtered.length >= 3 && filtered.length % 2 === 1
      ? filtered.find((p) => p.is_featured) ?? filtered[0]
      : null;
  const gridProjects = spotlight
    ? filtered.filter((p) => p.id !== spotlight.id)
    : filtered;

  return (
    <>
      {/* Search & Filter Toolbar */}
      <Reveal delay={0.2}>
        <div className="flex flex-col gap-4 mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: "var(--text-tertiary)" }}
              />
              <input
                type="text"
                aria-label={t.searchPlaceholder}
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-lg border text-body-sm outline-none transition-all duration-200 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-tertiary)]"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {statusFilters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={activeStatus === f.value}
                  onClick={() => setActiveStatus(f.value)}
                  className={cn(
                    "px-4 py-2 rounded-full text-body-sm font-medium border transition-all duration-200 inline-flex items-center gap-2",
                    activeStatus === f.value
                      ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                      : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
                  )}
                >
                  <span>{f.label}</span>
                  <span className="text-[11px] opacity-70 tabular-nums">{f.count}</span>
                </button>
              ))}
            </div>
          </div>

          {allTags.length > 0 && (
            <div className="flex flex-nowrap overflow-x-auto md:flex-wrap gap-2 pb-1">
              <button
                type="button"
                aria-pressed={activeTag === "All"}
                onClick={() => setActiveTag("All")}
                className={cn(
                  "px-3 min-h-[38px] rounded-full text-caption font-medium border transition-colors whitespace-nowrap shrink-0",
                  activeTag === "All"
                    ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                    : "border-[var(--border)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                )}
              >
                {t.allTech}
              </button>
              {visibleTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                  className={cn(
                    "px-3 min-h-[38px] rounded-full text-caption font-medium border transition-colors whitespace-nowrap shrink-0",
                    activeTag === tag
                      ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                      : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
                  )}
                >
                  {tag}
                </button>
              ))}
              {hiddenTagCount > 0 && (
                <button
                  type="button"
                  aria-expanded={showAllTags}
                  onClick={() => setShowAllTags((prev) => !prev)}
                  className="px-3 min-h-[38px] rounded-full text-caption font-medium border border-dashed transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-tertiary)",
                  }}
                >
                  {showAllTags
                    ? t.showFewer
                    : `${t.moreTagsPrefix}${hiddenTagCount}${t.moreTagsSuffix}`}
                </button>
              )}
            </div>
          )}
        </div>
      </Reveal>

      {/* Spotlight Card (rendered only when grid would have an orphan) */}
      {spotlight && <SpotlightProjectCard project={spotlight} />}

      {/* Balanced 2-Column Editorial Grid */}
      {gridProjects.length > 0 && (
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {gridProjects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectGridCard project={project} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      )}

      {filtered.length === 0 && (
        <Reveal>
          <div
            className="text-center py-24 border border-dashed rounded-2xl"
            style={{ borderColor: "var(--border)" }}
          >
            <p className="text-body-lg mb-3" style={{ color: "var(--text-secondary)" }}>
              {t.empty}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveStatus("all");
                setActiveTag("All");
              }}
              className="btn-text"
            >
              {t.resetFilters}
            </button>
          </div>
        </Reveal>
      )}
    </>
  );
}

function SpotlightProjectCard({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const tCommon = getTranslations(lang).common;
  const statusMeta = getProjectStatusMeta(project.status);
  const statusLabel = tCommon.status[project.status] || statusMeta.label;
  const dateRange = formatDateRange(
    project.start_date,
    project.end_date,
    project.status === "in_progress" && !project.end_date
  );
  const chips = Array.from(
    new Set([...(project.tech_stack || []), ...(project.tags || [])])
  );
  const engagement = getLocalizedEngagementMeta(
    (project.metadata as Record<string, unknown> | null)?.engagement_type,
    lang
  );
  const showStatusBadge =
    !engagement ||
    engagement.shortLabel.toLowerCase() !== statusLabel.toLowerCase();

  return (
    <Reveal delay={0.1} className="mb-8">
      <article
        className="group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[var(--accent)]/40"
        style={{
          background: "var(--bg-surface)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <Link
            href={`/projects/${project.slug}`}
            className="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:min-h-[340px] overflow-hidden block"
            style={{ background: "var(--bg-surface-2)" }}
          >
            {project.cover_image_url ? (
              <Image
                src={project.cover_image_url}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-6xl opacity-20">{project.title.slice(0, 1)}</span>
              </div>
            )}
          </Link>

          <div className="md:col-span-5 p-8 md:p-10 flex flex-col justify-between">
            <Link href={`/projects/${project.slug}`} className="block">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {engagement && (
                  <span className={cn("badge", engagement.className)}>
                    {engagement.shortLabel}
                  </span>
                )}
                {project.is_featured && (
                  <span className="inline-flex items-center gap-1 badge badge-default">
                    <Sparkles size={10} />
                    {tCommon.featured}
                  </span>
                )}
                {showStatusBadge && (
                  <span className={cn("badge", statusMeta.badgeClass)}>
                    {statusLabel}
                  </span>
                )}
              </div>

              {dateRange && (
                <p className="text-caption mb-2" style={{ color: "var(--text-tertiary)" }}>
                  {dateRange}
                </p>
              )}

              <h2
                className="font-serif text-h2 leading-tight mb-3 group-hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h2>
              <p
                className="text-body mb-6 line-clamp-3"
                style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}
              >
                {project.tagline || project.description}
              </p>

              {chips.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {chips.slice(0, 4).map((tChip) => (
                    <span key={tChip} className="tag text-[11px] px-2.5 py-0.5">
                      {tChip}
                    </span>
                  ))}
                </div>
              )}
            </Link>

            <div
              className="flex items-center justify-between pt-5 border-t"
              style={{ borderColor: "var(--border)" }}
            >
              <Link href={`/projects/${project.slug}`} className="btn-text">
                {tCommon.readCaseStudy}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <ProjectActionLinks project={project} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectGridCard({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const tCommon = getTranslations(lang).common;
  const statusMeta = getProjectStatusMeta(project.status);
  const statusLabel = tCommon.status[project.status] || statusMeta.label;
  const dateRange = formatDateRange(
    project.start_date,
    project.end_date,
    project.status === "in_progress" && !project.end_date
  );
  const chips = Array.from(
    new Set([...(project.tech_stack || []), ...(project.tags || [])])
  );
  const engagement = getLocalizedEngagementMeta(
    (project.metadata as Record<string, unknown> | null)?.engagement_type,
    lang
  );
  const showStatusBadge =
    !engagement ||
    engagement.shortLabel.toLowerCase() !== statusLabel.toLowerCase();

  return (
    <article
      className="group rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--accent)]/40 h-full flex flex-col"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <Link href={`/projects/${project.slug}`} className="flex flex-col flex-1">
        <div
          className="relative w-full aspect-[16/10] overflow-hidden"
          style={{ background: "var(--bg-surface-2)" }}
        >
          {project.cover_image_url ? (
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-5xl opacity-20">
                {project.title.slice(0, 1)}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 md:p-7 flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            {dateRange ? (
              <p className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                {dateRange}
              </p>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-1.5 flex-wrap">
              {engagement && (
                <span className={cn("badge text-[10px]", engagement.className)}>
                  {engagement.shortLabel}
                </span>
              )}
              {showStatusBadge && (
                <span className={cn("badge text-[10px]", statusMeta.badgeClass)}>
                  {statusLabel}
                </span>
              )}
            </div>
          </div>
          <h2
            className="font-serif text-h3 leading-snug mb-2 group-hover:text-[var(--accent)] transition-colors"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h2>
          <p
            className="text-body-sm mb-5 line-clamp-2 flex-1"
            style={{ color: "var(--text-secondary)", lineHeight: "1.65" }}
          >
            {project.tagline || project.description}
          </p>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {chips.slice(0, 4).map((tChip) => (
                <span key={tChip} className="tag text-[11px] px-2.5 py-0.5">
                  {tChip}
                </span>
              ))}
              {chips.length > 4 && (
                <span className="tag text-[11px] px-2.5 py-0.5">
                  +{chips.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>

      <div
        className="flex items-center justify-between px-6 md:px-7 py-4 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <Link href={`/projects/${project.slug}`} className="btn-text text-[13px]">
          {tCommon.readCaseStudy}
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        <ProjectActionLinks project={project} />
      </div>
    </article>
  );
}

function ProjectActionLinks({ project }: { project: Project }) {
  if (!project.repo_url && !project.demo_url) return null;
  return (
    <div className="flex items-center gap-1.5">
      {project.repo_url && (
        <a
          href={project.repo_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="flex items-center justify-center w-10 h-10 rounded-md transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <Github size={15} aria-hidden="true" />
        </a>
      )}
      {project.demo_url && (
        <a
          href={project.demo_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live demo`}
          className="flex items-center justify-center w-10 h-10 rounded-md transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
