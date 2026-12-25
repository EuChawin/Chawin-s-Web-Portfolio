'use client'

import { useState } from 'react'
import { Mail, Trash2, Check, Loader2 } from 'lucide-react'
import { updateInquiryStatus, deleteInquiry } from '@/lib/actions/inquiries'
import type { Inquiry } from '@/lib/types/database'
import { cn } from '@/lib/utils'

const STATUS_OPTIONS: Array<{ value: Inquiry['status']; label: string; badge: string }> = [
  { value: 'new', label: 'New', badge: 'badge-accent' },
  { value: 'replied', label: 'Replied', badge: 'badge-warning' },
  { value: 'scoping', label: 'Scoping', badge: 'badge-default' },
  { value: 'won', label: 'Won', badge: 'badge-success' },
  { value: 'archived', label: 'Archived', badge: 'badge-default' },
]

export function InquiriesManager({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [items, setItems] = useState<Inquiry[]>(initialInquiries)
  const [filter, setFilter] = useState<'all' | Inquiry['status']>('all')
  const [savingId, setSavingId] = useState<string | null>(null)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})

  const filtered = filter === 'all' ? items : items.filter((i) => i.status === filter)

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

  return (
    <div className="space-y-6">
      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={cn(
            'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
            filter === 'all'
              ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]'
              : 'border-[var(--border)] text-[var(--text-secondary)]'
          )}
        >
          All ({items.length})
        </button>
        {STATUS_OPTIONS.map((s) => {
          const count = items.filter((i) => i.status === s.value).length
          return (
            <button
              key={s.value}
              type="button"
              onClick={() => setFilter(s.value)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
                filter === s.value
                  ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-muted)]'
                  : 'border-[var(--border)] text-[var(--text-secondary)]'
              )}
            >
              {s.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl border border-dashed p-12 text-center text-sm"
          style={{ borderColor: 'var(--border)', color: 'var(--text-tertiary)' }}
        >
          No inquiries in this view yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const statusMeta = STATUS_OPTIONS.find((s) => s.value === item.status)
            const draftVal = notesDraft[item.id] ?? item.notes ?? ''
            return (
              <article
                key={item.id}
                className="rounded-xl border p-6 space-y-4"
                style={{
                  background: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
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
                    <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      <a
                        href={`mailto:${encodeURIComponent(item.email)}`}
                        className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                      >
                        <Mail size={12} /> {item.email}
                      </a>
                      <span>· {item.service_type}</span>
                      <span>· {item.market} {item.budget_range || 'Budget TBD'}</span>
                      {item.timeline && <span>· {item.timeline}</span>}
                      {item.source_channel && <span>· via {item.source_channel}</span>}
                      <span>· {new Date(item.created_at).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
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

                <div
                  className="rounded-lg border p-4 text-sm whitespace-pre-wrap leading-relaxed"
                  style={{
                    background: 'var(--bg)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item.project_summary}
                </div>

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
