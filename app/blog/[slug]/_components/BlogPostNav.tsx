"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function BlogPostBackLink({ variant = "text" }: { variant?: "text" | "button" }) {
  const { lang } = useLanguage();
  const label = getTranslations(lang).common.backToBlog;

  if (variant === "button") {
    return (
      <Link href="/blog" className="btn-ghost">
        ← {label}
      </Link>
    );
  }

  return (
    <Link
      href="/blog"
      className="inline-flex items-center gap-2 text-body-sm mb-10 transition-colors hover:text-[var(--accent)]"
      style={{ color: "var(--text-tertiary)" }}
    >
      <ArrowLeft size={14} /> {label}
    </Link>
  );
}

export function BlogPostFooterNav({
  prevPost,
  nextPost,
}: {
  prevPost: { slug: string; title: string } | null;
  nextPost: { slug: string; title: string } | null;
}) {
  const { lang } = useLanguage();
  const t = getTranslations(lang).common;

  if (!prevPost && !nextPost) return null;

  return (
    <nav
      aria-label="Article navigation"
      className="mt-10 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-4"
      style={{ borderColor: "var(--border)" }}
    >
      {prevPost ? (
        <Link
          href={`/blog/${prevPost.slug}`}
          className="group rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <span
            className="inline-flex items-center gap-1.5 text-caption uppercase tracking-wider mb-2"
            style={{ color: "var(--text-tertiary)" }}
          >
            <ArrowLeft size={12} /> {t.previous}
          </span>
          <p
            className="font-serif text-lg leading-snug group-hover:text-[var(--accent)] transition-colors"
            style={{ color: "var(--text-primary)" }}
          >
            {prevPost.title}
          </p>
        </Link>
      ) : (
        <div />
      )}

      {nextPost && (
        <Link
          href={`/blog/${nextPost.slug}`}
          className="group rounded-xl border p-5 text-left sm:text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/50"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <span
            className="inline-flex items-center gap-1.5 text-caption uppercase tracking-wider mb-2 sm:justify-end w-full"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t.next} <ArrowRight size={12} />
          </span>
          <p
            className="font-serif text-lg leading-snug group-hover:text-[var(--accent)] transition-colors"
            style={{ color: "var(--text-primary)" }}
          >
            {nextPost.title}
          </p>
        </Link>
      )}
    </nav>
  );
}
