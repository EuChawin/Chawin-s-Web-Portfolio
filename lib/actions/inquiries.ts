'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth/admin'
import { isValidUuid, safeActionError } from '@/lib/security/validation'

const ALLOWED_STATUSES = new Set(['new', 'replied', 'scoping', 'won', 'archived'])

export async function updateInquiryStatus(
  id: string,
  status: string,
  notes?: string
): Promise<{ success?: boolean; error?: string }> {
  try {
    await requireAdmin()
  } catch {
    return { error: 'Unauthorized' }
  }

  if (!isValidUuid(id)) return { error: 'Invalid inquiry ID.' }
  if (!ALLOWED_STATUSES.has(status)) return { error: 'Invalid status value.' }

  try {
    const supabase = await createClient()
    const payload: Record<string, unknown> = { status }
    if (typeof notes === 'string') {
      payload.notes = notes.trim().slice(0, 4000) || null
    }
    const { error } = await supabase
      .from('inquiries')
      .update(payload as never)
      .eq('id', id)

    if (error) return { error: safeActionError('inquiries:update', error) }

    revalidatePath('/admin/inquiries')
    return { success: true }
  } catch (err) {
    return { error: safeActionError('inquiries:update', err) }
  }
}

export async function deleteInquiry(
  id: string
): Promise<{ success?: boolean; error?: string }> {
  try {
    await requireAdmin()
  } catch {
    return { error: 'Unauthorized' }
  }

  if (!isValidUuid(id)) return { error: 'Invalid inquiry ID.' }

  try {
    const supabase = await createClient()
    const { error } = await supabase.from('inquiries').delete().eq('id', id)
    if (error) return { error: safeActionError('inquiries:delete', error) }

    revalidatePath('/admin/inquiries')
    return { success: true }
  } catch (err) {
    return { error: safeActionError('inquiries:delete', err) }
  }
}
