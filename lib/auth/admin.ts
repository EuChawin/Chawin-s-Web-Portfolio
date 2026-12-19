import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

/**
 * Fail-closed admin authorization check.
 * Requires the non-user-editable `app_metadata.role === 'admin'` claim.
 * If `ADMIN_EMAIL` is configured, the user's email must also match it.
 */
export function isAuthorizedAdmin(user: User | null | undefined): boolean {
  if (!user) return false
  if (user.app_metadata?.role !== 'admin') return false

  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (configuredEmail && user.email?.toLowerCase() !== configuredEmail) {
    return false
  }

  return true
}

/**
 * Server-side guard for Server Actions and protected Route Handlers.
 * Throws 'Unauthorized' if the caller is not an authenticated admin.
 */
export async function requireAdmin(): Promise<User> {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !isAuthorizedAdmin(user)) {
    throw new Error('Unauthorized')
  }

  return user!
}
