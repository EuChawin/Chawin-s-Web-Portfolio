// ============================================================
// app/auth/callback/route.ts
// This route is no longer used for email/password auth.
// Kept as a stub in case future OAuth or magic-link flows are added.
// ============================================================
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.redirect(new URL('/admin/login', request.url))
}
