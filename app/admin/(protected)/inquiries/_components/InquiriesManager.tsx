'use client'

import { useMemo, useState } from 'react'
import {
  Mail,
  Trash2,
  Check,
  Copy,
  Loader2,
  Search,
  ExternalLink,
  X,
} from 'lucide-react'
import { updateInquiryStatus, deleteInquiry } from '@/lib/actions/inquiries'
import type { Inquiry } from '@/lib/types/database'
import { cn } from '@/lib/utils'

type OriginKey = 'origoform' | 'portfolio'

const STATUS_OPTIONS: Array<{ value: Inquiry['status']; label: string; badge: string }> = [
  { value: 'new', label: 'New', badge: 'badge-accent' },
  { value: 'replied', label: 'Replied', badge: 'badge-warning' },
  { value: 'scoping', label: 'Scoping', badge: 'badge-default' },
  { value: 'won', label: 'Won', badge: 'badge-success' },
  { value: 'archived', label: 'Archived', badge: 'badge-default' },
]

const META_PREFIXES = [
  'Origin Site:',
  'LINE / Phone:',
  'Business Type:',
  'Website Language:',
  'Existing / Reference Site:',
] as const

function classifyOrigin(item: Inquiry): OriginKey {
  if (
    item.source_channel === 'Portfolio Contact' ||
    item.project_summary.startsWith('Origin Site: portfolio')
  ) {
    return 'portfolio'
  }
  return 'origoform'
}

function parseSummary(summary: string): {
  chips: Array<{ label: string; value: string; isUrl?: boolean }>
  body: string
} {
  const lines = summary.split('\n')
  const chips: Array<{ label: string; value: string; isUrl?: boolean }> = []
  let idx = 0

  while (idx < lines.length) {
    const raw = lines[idx].trim()
    if (!raw) {
      if (chips.length > 0) {
        idx += 1
        break
      }
      idx += 1
      continue
    }
    const matched = META_PREFIXES.find((p) => raw.startsWith(p))
    if (!matched) break
    const value = raw.slice(matched.length).trim()
    if (matched !== 'Origin Site:' && value) {
      const label = matched.slice(0, -1)
      const isUrl = /^https?:\/\//i.test(value)
      chips.push({ label, value, isUrl })
    }
    idx += 1
  }

  const body = lines.slice(idx).join('\n').trim()
  return { chips, body: body || summary.trim() }
}

function safeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
      ? parsed.toString()
      : null
  } catch {
    return null
  }
}

export function InquiriesManager({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [items, setItems] = useState<Inquiry[]>(initialInquiries)
  const [originFilter, setOriginFilter] = useState<'all' | OriginKey>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | Inquiry['status']>('all')
  const [query, setQuery] = useState('')
  const [savingId, setSavingId] = useState<string | null>(null)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})

  const counts = useMemo(() => {
    let origoform = 0
    let portfolio = 0
    const byStatus: Record<string, number> = {}
    for (const item of items) {
      if (classifyOrigin(item) === 'portfolio') portfolio += 1
      else origoform += 1
      byStatus[item.status] = (byStatus[item.status] ?? 0) + 1
    }
    return { origoform, portfolio, byStatus }
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (originFilter !== 'all' && classifyOrigin(item) !== originFilter) return false
      if (statusFilter !== 'all' && item.status !== statusFilter) return false
      if (!q) return true
      const haystack = [
        item.name,
        item.email,
        item.company ?? '',
        item.service_type,
        item.source_channel ?? '',
        item.project_summary,
        item.notes ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [items, originFilter, statusFilter, query])

  const handleStatusChange = async (id: string, nextStatus: Inquiry['status']) => {
    setSavingId(id)
    const notes = notesDraft[id]
    const res = await updateInquiryStatus(id, nextStatus, notes)
    setSavingId(null)
    if (res.success) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: nextStatus, notes: notes ?? item.notes }
            : item
        )
      )
      setSavedId(id)
      setTimeout(() => setSavedId(null), 1500)
    }
  }

  const handleSaveNotes = async (item: Inquiry) => {
    const notes = notesDraft[item.id] ?? item.notes ?? ''
    setSavingId(item.id)
    const res = await updateInquiryStatus(item.id, item.status, notes)
    setSavingId(null)
    if (res.success) {
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, notes } : row))
      )
      setSavedId(item.id)
      setTimeout(() => setSavedId(null), 1500)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this inquiry permanently?')) return
    setSavingId(id)
    const res = await deleteInquiry(id)
    setSavingId(null)
    if (res.success) {
      setItems((prev) => prev.filter((item) => item.id !== id))
    }
  }

  const handleCopyEmail = async (id: string, email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1500)
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <div className="space-y-5">
      {/* Search + Origin Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: 'all', label: `All Sites (${items.length})` },
              { key: 'origoform', label: `Origoform (${counts.origoform})` },
              { key: 'portfolio', label: `Portfolio (${counts.portfolio})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setOriginFilter(tab.key)}
              className={cn(
                'px-3.5 py-1.5 rounded-md text-xs font-medium border transition-colors',
                originFilter === tab.key
                  ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg)]'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-tertiary)]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-tertiary)' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, message..."
            className="w-full pl-9 pr-8 py-1.5 rounded-md border text-xs bg-[var(--bg-surface)] border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={cn(
            'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
            statusFilter === 'all'
              ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]'
              : 'border-[var(--border)] text-[var(--text-secondary)]'
          )}
        >
          All ({items.length})
        </button>
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => setStatusFilter(s.value)}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
              statusFilter === s.value
                ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]'
                : 'border-[var(--border)] text-[var(--text-secondary)]'
            )}
          >
            {s.label} ({counts.byStatus[s.value] ?? 0})
          </button>
        ))}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl border border-dashed p-12 text-center text-sm"
          style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
        >
          No messages match the current filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const origin = classifyOrigin(item)
            const statusMeta = STATUS_OPTIONS.find((s) => s.value === item.status)
            const draftVal = notesDraft[item.id] ?? item.notes ?? ''
            const parsed = parseSummary(item.project_summary)
            const replySubject =
              origin === 'origoform'
                ? `Re: Origoform inquiry — ${item.service_type}`
                : `Re: Message from ${item.name}`
            const mailtoHref = `mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(replySubject)}`

            return (
              <article
                key={item.id}
                className={cn(
                  'rounded-xl border p-5 sm:p-6 space-y-4 transition-colors',
                  item.status === 'new' && 'border-l-4 border-l-[var(--accent)]'
                )}
                style={{
                  background: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  ...(item.status === 'new' ? { borderLeftColor: 'var(--accent)' } : {}),
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider',
                          origin === 'origoform'
                            ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                            : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                        )}
                      >
                        {origin === 'origoform' ? 'Origoform' : 'Portfolio'}
                      </span>
                      <h2 className="font-medium text-base" style={{ color: 'var(--text-primary)' }}>
                        {item.name}
                      </h2>
                      {item.company && (
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          · {item.company}
                        </span>
                      )}
                      {statusMeta && (
                        <span className={cn('badge text-[10px]', statusMeta.badge)}>
                          {statusMeta.label}
                        </span>
                      )}
                    </div>
                    <div
                      className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      <span className="text-[var(--text-secondary)]">{item.email}</span>
                      {origin === 'origoform' && (
                        <>
                          <span>· {item.service_type}</span>
                          <span>
                            · {item.market} {item.budget_range || 'Budget TBD'}
                          </span>
                          {item.timeline && <span>· {item.timeline}</span>}
                        </>
                      )}
                      {item.source_channel && origin === 'origoform' && (
                        <span>· via {item.source_channel}</span>
                      )}
                      <span>· {new Date(item.created_at).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Mail size={12} /> Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(item.id, item.email)}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      {copiedId === item.id ? <Check size={12} /> : <Copy size={12} />}
                      {copiedId === item.id ? 'Copied' : 'Copy'}
                    </button>
                    <select
                      value={item.status}
                      disabled={savingId === item.id}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value as Inquiry['status'])
                      }
                      className="px-3 py-1.5 rounded-md border text-xs bg-[var(--bg)] border-[var(--border)] text-[var(--text-primary)]"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={savingId === item.id}
                      onClick={() => handleDelete(item.id)}
                      aria-label="Delete inquiry"
                      className="p-2 rounded-md border border-[var(--border)] text-[var(--text-tertiary)] hover:text-red-500 hover:border-red-500/40 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Parsed metadata chips */}
                {parsed.chips.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {parsed.chips.map((chip) => {
                      const href = chip.isUrl ? safeExternalUrl(chip.value) : null
                      return (
                        <span
                          key={`${chip.label}-${chip.value}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs"
                          style={{
                            background: 'var(--bg)',
                            borderColor: 'var(--border)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <span style={{ color: 'var(--text-tertiary)' }}>{chip.label}:</span>
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                            >
                              {chip.value} <ExternalLink size={10} />
                            </a>
                          ) : (
                            <span style={{ color: 'var(--text-primary)' }}>{chip.value}</span>
                          )}
                        </span>
                      )
                    })}
                  </div>
                )}

                {/* Clean message body */}
                <div
                  className="rounded-lg border p-4 text-sm whitespace-pre-wrap leading-relaxed"
                  style={{
                    background: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {parsed.body}
                </div>

                {/* Private notes */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={draftVal}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Private follow-up notes..."
                    className="flex-1 px-3 py-2 rounded-md border text-xs bg-[var(--bg)] border-[var(--border)] text-[var(--text-primary)]"
                  />
                  <button
                    type="button"
                    disabled={savingId === item.id}
                    onClick={() => handleSaveNotes(item)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    {savingId === item.id ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : savedId === item.id ? (
                      <Check size={12} />
                    ) : null}
                    {savedId === item.id ? 'Saved' : 'Save Note'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
