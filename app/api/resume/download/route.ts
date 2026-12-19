import { NextRequest, NextResponse } from 'next/server'
import { getActiveResumeFile } from '@/lib/supabase/queries'
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit'
import { sanitizeFilename } from '@/lib/security/validation'

export async function GET(request: NextRequest) {
  const ip = getClientIp(request)
  const rl = checkRateLimit(`resume-download:${ip}`, {
    limit: 20,
    windowMs: 60_000,
  })
  if (!rl.allowed) {
    return new NextResponse('Too many requests', {
      status: 429,
      headers: { 'Retry-After': String(rl.retryAfterSec) },
    })
  }

  const activeResume = await getActiveResumeFile()
  if (!activeResume || !activeResume.file_url) {
    return new NextResponse('No active resume found', { status: 404 })
  }

  const supabaseBase = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '')
  const expectedPrefix = supabaseBase
    ? `${supabaseBase}/storage/v1/object/public/resume-files/`
    : null

  if (!expectedPrefix || !activeResume.file_url.startsWith(expectedPrefix)) {
    console.error('[api/resume/download] Rejected unexpected resume URL')
    return new NextResponse('Resume unavailable', { status: 404 })
  }

  try {
    const fileRes = await fetch(activeResume.file_url)
    if (!fileRes.ok) {
      return new NextResponse('Resume unavailable', { status: 502 })
    }

    const pdfBytes = await fileRes.arrayBuffer()
    const safeName = sanitizeFilename(
      activeResume.file_name || 'Chawin_Phaikeaw_Resume.pdf',
      'Chawin_Phaikeaw_Resume.pdf'
    )
    const fileName = safeName.toLowerCase().endsWith('.pdf')
      ? safeName
      : `${safeName}.pdf`

    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=300',
      },
    })
  } catch (err) {
    console.error('[api/resume/download] Fetch error:', err)
    return new NextResponse('Resume unavailable', { status: 502 })
  }
}
