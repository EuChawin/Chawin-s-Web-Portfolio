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
  // Prioritize Cloudflare's authoritative header first, then Vercel's header
  const cfIp = request.headers.get('cf-connecting-ip')?.trim()
  if (cfIp) return cfIp

  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
  if (vercelIp) return vercelIp

  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp

  // Fallback: take the rightmost hop to resist client-prepended spoofing
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const parts = forwarded.split(',').map((p) => p.trim()).filter(Boolean)
    if (parts.length > 0) return parts[parts.length - 1]
  }
  return 'unknown'
}
