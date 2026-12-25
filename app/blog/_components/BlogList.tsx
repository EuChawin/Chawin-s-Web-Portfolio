"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/lib/types/database";

function formatDate(d: string, lang: "en" | "th") {
  return new Date(d).toLocaleDateString(lang === "th" ? "th-TH" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogList({ initialPosts }: { initialPosts: BlogPost[] }) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).blog;
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    initialPosts.forEach((p) => {
      if (p.category) {
        map.set(p.category, (map.get(p.category) || 0) + 1);
      }
    });
    const ordered = Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    return [
      { key: "All", label: t.all, count: initialPosts.length },
      ...ordered.map(([key, count]) => ({ key, label: key, count })),
    ];
  }, [initialPosts, t.all]);

  const showFeatured = activeCategory === "All";
  const featured = showFeatured ? initialPosts.find((p) => p.is_featured) : undefined;
  const gridPosts = useMemo(() => {
    if (showFeatured) {
      return initialPosts.filter((p) => p.id !== featured?.id);
    }
    return initialPosts.filter((p) => p.category === activeCategory);
  }, [initialPosts, showFeatured, featured, activeCategory]);

  const gridColsClass =
    gridPosts.length === 3
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      : "grid grid-cols-1 md:grid-cols-2 gap-6";

  return (
    <>
      {/* Featured post */}
      {featured && (
        <Reveal delay={0.2} className="mb-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="group block rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div
                className="relative h-56 md:h-auto flex items-center justify-center overflow-hidden"
                style={{ background: "var(--bg-surface-2)", minHeight: "280px" }}
              >
                {featured.cover_image_url ? (
                  <Image
                    src={featured.cover_image_url}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-6xl opacity-20" aria-hidden="true">✍</span>
                )}
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="badge badge-accent">{t.featured}</span>
                  {featured.category && (
                    <span className="badge badge-default">{featured.category}</span>
                  )}
                </div>
                <h2
                  className="font-serif text-h2 mb-3 group-hover:text-[var(--accent)] transition-colors"
                  style={{ color: "var(--text-primary)" }}
                >
                  {featured.title}
                </h2>
                <p
                  className="text-body mb-5 line-clamp-3"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}
                >
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4">
                  <span
                    className="flex items-center gap-1.5 text-caption"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <Clock size={12} /> {featured.reading_time_minutes} {t.minRead}
                  </span>
                  <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                    {featured.published_at ? formatDate(featured.published_at, lang) : ""}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>
      )}

      {/* Interactive category filter */}
      {categories.length > 2 && (
        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(({ key, label, count }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeCategory === key}
                onClick={() => setActiveCategory(key)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-body-sm font-medium border transition-all duration-200 inline-flex items-center gap-2",
                  activeCategory === key
                    ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                    : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
                )}
              >
                <span>{label}</span>
                <span className="text-[11px] opacity-70 tabular-nums">{count}</span>
              </button>
            ))}
          </div>
        </Reveal>
      )}

      {/* Post grid */}
      <StaggerChildren key={activeCategory} className={gridColsClass}>
        {gridPosts.map((post) => (
          <StaggerItem key={post.id}>
            <Link
              href={`/blog/${post.slug}`}
              className="group rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 h-full hover:shadow-md hover:shadow-black/5 flex flex-col"
              style={{
                background: "var(--bg-surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div
                className="relative h-48 flex items-center justify-center overflow-hidden"
                style={{ background: "var(--bg-surface-2)" }}
              >
                {post.cover_image_url ? (
                  <Image
                    src={post.cover_image_url}
                    alt={post.title}
                    fill
                    sizes={
                      gridPosts.length === 3
                        ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-4xl opacity-20" aria-hidden="true">✍</span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  {post.category && <span className="badge badge-default">{post.category}</span>}
                  <span
                    className="flex items-center gap-1 text-caption"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    <Clock size={11} /> {post.reading_time_minutes} {t.min}
                  </span>
                </div>
                <h2
                  className="font-serif text-h3 mb-2 group-hover:text-[var(--accent)] transition-colors"
                  style={{ color: "var(--text-primary)" }}
                >
                  {post.title}
                </h2>
                <p
                  className="text-body-sm mb-4 line-clamp-3"
                  style={{ color: "var(--text-secondary)", lineHeight: "1.65" }}
                >
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border)]">
                  <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
                    {post.published_at ? formatDate(post.published_at, lang) : ""}
                  </span>
                  <span className="btn-text text-[13px]">
                    {t.read} <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
        {initialPosts.length === 0 && (
          <div className="col-span-full py-16 text-center text-[var(--text-tertiary)] italic border border-dashed border-[var(--border)] rounded-xl">
            {t.empty}
          </div>
        )}
      </StaggerChildren>
    </>
  );
}
