import { ArrowLeft, ArrowRight, Github, ExternalLink, Calendar, FileText } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getPublishedProjects } from "@/lib/supabase/queries";
import { formatDateRange, getProjectStatusMeta } from "@/lib/utils/format";
import { getEngagementMeta } from "@/lib/studio/data";
import { sanitizeUrl } from "@/lib/security/validation";
import { cn } from "@/lib/utils";
import type { ProjectSection, ProjectMetric, ProjectFigure } from "@/lib/types/database";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://euchawin.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  const url = `${siteUrl}/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.tagline || project.description || "",
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.tagline || project.description || "",
      images: project.cover_image_url ? [{ url: project.cover_image_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline || project.description || "",
    },
  };
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const safeRepoUrl = sanitizeUrl(project.repo_url);
  const safeDemoUrl = sanitizeUrl(project.demo_url);
  const safeCaseStudyUrl = sanitizeUrl(project.case_study_url);

  const statusMeta = getProjectStatusMeta(project.status);
  const dateRange = formatDateRange(
    project.start_date,
    project.end_date,
    project.status === "in_progress" && !project.end_date
  );
  const techChips = Array.from(
    new Set([...(project.tech_stack || []), ...(project.tags || [])])
  );

  const meta = project.metadata as {
    sections?: ProjectSection[];
    metrics?: ProjectMetric[];
    figures?: ProjectFigure[];
    engagement_type?: string;
  } | null;
  const engagement = getEngagementMeta(meta?.engagement_type);
  const sections: ProjectSection[] = meta?.sections || [];
  const metrics: ProjectMetric[] = meta?.metrics || [];
  const figures: ProjectFigure[] = meta?.figures || [];
  const visibleSections = sections
    .filter((s) => s.visible && s.content?.trim().length > 0)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="section-padding">
      <div className="container-main">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-body-sm mb-8 transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <ArrowLeft size={14} /> Back to Projects
        </Link>

        {/* Header above the fold (title, tagline, metadata) */}
        <header className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            {engagement && (
              <span className={cn("badge", engagement.className)}>
                {engagement.label}
              </span>
            )}
            <span className={cn("badge", statusMeta.badgeClass)}>
              {statusMeta.label}
            </span>
            {project.is_featured && (
              <span className="badge badge-default">Featured</span>
            )}
            {dateRange && (
              <span
                className="inline-flex items-center gap-1.5 text-caption ml-1"
                style={{ color: "var(--text-tertiary)" }}
              >
                <Calendar size={12} />
                {dateRange}
              </span>
            )}
          </div>

          <h1
            className="font-serif text-display md:text-[3.75rem] leading-[1.06] mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h1>

          {project.tagline && (
            <p
              className="text-body-lg font-medium mb-4"
              style={{ color: "var(--accent)" }}
            >
              {project.tagline}
            </p>
          )}

          {project.description && (
            <p
              className="text-body-lg max-w-prose"
              style={{ color: "var(--text-secondary)", lineHeight: "1.75" }}
            >
              {project.description}
            </p>
          )}
        </header>

        {/* Hero Cover */}
        <div
          className={cn(
            "relative w-full aspect-[16/9] max-h-[500px] rounded-2xl overflow-hidden shadow-md flex items-center justify-center",
            metrics.length > 0 ? "mb-8" : "mb-14"
          )}
          style={{
            background: "var(--bg-surface-2)",
            border: "1px solid var(--border)",
          }}
        >
          {project.cover_image_url ? (
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          ) : (
            <span className="font-serif text-8xl opacity-15">
              {project.title.slice(0, 1)}
            </span>
          )}
        </div>

        {/* Optional Key Metrics Strip */}
        {metrics.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {metrics.map((m, idx) => (
              <div
                key={`${m.label}-${idx}`}
                className="rounded-2xl border p-5 flex flex-col justify-between"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <p
                  className="text-caption uppercase tracking-wider font-medium mb-2"
                  style={{ color: "var(--accent)" }}
                >
                  {m.label}
                </p>
                <p
                  className="font-serif text-2xl md:text-[1.75rem] leading-tight tabular-nums"
                  style={{ color: "var(--text-primary)" }}
                >
                  {m.value}
                </p>
                {m.note && (
                  <p
                    className="text-caption mt-2 leading-snug"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {m.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Body + Sticky Sidebar (no opacity-0 gating on reading prose!) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-8">
            {visibleSections.map((section, idx) => (
              <section
                key={`${section.title}-${idx}`}
                className={cn(
                  "pb-10",
                  idx > 0 ? "pt-10 border-t" : ""
                )}
                style={{ borderColor: "var(--border)" }}
              >
                <p
                  className="font-mono text-caption font-medium mb-2.5"
                  style={{ color: "var(--accent)" }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h2
                  className="font-serif text-h2 mb-4"
                  style={{ color: "var(--text-primary)" }}
                >
                  {section.title}
                </h2>
                <div className="prose-portfolio max-w-prose">
                  {section.content.split("\n\n").map((para, i) => {
                    if (para.trim().startsWith("- ")) {
                      const items = para
                        .split("\n")
                        .filter((l) => l.trim().startsWith("- "))
                        .map((l) => l.trim().substring(2));
                      return (
                        <ul
                          key={i}
                          className="list-disc pl-5 mb-5 text-body space-y-2"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {items.map((item, j) => (
                            <li key={j} className="leading-relaxed">
                              {item}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p
                        key={i}
                        className="mb-5 text-body last:mb-0"
                        style={{ color: "var(--text-secondary)", lineHeight: "1.8" }}
                      >
                        {para}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}

            {figures.length > 0 && (
              <section
                className={cn(
                  "pb-10",
                  visibleSections.length > 0 ? "pt-10 border-t" : ""
                )}
                style={{ borderColor: "var(--border)" }}
              >
                <p
                  className="font-mono text-caption font-medium mb-2.5"
                  style={{ color: "var(--accent)" }}
                >
                  {String(visibleSections.length + 1).padStart(2, "0")}
                </p>
                <h2
                  className="font-serif text-h2 mb-6"
                  style={{ color: "var(--text-primary)" }}
                >
                  Analysis & Visual Evidence
                </h2>
                <div className="space-y-8">
                  {figures.map((fig, idx) => (
                    <figure
                      key={`${fig.url}-${idx}`}
                      className="rounded-2xl border overflow-hidden"
                      style={{
                        background: "var(--bg-surface)",
                        borderColor: "var(--border)",
                        boxShadow: "var(--shadow-sm)",
                      }}
                    >
                      <div className="bg-white p-3 sm:p-4">
                        <Image
                          src={fig.url}
                          alt={fig.alt}
                          width={1400}
                          height={800}
                          className="w-full h-auto rounded-lg"
                          sizes="(max-width: 768px) 100vw, 66vw"
                        />
                      </div>
                      <figcaption
                        className="px-5 py-4 text-body-sm leading-relaxed border-t"
                        style={{
                          color: "var(--text-secondary)",
                          borderColor: "var(--border)",
                        }}
                      >
                        {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className="md:col-span-4 md:self-start md:sticky md:top-24">
            <div
              className="rounded-2xl border p-6 md:p-7 shadow-sm"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
              }}
            >
              <p className="section-label mb-5">Project Details</p>
              <div className="flex flex-col gap-5 mb-6">
                <div>
                  <p
                    className="text-caption uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    Status
                  </p>
                  <span className={cn("badge", statusMeta.badgeClass)}>
                    {statusMeta.label}
                  </span>
                </div>

                {dateRange && (
                  <div>
                    <p
                      className="text-caption uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      Timeline
                    </p>
                    <div
                      className="flex items-center gap-2 text-body-sm font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <Calendar size={14} style={{ color: "var(--text-tertiary)" }} />
                      {dateRange}
                    </div>
                  </div>
                )}

                {techChips.length > 0 && (
                  <div>
                    <p
                      className="text-caption uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      Technologies & Tags
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {techChips.map((t) => (
                        <span key={t} className="tag text-[12px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {(safeRepoUrl || safeDemoUrl || safeCaseStudyUrl) && (
                <>
                  <div className="divider mb-6" />
                  <div className="flex flex-col gap-3">
                    {safeRepoUrl && (
                      <a
                        href={safeRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost w-full justify-center whitespace-nowrap"
                      >
                        <Github size={14} /> GitHub Repo
                      </a>
                    )}
                    {safeCaseStudyUrl && (
                      <a
                        href={safeCaseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost w-full justify-center whitespace-nowrap"
                      >
                        <FileText size={14} /> Presentation Deck
                      </a>
                    )}
                    {safeDemoUrl && (
                      <a
                        href={safeDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full justify-center whitespace-nowrap"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>

        {/* Subtle Studio Chawin Cross-Link */}
        <div
          className="mt-16 rounded-2xl border p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <p className="section-label mb-1">Studio Chawin</p>
            <p className="text-body-sm" style={{ color: "var(--text-secondary)" }}>
              Need a custom website, landing page, or technical prototype built directly by Chawin Phaikeaw?
            </p>
          </div>
          <Link href="/studio" className="btn-ghost whitespace-nowrap shrink-0">
            Visit Studio Chawin
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
