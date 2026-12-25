'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import type { Achievement } from '@/lib/types/database';
import { formatDateShort } from '@/lib/utils/slug';

export function AchievementsTimeline({ achievements }: { achievements: Achievement[] }) {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const groupedByYear = useMemo(() => {
    const groups = new Map<string, Achievement[]>();
    achievements.forEach((item) => {
      const year = item.awarded_date
        ? String(new Date(item.awarded_date).getFullYear())
        : 'Other';
      const existing = groups.get(year) ?? [];
      existing.push(item);
      groups.set(year, existing);
    });
    return Array.from(groups.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [achievements]);

  if (achievements.length === 0) {
    return (
      <div
        className="p-12 rounded-2xl border border-dashed text-center italic"
        style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
      >
        {isTh ? 'ยังไม่มีรายการรางวัล' : 'No achievements listed yet.'}
      </div>
    );
  }

  return (
    <>
      <div className="space-y-14">
        {groupedByYear.map(([year, items]) => (
          <section key={year} aria-label={`Achievements in ${year}`}>
            <div className="flex items-center gap-4 mb-6">
              <h2
                className="font-serif text-h2 leading-none tabular-nums"
                style={{ color: 'var(--text-primary)' }}
              >
                {year}
              </h2>
              <div className="h-px flex-1" style={{ background: 'var(--border)' }} />
            </div>

            <div className="relative">
              <div
                className="absolute left-[7px] top-3 bottom-3 w-px"
                style={{ background: 'var(--border)' }}
              />

              <div className="space-y-5">
                {items.map((item) => (
                  <div key={item.id} className="relative pl-8 md:pl-11">
                    <div
                      className="absolute left-0 top-6 w-4 h-4 rounded-full border-2"
                      style={{
                        background: 'var(--accent)',
                        borderColor: 'var(--bg)',
                      }}
                    />

                    {/* Consistent left text axis across ALL cards; thumbnail sits on right */}
                    <article
                      className="rounded-2xl border p-6 flex flex-col md:flex-row gap-6 items-start justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-md"
                      style={{
                        background: 'var(--bg-surface)',
                        borderColor: 'var(--border)',
                        boxShadow: 'var(--shadow-sm)',
                      }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-2">
                          <span className="text-caption" style={{ color: 'var(--text-tertiary)' }}>
                            {formatDateShort(item.awarded_date)}
                          </span>
                          {item.issuer && (
                            <>
                              <span className="text-caption" style={{ color: 'var(--text-tertiary)' }}>·</span>
                              <span className="text-caption font-medium" style={{ color: 'var(--accent)' }}>
                                {item.issuer}
                              </span>
                            </>
                          )}
                        </div>

                        <h3
                          className="font-serif text-h3 leading-snug mb-2"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {item.title}
                        </h3>

                        {item.description && (
                          <p
                            className="text-body-sm leading-relaxed max-w-prose"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {item.description}
                          </p>
                        )}

                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-text text-[13px] mt-3 inline-flex"
                          >
                            {isTh ? 'ดูรายละเอียด →' : 'View details →'}
                          </a>
                        )}
                      </div>

                      {item.cover_image_url && (
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ url: item.cover_image_url!, title: item.title })
                          }
                          aria-label={`Enlarge image for ${item.title}`}
                          className="group/img w-full md:w-44 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 relative border cursor-zoom-in"
                          style={{
                            borderColor: 'var(--border)',
                            background: 'var(--bg-surface-2)',
                          }}
                        >
                          <Image
                            src={item.cover_image_url}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 176px"
                            className="object-cover transition-transform duration-300 group-hover/img:scale-105"
                          />
                          <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/55 text-white opacity-0 group-hover/img:opacity-100 transition-opacity">
                            <ZoomIn size={13} />
                          </span>
                        </button>
                      )}
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Achievement preview: ${lightbox.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/85 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close image preview"
            className="absolute top-4 right-4 p-2.5 text-white/80 hover:text-white bg-black/60 hover:bg-black/90 rounded-full transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(null);
            }}
          >
            <X size={22} />
          </button>
          <div
            className="relative w-full max-w-4xl flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[78vh]">
              <Image
                src={lightbox.url}
                alt={lightbox.title}
                fill
                sizes="90vw"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
            <p className="text-white/85 text-sm text-center">{lightbox.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
