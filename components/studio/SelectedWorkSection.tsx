"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedEngagementMeta } from "@/lib/i18n/studio-localized";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types/database";

const CURATED_SLUGS = [
  "clearloop",
  "telecom-predictive-retention",
  "home-credit-default-risk",
  "weathera",
];

export function SelectedWorkSection({ projects }: { projects: Project[] }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).studio.selectedWork;
  const tCommon = getTranslations(lang).common;
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const curated = CURATED_SLUGS.map((s) => bySlug.get(s)).filter(
    (p): p is Project => Boolean(p)
  );
  const displayProjects = curated.length >= 2 ? curated : projects.slice(0, 4);

  return (
    <section
      className="section-padding border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <p className="section-label mb-3">{t.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                className="font-serif text-h1 leading-tight mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                {t.headline}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p
                className="text-body-sm md:text-body leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {t.subtitle}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <Link href="/projects" className="btn-text shrink-0">
              {t.viewAllPrefix}
              {projects.length}
              {t.viewAllSuffix}
              <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {displayProjects.map((project) => {
            const meta = project.metadata as Record<string, unknown> | null;
            const engagement = getLocalizedEngagementMeta(meta?.engagement_type, lang);
            const chips = Array.from(
              new Set([...(project.tech_stack || []).slice(0, 3)])
            );

            return (
              <StaggerItem key={project.id}>
                <article
                  className="group rounded-2xl border overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--accent)]/40"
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
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {engagement && (
                          <span className={cn("badge text-[10px]", engagement.className)}>
                            {engagement.label}
                          </span>
                        )}
                      </div>
                      <h3
                        className="font-serif text-h3 leading-snug mb-2 group-hover:text-[var(--accent)] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-body-sm mb-5 line-clamp-2 flex-1"
                        style={{ color: "var(--text-secondary)", lineHeight: "1.65" }}
                      >
                        {project.tagline || project.description}
                      </p>

                      {chips.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-auto">
                          {chips.map((tChip) => (
                            <span key={tChip} className="tag text-[11px] px-2.5 py-0.5">
                              {tChip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>

                  <div
                    className="flex items-center justify-between px-6 md:px-7 py-4 border-t"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-text text-[13px]"
                    >
                      {tCommon.readCaseStudy}
                      <ArrowRight
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                    {(project.repo_url || project.demo_url) && (
                      <div className="flex items-center gap-1.5">
                        {project.repo_url && (
                          <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`}
                            className="flex items-center justify-center w-8 h-8 rounded-md transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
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
                            className="flex items-center justify-center w-8 h-8 rounded-md transition-colors hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
