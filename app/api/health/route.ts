import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit'

export async function GET(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = checkRateLimit(`health:${ip}`, { limit: 60, windowMs: 60_000 })
  if (!rl.allowed) {
    return NextResponse.json(
      { status: 'rate_limited', message: 'Too many requests' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    )
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.from('profiles').select('id').limit(0)

    if (error) {
      console.error('[api/health] Supabase connection error:', error)
      return NextResponse.json(
        { status: 'error', message: 'Service temporarily unavailable' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      status: 'ok',
      message: 'Healthy',
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[api/health] Unexpected error:', err)
    return NextResponse.json(
      { status: 'error', message: 'Service temporarily unavailable' },
      { status: 500 }
    )
  }
}
