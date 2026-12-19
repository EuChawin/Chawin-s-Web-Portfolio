import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isValidSlug } from '@/lib/security/validation'
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit'

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')

  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })
  }

  const ip = getClientIp(request)
  const ipLimit = checkRateLimit(`blog-view-ip:${ip}`, {
    limit: 30,
    windowMs: 60_000,
  })
  if (!ipLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSec) } }
    )
  }

  // Deduplicate per IP + post for 10 minutes
  const dedupe = checkRateLimit(`blog-view:${ip}:${slug}`, {
    limit: 1,
    windowMs: 600_000,
  })
  if (!dedupe.allowed) {
    return NextResponse.json({ success: true })
  }

  try {
    const supabase = createAdminClient()
    const rpc = supabase.rpc.bind(supabase) as unknown as (
      fn: 'increment_blog_view_count',
      args: { post_slug: string }
    ) => Promise<{ error: { message: string } | null }>
    const { error } = await rpc('increment_blog_view_count', { post_slug: slug })
    if (error) {
      console.error('[api/blog/view] RPC error:', error)
      return NextResponse.json({ error: 'Unable to record view' }, { status: 500 })
    }
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[api/blog/view] Unexpected error:', err)
    return NextResponse.json({ error: 'Unable to record view' }, { status: 500 })
  }
}
