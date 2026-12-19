'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import {
  isValidUuid,
  sanitizeUrl,
  sanitizeFilename,
  validateUploadFile,
  safeActionError,
} from '@/lib/security/validation'

const IMAGE_MIMES = ['image/webp', 'image/jpeg', 'image/png']
const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const VALID_CATEGORIES = [
  'award', 'recognition', 'competition', 'scholarship', 'honor', 'academic',
] as const

export async function addAchievement(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  let image_url: string | undefined
  const imageFile = formData.get('image') as File | null
  if (imageFile && imageFile.size > 0) {
    const check = validateUploadFile(imageFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const path = `achievements/${Date.now()}-${sanitizeFilename(imageFile.name, 'image.webp')}`
    const result = await uploadFile('achievement-images', path, imageFile, imageFile.type)
    if ('error' in result) return { error: safeActionError('addAchievement.upload', result.error) }
    image_url = result.url
  }

  const catRaw = String(formData.get('category') || 'award')
  const category = (VALID_CATEGORIES as readonly string[]).includes(catRaw) ? catRaw : 'award'

  const { error } = await supabase.from('achievements').insert({
    title: String(formData.get('title') || '').trim().slice(0, 200),
    description: String(formData.get('description') || '').trim().slice(0, 5000) || null,
    awarded_date: String(formData.get('awarded_date') || '').trim() || null,
    url: sanitizeUrl(formData.get('url') as string) || undefined,
    issuer: String(formData.get('issuer') || '').trim().slice(0, 200),
    category: category as (typeof VALID_CATEGORIES)[number],
    cover_image_url: image_url,
    is_published: formData.get('is_published') === 'true',
    display_order: parseInt(String(formData.get('display_order') || '0'), 10) || 0,
  })

  if (error) return { error: safeActionError('addAchievement', error) }
  revalidatePath('/admin/achievements')
  revalidatePath('/achievements')
  revalidatePath('/')
  return { success: true }
}

export async function updateAchievement(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid achievement ID.' }

  const supabase = await createClient()

  const catRaw = String(formData.get('category') || 'award')
  const category = (VALID_CATEGORIES as readonly string[]).includes(catRaw) ? catRaw : 'award'

  const updateData: Record<string, unknown> = {
    title: String(formData.get('title') || '').trim().slice(0, 200),
    description: String(formData.get('description') || '').trim().slice(0, 5000) || null,
    awarded_date: String(formData.get('awarded_date') || '').trim() || null,
    url: sanitizeUrl(formData.get('url') as string),
    issuer: String(formData.get('issuer') || '').trim().slice(0, 200),
    category,
    is_published: formData.get('is_published') === 'true',
  }

  const imageFile = formData.get('image') as File | null
  if (imageFile && imageFile.size > 0) {
    const check = validateUploadFile(imageFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const path = `achievements/${Date.now()}-${sanitizeFilename(imageFile.name, 'image.webp')}`
    const result = await uploadFile('achievement-images', path, imageFile, imageFile.type)
    if ('error' in result) return { error: safeActionError('updateAchievement.upload', result.error) }
    updateData.cover_image_url = result.url
  }

  const { error } = await supabase.from('achievements').update(updateData).eq('id', id)
  if (error) return { error: safeActionError('updateAchievement', error) }
  revalidatePath('/admin/achievements')
  revalidatePath('/achievements')
  revalidatePath('/')
  return { success: true }
}

export async function deleteAchievement(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid achievement ID.' }

  const supabase = await createClient()
  const { data: item } = await supabase
    .from('achievements')
    .select('cover_image_url')
    .eq('id', id)
    .single()

  if (item?.cover_image_url) {
    try {
      const parts = item.cover_image_url.split('/achievement-images/')
      if (parts.length > 1) {
        const storagePath = parts[1].split('?')[0]
        if (storagePath) {
          await supabase.storage.from('achievement-images').remove([storagePath])
        }
      }
    } catch (e) {
      console.error('[deleteAchievement] Failed to clean up image', e)
    }
  }

  const { error } = await supabase.from('achievements').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteAchievement', error) }

  revalidatePath('/admin/achievements')
  revalidatePath('/achievements')
  revalidatePath('/')
  return { success: true }
}

export async function reorderAchievements(items: { id: string; display_order: number }[]) {
  await requireAdmin()
  if (!Array.isArray(items) || !items.every((i) => i && isValidUuid(i.id))) {
    return { error: 'Invalid achievement IDs.' }
  }

  const supabase = await createClient()
  await Promise.all(
    items.slice(0, 200).map((item) =>
      supabase
        .from('achievements')
        .update({ display_order: Number.isFinite(item.display_order) ? item.display_order : 0 })
        .eq('id', item.id)
    )
  )

  revalidatePath('/admin/achievements')
  revalidatePath('/achievements')
  revalidatePath('/')
  return { success: true }
}
