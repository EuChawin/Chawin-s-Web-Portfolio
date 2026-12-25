import { NextRequest, NextResponse } from 'next/server'
import { getActiveResumeFile } from '@/lib/supabase/queries'
import { createAdminClient } from '@/lib/supabase/admin'
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit'
import { sanitizeFilename } from '@/lib/security/validation'

function extractResumeObjectPath(fileUrl: string): string | null {
  if (!fileUrl) return null
  const trimmed = fileUrl.trim()
  if (!trimmed.startsWith('http')) {
    return trimmed.replace(/^\/+/, '').split('?')[0] || null
  }
  const marker = '/resume-files/'
  const idx = trimmed.indexOf(marker)
  if (idx === -1) return null
  return trimmed.slice(idx + marker.length).split('?')[0] || null
}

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

  const objectPath = extractResumeObjectPath(activeResume.file_url)
  if (!objectPath) {
    console.error('[api/resume/download] Rejected unexpected resume URL')
    return new NextResponse('Resume unavailable', { status: 404 })
  }

  const safeName = sanitizeFilename(
    activeResume.file_name || 'Chawin_Phaikeaw_Resume.pdf',
    'Chawin_Phaikeaw_Resume.pdf'
  )
  const fileName = safeName.toLowerCase().endsWith('.pdf')
    ? safeName
    : `${safeName}.pdf`

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase.storage
      .from('resume-files')
      .createSignedUrl(objectPath, 60, { download: fileName })

    if (error || !data?.signedUrl) {
      console.error('[api/resume/download] Signed URL error:', error)
      return new NextResponse('Resume unavailable', { status: 502 })
    }

    return NextResponse.redirect(data.signedUrl, {
      status: 302,
      headers: {
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (err) {
    console.error('[api/resume/download] Unexpected error:', err)
    return new NextResponse('Resume unavailable', { status: 502 })
  }
}
