export function formatMonthYear(dateStr: string | null | undefined): string {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

/**
 * Cleanly formats a date range without dangling separators or duplicate month/year.
 * Example: ("2025-08-05", "2025-09-18") => "Aug 2025 – Sep 2025"
 * Example: ("2025-09-06", "2025-09-06") => "Sep 2025"
 * Example: ("2025-03-01", null, true)   => "Mar 2025 – Present"
 */
export function formatDateRange(
  startDate: string | null | undefined,
  endDate: string | null | undefined,
  isCurrent = false
): string {
  const start = formatMonthYear(startDate)
  if (!start) return ''
  if (isCurrent) return `${start} – Present`
  const end = formatMonthYear(endDate)
  if (!end || end === start) return start
  return `${start} – ${end}`
}

export const PROJECT_STATUS_META: Record<
  string,
  { label: string; badgeClass: string }
> = {
  completed: { label: 'Completed', badgeClass: 'badge-success' },
  in_progress: { label: 'In Progress', badgeClass: 'badge-warning' },
  concept: { label: 'Concept', badgeClass: 'badge-accent' },
  archived: { label: 'Archived', badgeClass: 'badge-default' },
}

export function getProjectStatusMeta(status: string | null | undefined) {
  return (
    PROJECT_STATUS_META[status || 'completed'] ?? {
      label: 'Completed',
      badgeClass: 'badge-default',
    }
  )
}
