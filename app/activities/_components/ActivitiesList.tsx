"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Search,
  Building2,
  ArrowUpRight,
  Users,
  Tent,
  Trophy,
  Wrench,
  Mic,
  HeartHandshake,
  BookOpen,
  Code2,
  Compass,
  FlaskConical,
  Plane,
  Presentation,
  Sparkles,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { Reveal, StaggerChildren, StaggerItem } from "@/components/ui/Reveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { formatDateRange } from "@/lib/utils/format";
import type { Activity } from "@/lib/types/database";

const CATEGORY_META: Record<string, { label: string; Icon: LucideIcon }> = {
  leadership: { label: "Leadership", Icon: Users },
  camp: { label: "Camp", Icon: Tent },
  competition: { label: "Competition", Icon: Trophy },
  workshop: { label: "Workshop", Icon: Wrench },
  event: { label: "Event", Icon: Mic },
  volunteering: { label: "Volunteering", Icon: HeartHandshake },
  course: { label: "Course", Icon: BookOpen },
  hackathon: { label: "Hackathon", Icon: Code2 },
  reading: { label: "Reading", Icon: BookOpen },
  research: { label: "Research", Icon: FlaskConical },
  travel: { label: "Travel", Icon: Plane },
  conference: { label: "Conference", Icon: Presentation },
};

function getCategoryMeta(type: string) {
  return (
    CATEGORY_META[type] ?? {
      label: type.charAt(0).toUpperCase() + type.slice(1),
      Icon: Compass,
    }
  );
}

export function ActivitiesList({ initialActivities }: { initialActivities: Activity[] }) {
  const { lang } = useLanguage();
  const isTh = lang === "th";
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    initialActivities.forEach((a) => {
      map.set(a.type, (map.get(a.type) || 0) + 1);
    });
    const ordered = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
    return [{ key: "All", label: "All", count: initialActivities.length }, ...ordered.map(([key, count]) => ({
      key,
      label: getCategoryMeta(key).label,
      count,
    }))];
  }, [initialActivities]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialActivities.filter((a) => {
      const matchCat = activeCategory === "All" || a.type === activeCategory;
      const matchQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        (a.provider || "").toLowerCase().includes(q) ||
        (a.description || "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [initialActivities, activeCategory, search]);

  const showFeaturedSection = activeCategory === "All" && !search.trim();
  const featured = showFeaturedSection ? filtered.filter((a) => a.is_featured) : [];
  const regular = showFeaturedSection ? filtered.filter((a) => !a.is_featured) : filtered;

  return (
    <>
      {/* Search & Category Toolbar */}
      <Reveal delay={0.2}>
        <div className="flex flex-col gap-5 mb-12">
          <div className="relative max-w-md">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-tertiary)" }}
            />
            <input
              type="text"
              aria-label={isTh ? "ค้นหากิจกรรมหรือองค์กร" : "Search activities or organizations"}
              placeholder={isTh ? "ค้นหากิจกรรมหรือองค์กร..." : "Search activities or organizations..."}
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

          <div className="flex flex-wrap gap-2" role="group" aria-label={isTh ? "กรองตามหมวดหมู่" : "Filter by category"}>
            {categoryCounts.map(({ key, label, count }) => {
              const Icon = key === "All" ? null : getCategoryMeta(key).Icon;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeCategory === key}
                  onClick={() => setActiveCategory(key)}
                  className={cn(
                    "px-4 min-h-[40px] rounded-full text-body-sm font-medium border transition-all duration-200 inline-flex items-center gap-2",
                    activeCategory === key
                      ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]"
                      : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]"
                  )}
                >
                  {Icon && <Icon size={13} />}
                  <span>{label}</span>
                  <span className="text-[11px] opacity-70 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Featured Highlights (distinct 2-column horizontal spotlight cards) */}
      {featured.length > 0 && (
        <div className="mb-14">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={14} aria-hidden="true" style={{ color: "var(--accent)" }} />
              <h2 className="section-label">{isTh ? "ไฮไลต์เด่น" : "Featured Highlights"}</h2>
            </div>
          </Reveal>
          <StaggerChildren className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {featured.map((activity) => (
              <StaggerItem key={activity.id}>
                <FeaturedActivityCard activity={activity} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      )}

      {/* All Experiences Grid */}
      {regular.length > 0 && (
        <div>
          {featured.length > 0 && (
            <Reveal>
              <h2 className="section-label mb-6">{isTh ? "ประสบการณ์ทั้งหมด" : "All Experiences"}</h2>
            </Reveal>
          )}
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {regular.map((activity) => (
              <StaggerItem key={activity.id}>
                <ActivityCard activity={activity} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      )}

      {filtered.length === 0 && (
        <div
          className="text-center py-20 border border-dashed rounded-2xl"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-body-lg mb-3" style={{ color: "var(--text-secondary)" }}>
            No activities match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="btn-text"
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}

function FeaturedActivityCard({ activity }: { activity: Activity }) {
  const { lang } = useLanguage();
  const isTh = lang === "th";
  const [expanded, setExpanded] = useState(false);
  const { label, Icon } = getCategoryMeta(activity.type);
  const dateRange = formatDateRange(activity.start_date, activity.end_date);
  const isLongDesc = (activity.description?.length || 0) > 155;

  return (
    <article
      className="group rounded-2xl border overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--accent)]/40"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[210px] overflow-hidden"
        style={{ background: "var(--bg-surface-2)" }}
      >
        {activity.cover_image_url ? (
          <Image
            src={activity.cover_image_url}
            alt={activity.title}
            fill
            className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 24vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon size={32} className="opacity-20" style={{ color: "var(--text-primary)" }} />
          </div>
        )}
      </div>

      <div className="sm:col-span-7 p-5 md:p-6 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            <Icon size={11} />
            {label}
          </span>
          {dateRange && (
            <span className="text-caption" style={{ color: "var(--text-tertiary)" }}>
              {dateRange}
            </span>
          )}
        </div>

        <h3
          className="font-serif text-[1.4rem] leading-snug mb-1.5 transition-colors duration-150 group-hover:text-[var(--accent)]"
          style={{ color: "var(--text-primary)" }}
        >
          {activity.title}
        </h3>

        {activity.provider && (
          <p
            className="text-caption font-medium inline-flex items-start gap-1.5 mb-2.5"
            style={{ color: "var(--text-secondary)" }}
          >
            <Building2 size={12} className="mt-0.5 flex-shrink-0 opacity-75" />
            <span>{activity.provider}</span>
          </p>
        )}

        {activity.description && (
          <div>
            <p
              className={cn(
                "text-body-sm leading-relaxed",
                !expanded && "line-clamp-3"
              )}
              style={{ color: "var(--text-secondary)" }}
            >
              {activity.description}
            </p>
            {isLongDesc && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-label={`${expanded ? (isTh ? "ย่อลง" : "Show less") : (isTh ? "อ่านเพิ่มเติม" : "Read more")}: ${activity.title}`}
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1.5 text-xs font-medium text-[var(--accent)] hover:opacity-75 transition-opacity"
              >
                {expanded ? (isTh ? "ย่อลง" : "Show less") : (isTh ? "อ่านเพิ่มเติม" : "Read more")}
              </button>
            )}
          </div>
        )}

        {activity.url && (
          <div className="mt-4 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
            <a
              href={activity.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text text-[13px] inline-flex items-center gap-1"
            >
              {isTh ? "ดูรายละเอียด" : "View details"}
              <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

function ActivityCard({
  activity,
  featured = false,
}: {
  activity: Activity;
  featured?: boolean;
}) {
  const { lang } = useLanguage();
  const isTh = lang === "th";
  const [expanded, setExpanded] = useState(false);
  const { label, Icon } = getCategoryMeta(activity.type);
  const dateRange = formatDateRange(activity.start_date, activity.end_date);
  const isLongDesc = (activity.description?.length || 0) > 155;

  return (
    <article
      className="group rounded-2xl border overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--accent)]/40"
      style={{
        background: "var(--bg-surface)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Cover Image */}
      <div
        className="w-full aspect-[16/10] relative overflow-hidden"
        style={{ background: "var(--bg-surface-2)" }}
      >
        {activity.cover_image_url ? (
          <Image
            src={activity.cover_image_url}
            alt={activity.title}
            fill
            className="object-cover transition-transform duration-500 ease-apple group-hover:scale-105"
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon size={36} className="opacity-20" style={{ color: "var(--text-primary)" }} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

        {/* Floating category pill */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/55 text-white backdrop-blur-sm">
            <Icon size={11} />
            {label}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className={cn("flex-1 flex flex-col", featured ? "p-6 md:p-7" : "p-5 md:p-6")}>
        {dateRange && (
          <p
            className="text-caption inline-flex items-center gap-1.5 mb-2"
            style={{ color: "var(--text-tertiary)" }}
          >
            <Calendar size={11} />
            {dateRange}
          </p>
        )}

        <h3
          className={cn(
            "font-serif leading-snug mb-2 transition-colors duration-150 group-hover:text-[var(--accent)]",
            featured ? "text-h3" : "text-[1.35rem]"
          )}
          style={{ color: "var(--text-primary)" }}
        >
          {activity.title}
        </h3>

        {activity.provider && (
          <p
            className="text-body-sm font-medium inline-flex items-start gap-1.5 mb-3"
            style={{ color: "var(--text-secondary)" }}
          >
            <Building2 size={13} className="mt-1 flex-shrink-0 opacity-70" />
            <span>{activity.provider}</span>
          </p>
        )}

        {activity.description && (
          <div className="flex-1 flex flex-col">
            <p
              className={cn(
                "text-body-sm leading-relaxed",
                !expanded && "line-clamp-3"
              )}
              style={{ color: "var(--text-secondary)" }}
            >
              {activity.description}
            </p>
            {isLongDesc && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-label={`${expanded ? (isTh ? "ย่อลง" : "Show less") : (isTh ? "อ่านเพิ่มเติม" : "Read more")}: ${activity.title}`}
                onClick={() => setExpanded((prev) => !prev)}
                className="self-start mt-2 text-xs font-medium text-[var(--accent)] hover:opacity-75 transition-opacity"
              >
                {expanded ? (isTh ? "ย่อลง" : "Show less") : (isTh ? "อ่านเพิ่มเติม" : "Read more")}
              </button>
            )}
          </div>
        )}

        {activity.url && (
          <div
            className="mt-5 pt-4 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <a
              href={activity.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text text-[13px] inline-flex items-center gap-1"
            >
              {isTh ? "ดูรายละเอียด" : "View details"}
              <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
