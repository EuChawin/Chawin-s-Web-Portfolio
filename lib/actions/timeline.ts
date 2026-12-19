'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { isValidUuid, safeActionError } from '@/lib/security/validation'

const VALID_TYPES = [
  'education', 'work', 'project', 'life', 'award', 'travel', 'certification',
] as const

export async function addTimelineItem(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const typeRaw = String(formData.get('type') || 'life')
  const type = (VALID_TYPES as readonly string[]).includes(typeRaw) ? typeRaw : 'life'

  const { error } = await supabase.from('timeline').insert({
    title: String(formData.get('title') || '').trim().slice(0, 200),
    organization: String(formData.get('organization') || '').trim().slice(0, 200) || null,
    type: type as (typeof VALID_TYPES)[number],
    description: String(formData.get('description') || '').trim().slice(0, 5000) || undefined,
    location: String(formData.get('location') || '').trim().slice(0, 120) || undefined,
    start_date: String(formData.get('start_date') || '').trim(),
    end_date: String(formData.get('end_date') || '').trim() || undefined,
    is_current: formData.get('is_current') === 'on',
    is_published: formData.get('is_published') === 'on',
  })

  if (error) return { error: safeActionError('addTimelineItem', error) }
  revalidatePath('/admin/timeline')
  revalidatePath('/')
  return { success: true }
}

export async function updateTimelineItem(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid timeline item ID.' }

  const supabase = await createClient()

  const typeRaw = String(formData.get('type') || 'life')
  const type = (VALID_TYPES as readonly string[]).includes(typeRaw) ? typeRaw : 'life'

  const { error } = await supabase
    .from('timeline')
    .update({
      title: String(formData.get('title') || '').trim().slice(0, 200),
      organization: String(formData.get('organization') || '').trim().slice(0, 200) || null,
      type: type as (typeof VALID_TYPES)[number],
      description: String(formData.get('description') || '').trim().slice(0, 5000) || null,
      location: String(formData.get('location') || '').trim().slice(0, 120) || null,
      start_date: String(formData.get('start_date') || '').trim(),
      end_date: String(formData.get('end_date') || '').trim() || null,
      is_current: formData.get('is_current') === 'on',
      is_published: formData.get('is_published') === 'on',
    })
    .eq('id', id)

  if (error) return { error: safeActionError('updateTimelineItem', error) }
  revalidatePath('/admin/timeline')
  revalidatePath('/')
  return { success: true }
}

export async function deleteTimelineItem(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid timeline item ID.' }

  const supabase = await createClient()
  const { error } = await supabase.from('timeline').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteTimelineItem', error) }

  revalidatePath('/admin/timeline')
  revalidatePath('/')
  return { success: true }
}
