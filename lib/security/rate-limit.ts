const buckets = new Map<string, number[]>()
let lastCleanup = Date.now()
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000
const MAX_WINDOW_MS = 15 * 60 * 1000

function pruneStaleBuckets(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return
  lastCleanup = now
  const cutoff = now - MAX_WINDOW_MS
  for (const [key, timestamps] of buckets.entries()) {
    const active = timestamps.filter((t) => t > cutoff)
    if (active.length === 0) {
      buckets.delete(key)
    } else {
      buckets.set(key, active)
    }
  }
}

export function checkRateLimit(
  key: string,
  options: { limit: number; windowMs: number }
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now()
  pruneStaleBuckets(now)

  const windowStart = now - options.windowMs
  const existing = (buckets.get(key) ?? []).filter((t) => t > windowStart)

  if (existing.length >= options.limit) {
    const oldest = existing[0] ?? now
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + options.windowMs - now) / 1000)
    )
    buckets.set(key, existing)
    return { allowed: false, remaining: 0, retryAfterSec }
  }

  existing.push(now)
  buckets.set(key, existing)
  return {
    allowed: true,
    remaining: Math.max(0, options.limit - existing.length),
    retryAfterSec: 0,
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  return 'unknown'
}
