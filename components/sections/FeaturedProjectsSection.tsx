"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { formatDateRange, getProjectStatusMeta } from "@/lib/utils/format";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedEngagementMeta } from "@/lib/i18n/studio-localized";
import type { Project } from "@/lib/types/database";

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).home.featuredProjects;

  return (
    <section className="section-padding" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="container-main">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <Reveal>
              <p className="section-label mb-3">{t.label}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-serif text-h1" style={{ color: "var(--text-primary)" }}>
                {t.headline}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/projects" className="btn-text hidden md:inline-flex">
              {t.viewAll}
              <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        {/* Project cards */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
          {projects.length === 0 && (
            <div className="col-span-full py-12 text-center text-[var(--text-tertiary)] italic border border-dashed border-[var(--border)] rounded-xl">
              {t.empty}
            </div>
          )}
        </StaggerChildren>

        {/* Mobile CTA */}
        <Reveal delay={0.3}>
          <div className="mt-10 md:hidden">
            <Link href="/projects" className="btn-ghost w-full justify-center">
              {t.viewAllMobile}
              <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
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
          {/* Clean, unobstructed image frame */}
          <div
            className="relative w-full aspect-[16/10] overflow-hidden"
            style={{ background: "var(--bg-surface-2)" }}
          >
            {project.cover_image_url ? (
              <Image
                src={project.cover_image_url}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-4xl opacity-20">
                  {project.title.slice(0, 1)}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-1">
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
          <h3
            className="font-serif text-[1.45rem] leading-snug mb-2 transition-colors duration-150 group-hover:text-[var(--accent)]"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
          <p
            className="text-body-sm mb-4 line-clamp-2 flex-1"
            style={{ color: "var(--text-secondary)", lineHeight: "1.65" }}
          >
            {project.tagline || project.description}
          </p>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
              {chips.slice(0, 3).map((chip) => (
                <span key={chip} className="tag text-[11px] px-2.5 py-0.5">
                  {chip}
                </span>
              ))}
              {chips.length > 3 && (
                <span className="tag text-[11px] px-2.5 py-0.5">
                  +{chips.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* Footer row (sibling anchors, no nested <a>!) */}
      <div
        className="flex items-center justify-between gap-2 px-6 py-4 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <Link
          href={`/projects/${project.slug}`}
          className="btn-text text-[13px] whitespace-nowrap shrink-0 group/link"
        >
          {tCommon.caseStudy}
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
        {(project.repo_url || project.demo_url) && (
          <div className="flex items-center gap-1 shrink-0">
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="flex items-center justify-center w-8 h-8 rounded-md transition-colors duration-150 hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                style={{ color: "var(--text-tertiary)" }}
              >
                <Github size={14} />
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="flex items-center justify-center w-8 h-8 rounded-md transition-colors duration-150 hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                style={{ color: "var(--text-tertiary)" }}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
