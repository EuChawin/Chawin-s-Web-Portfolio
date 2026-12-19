'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import { generateSlug } from '@/lib/utils/slug'
import {
  isValidUuid,
  sanitizeUrl,
  safeParseStringArray,
  validateUploadFile,
  safeActionError,
} from '@/lib/security/validation'

const IMAGE_MIMES = ['image/webp', 'image/jpeg', 'image/png']
const MAX_IMAGE_BYTES = 10 * 1024 * 1024
const VALID_TYPES = [
  'course', 'workshop', 'hackathon', 'event', 'reading', 'research',
  'volunteering', 'travel', 'competition', 'camp', 'leadership', 'conference',
] as const

export async function createActivity(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 200)
  if (!title) return { error: 'Title is required.' }

  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const typeRaw = String(formData.get('type') || 'event')
  const type = (VALID_TYPES as readonly string[]).includes(typeRaw) ? typeRaw : 'event'

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile('activity-images', `${slug}/cover.webp`, coverFile, coverFile.type)
    if ('error' in result) return { error: safeActionError('createActivity.upload', result.error) }
    cover_image_url = result.url
  }

  const { data, error } = await supabase
    .from('activities')
    .insert({
      slug,
      title,
      type,
      provider: String(formData.get('provider') || '').trim().slice(0, 200) || undefined,
      description: String(formData.get('description') || '').trim().slice(0, 10_000) || undefined,
      url: sanitizeUrl(formData.get('url') as string) || undefined,
      certificate_url: sanitizeUrl(formData.get('certificate_url') as string) || undefined,
      tags: safeParseStringArray(formData.get('tags') as string),
      start_date: String(formData.get('start_date') || '').trim() || undefined,
      end_date: String(formData.get('end_date') || '').trim() || undefined,
      is_completed: formData.get('is_completed') === 'true',
      is_featured: formData.get('is_featured') === 'true',
      is_published: formData.get('is_published') === 'true',
      cover_image_url,
    })
    .select()
    .single()

  if (error) return { error: safeActionError('createActivity', error) }
  revalidatePath('/admin/activities')
  revalidatePath('/activities')
  return { data }
}

export async function updateActivity(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid activity ID.' }

  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 200)
  if (!title) return { error: 'Title is required.' }

  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const typeRaw = String(formData.get('type') || 'event')
  const type = (VALID_TYPES as readonly string[]).includes(typeRaw) ? typeRaw : 'event'

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile('activity-images', `${slug}/cover.webp`, coverFile, coverFile.type)
    if ('error' in result) return { error: safeActionError('updateActivity.upload', result.error) }
    cover_image_url = result.url
  }

  const update: Record<string, unknown> = {
    slug,
    title,
    type,
    provider: String(formData.get('provider') || '').trim().slice(0, 200) || null,
    description: String(formData.get('description') || '').trim().slice(0, 10_000) || null,
    url: sanitizeUrl(formData.get('url') as string),
    certificate_url: sanitizeUrl(formData.get('certificate_url') as string),
    tags: safeParseStringArray(formData.get('tags') as string),
    start_date: String(formData.get('start_date') || '').trim() || null,
    end_date: String(formData.get('end_date') || '').trim() || null,
    is_completed: formData.get('is_completed') === 'true',
    is_featured: formData.get('is_featured') === 'true',
    is_published: formData.get('is_published') === 'true',
  }
  if (cover_image_url) update.cover_image_url = cover_image_url

  const { error } = await supabase.from('activities').update(update).eq('id', id)
  if (error) return { error: safeActionError('updateActivity', error) }
  revalidatePath('/admin/activities')
  revalidatePath('/activities')
  return { success: true }
}

export async function toggleActivityPublish(id: string, is_published: boolean) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid activity ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('activities')
    .update({ is_published: Boolean(is_published) })
    .eq('id', id)
  if (error) return { error: safeActionError('toggleActivityPublish', error) }
  revalidatePath('/admin/activities')
  revalidatePath('/activities')
  return { success: true }
}

export async function archiveActivity(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid activity ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('activities')
    .update({ archived_at: new Date().toISOString(), is_published: false })
    .eq('id', id)
  if (error) return { error: safeActionError('archiveActivity', error) }
  revalidatePath('/admin/activities')
  revalidatePath('/activities')
  return { success: true }
}
