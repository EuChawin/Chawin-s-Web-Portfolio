import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  const secFetchSite = request.headers.get('sec-fetch-site')

  if (origin && host) {
    try {
      const originHost = new URL(origin).host
      if (originHost !== host) {
        return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
      }
    } catch {
      return NextResponse.json({ error: 'Invalid origin' }, { status: 403 })
    }
  } else if (secFetchSite !== 'same-origin') {
    return NextResponse.json({ error: 'Missing origin verification' }, { status: 403 })
  }

  const supabase = await createClient()
  await supabase.auth.signOut({ scope: 'global' })
  return NextResponse.redirect(new URL('/admin/login', request.url), { status: 303 })
}
