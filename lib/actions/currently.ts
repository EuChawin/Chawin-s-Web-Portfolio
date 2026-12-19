'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { isValidUuid, sanitizeUrl, safeActionError } from '@/lib/security/validation'

const VALID_CATEGORIES = [
  'reading',
  'learning',
  'building',
  'watching',
  'listening',
  'exploring',
  'working_on',
] as const

export async function addCurrently(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const catRaw = String(formData.get('category') || 'working_on')
  const category = (VALID_CATEGORIES as readonly string[]).includes(catRaw)
    ? catRaw
    : 'working_on'

  const { error } = await supabase.from('currently').insert({
    category: category as (typeof VALID_CATEGORIES)[number],
    title: String(formData.get('title') || '').trim().slice(0, 200),
    url: sanitizeUrl(formData.get('url') as string) || undefined,
    emoji: String(formData.get('emoji') || '').trim().slice(0, 16) || undefined,
    is_active: formData.get('is_active') === 'on',
    display_order: parseInt(String(formData.get('display_order') || '0'), 10) || 0,
  })

  if (error) return { error: safeActionError('addCurrently', error) }
  revalidatePath('/admin/currently')
  revalidatePath('/')
  return { success: true }
}

export async function updateCurrently(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid item ID.' }

  const supabase = await createClient()

  const catRaw = String(formData.get('category') || 'working_on')
  const category = (VALID_CATEGORIES as readonly string[]).includes(catRaw)
    ? catRaw
    : 'working_on'

  const { error } = await supabase
    .from('currently')
    .update({
      category: category as (typeof VALID_CATEGORIES)[number],
      title: String(formData.get('title') || '').trim().slice(0, 200),
      url: sanitizeUrl(formData.get('url') as string),
      emoji: String(formData.get('emoji') || '').trim().slice(0, 16) || null,
      is_active: formData.get('is_active') === 'on',
      display_order: parseInt(String(formData.get('display_order') || '0'), 10) || 0,
    })
    .eq('id', id)

  if (error) return { error: safeActionError('updateCurrently', error) }
  revalidatePath('/admin/currently')
  revalidatePath('/')
  return { success: true }
}

export async function deleteCurrently(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid item ID.' }

  const supabase = await createClient()
  const { error } = await supabase.from('currently').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteCurrently', error) }

  revalidatePath('/admin/currently')
  revalidatePath('/')
  return { success: true }
}

export async function reorderCurrently(items: { id: string; display_order: number }[]) {
  await requireAdmin()
  if (!Array.isArray(items) || !items.every((i) => i && isValidUuid(i.id))) {
    return { error: 'Invalid item IDs.' }
  }

  const supabase = await createClient()
  await Promise.all(
    items.slice(0, 100).map((item) =>
      supabase
        .from('currently')
        .update({ display_order: Number.isFinite(item.display_order) ? item.display_order : 0 })
        .eq('id', item.id)
    )
  )

  revalidatePath('/admin/currently')
  revalidatePath('/')
  return { success: true }
}
