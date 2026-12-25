'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, X, Eye, Search } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';
import type { Certification } from '@/lib/types/database';
import { formatDateShort } from '@/lib/utils/slug';

export function CertificationsList({ certifications }: { certifications: Certification[] }) {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [selectedCert, setSelectedCert] = useState<{ url: string; name: string } | null>(null);
  const [search, setSearch] = useState('');
  const [activeIssuer, setActiveIssuer] = useState('All');

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const issuerFilters = useMemo(() => {
    const map = new Map<string, number>();
    certifications.forEach((c) => {
      const key = (c.issuer || 'Other').trim();
      map.set(key, (map.get(key) || 0) + 1);
    });
    const top = Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    return [
      { key: 'All', count: certifications.length },
      ...top.map(([key, count]) => ({ key, count })),
    ];
  }, [certifications]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return certifications.filter((c) => {
      const matchIssuer = activeIssuer === 'All' || (c.issuer || 'Other').trim() === activeIssuer;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        (c.issuer || '').toLowerCase().includes(q) ||
        (c.description || '').toLowerCase().includes(q);
      return matchIssuer && matchQuery;
    });
  }, [certifications, search, activeIssuer]);

  return (
    <>
      {/* Search & Issuer Filter Toolbar */}
      {certifications.length > 0 && (
        <div className="flex flex-col gap-4 mb-10">
          <div className="relative max-w-md">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-tertiary)' }}
            />
            <input
              type="text"
              aria-label={isTh ? 'ค้นหาใบรับรองหรือสถาบัน' : 'Search certifications or issuers'}
              placeholder={isTh ? 'ค้นหาใบรับรองหรือสถาบัน...' : 'Search certifications or issuers...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-lg border text-body-sm outline-none transition-all duration-150 focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-tertiary)]"
              style={{
                background: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          {issuerFilters.length > 2 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label={isTh ? 'กรองตามสถาบัน' : 'Filter by issuer'}>
              {issuerFilters.map(({ key, count }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeIssuer === key}
                  onClick={() => setActiveIssuer(key)}
                  className={cn(
                    'px-3.5 min-h-[40px] rounded-full text-body-sm font-medium border transition-colors duration-150 inline-flex items-center gap-2',
                    activeIssuer === key
                      ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/60 hover:text-[var(--text-primary)]'
                  )}
                >
                  <span>{key}</span>
                  <span className="text-[11px] opacity-70 tabular-nums">{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((cert) => (
          <article
            key={cert.id}
            className="rounded-2xl border p-6 h-full flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-md"
            style={{
              background: 'var(--bg-surface)',
              borderColor: 'var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div className="flex-1">
              <p className="text-caption mb-2" style={{ color: 'var(--text-tertiary)' }}>
                {formatDateShort(cert.issue_date)}
                {cert.expiry_date ? ` · Expires ${formatDateShort(cert.expiry_date)}` : ''}
              </p>
              <h2
                className="font-serif text-[1.3rem] leading-snug mb-1.5"
                style={{ color: 'var(--text-primary)' }}
              >
                {cert.name}
              </h2>
              <p
                className="text-body-sm mb-3 font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {cert.issuer}
              </p>

              {cert.description && (
                <p
                  className="text-body-sm mb-4 leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {cert.description}
                </p>
              )}

              {cert.credential_id && (
                <p
                  className="font-mono text-[11px] mb-3"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  ID: {cert.credential_id}
                </p>
              )}
            </div>

            {(cert.cover_image_url || cert.credential_url) && (
              <div
                className="mt-auto pt-4 flex flex-wrap items-center gap-3 border-t"
                style={{ borderColor: 'var(--border)' }}
              >
                {cert.cover_image_url && (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCert({ url: cert.cover_image_url!, name: cert.name })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium border transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      background: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Eye size={13} /> {isTh ? 'ดูใบรับรอง' : 'View Certificate'}
                  </button>
                )}

                {cert.credential_url && (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text text-[13px]"
                  >
                    {isTh ? 'ตรวจสอบ' : 'Verify'}
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}

        {filtered.length === 0 && (
          <div
            className="col-span-full py-16 text-center italic border border-dashed rounded-2xl"
            style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
          >
            <p className="mb-3 not-italic" style={{ color: 'var(--text-secondary)' }}>
              No certifications match your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveIssuer('All');
              }}
              className="btn-text not-italic"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Modal / Lightbox */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${selectedCert.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/85 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <button
            type="button"
            aria-label="Close certificate preview"
            className="absolute top-4 right-4 p-2.5 text-white/80 hover:text-white bg-black/60 hover:bg-black/90 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCert(null);
            }}
          >
            <X size={22} />
          </button>
          <div
            className="relative w-full max-w-5xl max-h-full flex flex-col items-center justify-center gap-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[78vh]">
              <Image
                src={selectedCert.url}
                alt={selectedCert.name}
                fill
                sizes="90vw"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
            <p className="text-white/85 text-sm text-center">{selectedCert.name}</p>
          </div>
        </div>
      )}
    </>
  );
}
