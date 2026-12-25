import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import {
  STUDIO_SERVICES,
  getServiceBySlug,
  getEngagementMeta,
} from "@/lib/studio/data";
import { getPublishedProjects } from "@/lib/supabase/queries";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return STUDIO_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return {
    title: service ? service.title : "Service",
    description: service?.tagline ?? "",
  };
}

export const revalidate = 3600;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "web-development") redirect("/services/business-websites");
  if (slug === "ai-automation" || slug === "software-mvp") redirect("/services");

  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const allProjects = await getPublishedProjects();
  const related = allProjects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className="section-padding">
      <div className="container-main">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-body-sm mb-8 transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          <ArrowLeft size={14} /> Back to Services
        </Link>

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="font-mono text-caption font-medium"
                style={{ color: "var(--accent)" }}
              >
                {service.number}
              </span>
              <span
                className={cn(
                  "badge",
                  service.availability === "Available Now"
                    ? "badge-success"
                    : "badge-default"
                )}
              >
                {service.availability}
              </span>
            </div>
            <h1
              className="font-serif text-display leading-[1.06] mb-5"
              style={{ color: "var(--text-primary)" }}
            >
              {service.title}
            </h1>
            <p
              className="text-body-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.tagline}
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div
              className="rounded-2xl border p-6 md:p-7"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <p className="section-label mb-3">Starting Range</p>
              <p
                className="font-serif text-[1.85rem] leading-tight tabular-nums mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {service.rangeThb}
              </p>
              <p
                className="text-body-sm tabular-nums mb-5"
                style={{ color: "var(--text-tertiary)" }}
              >
                International: {service.rangeUsd}
              </p>
              <div
                className="flex justify-between text-body-sm py-3 border-t border-b mb-6"
                style={{ borderColor: "var(--border)" }}
              >
                <span style={{ color: "var(--text-secondary)" }}>Typical timeline</span>
                <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                  {service.timeline}
                </span>
              </div>
              <Link
                href={`/start?service=${service.slug}`}
                className="btn-primary w-full justify-center"
              >
                Request a Quote
                <ArrowRight size={14} />
              </Link>
              <p
                className="text-caption text-center mt-3"
                style={{ color: "var(--text-tertiary)" }}
              >
                Free 15-min project chat included
              </p>
            </div>
          </aside>
        </div>

        {/* Problem & Approach */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12 border-t border-b mb-16"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <p className="section-label mb-3">The Problem</p>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.problem}
            </p>
          </div>
          <div>
            <p className="section-label mb-3">How Studio Chawin Approaches It</p>
            <p
              className="text-body-lg leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {service.approach}
            </p>
          </div>
        </div>

        {/* Packages */}
        <section className="mb-16">
          <p className="section-label mb-3">Packages</p>
          <h2 className="font-serif text-h2 mb-8" style={{ color: "var(--text-primary)" }}>
            Common starting points.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-2xl border p-7 flex flex-col"
                style={{
                  background: "var(--bg-surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-serif text-h3" style={{ color: "var(--text-primary)" }}>
                    {pkg.name}
                  </h3>
                  <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                    {pkg.timeline}
                  </span>
                </div>
                <p
                  className="text-body-sm font-semibold tabular-nums mb-4"
                  style={{ color: "var(--accent)" }}
                >
                  {pkg.priceThb} · {pkg.priceUsd}
                </p>
                <p
                  className="text-body-sm leading-relaxed mb-5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {pkg.summary}
                </p>
                <ul className="space-y-2 mt-auto">
                  {pkg.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-body-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables + Fit */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">Deliverables</p>
            <ul className="space-y-2.5">
              {service.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">Good Fit If</p>
            <ul className="space-y-2.5">
              {service.goodFit.map((g) => (
                <li
                  key={g}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Check size={14} className="mt-1 shrink-0" style={{ color: "var(--success)" }} />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-2xl border p-6"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border)" }}
          >
            <p className="section-label mb-4">Not the Right Fit If</p>
            <ul className="space-y-2.5">
              {service.notAFit.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Minus size={14} className="mt-1 shrink-0" style={{ color: "var(--text-tertiary)" }} />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related Portfolio Evidence */}
        {related.length > 0 && (
          <section className="pt-14 border-t" style={{ borderColor: "var(--border)" }}>
            <p className="section-label mb-3">Related Engineering Work</p>
            <h2 className="font-serif text-h2 mb-3" style={{ color: "var(--text-primary)" }}>
              Relevant projects from the archive.
            </h2>
            <p className="text-body-sm mb-8" style={{ color: "var(--text-secondary)" }}>
              Each project is labeled honestly by its real origin (personal, competition, academic, hackathon, or program capstone).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((project) => {
                const meta = project.metadata as Record<string, unknown> | null;
                const engagement = getEngagementMeta(meta?.engagement_type);
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group rounded-2xl border overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
                    style={{
                      background: "var(--bg-surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden"
                      style={{ background: "var(--bg-surface-2)" }}
                    >
                      {project.cover_image_url && (
                        <Image
                          src={project.cover_image_url}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      {engagement && (
                        <span
                          className={cn(
                            "badge text-[10px] self-start mb-2.5",
                            engagement.className
                          )}
                        >
                          {engagement.shortLabel}
                        </span>
                      )}
                      <h3
                        className="font-serif text-xl mb-1.5 group-hover:text-[var(--accent)] transition-colors"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-body-sm line-clamp-2"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
