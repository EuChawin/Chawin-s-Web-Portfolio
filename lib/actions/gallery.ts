'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import type { GalleryCategoryInsert, GalleryCategoryUpdate } from '@/lib/types/database'
import {
  isValidUuid,
  sanitizeUrl,
  safeParseStringArray,
  validateUploadFile,
  safeActionError,
} from '@/lib/security/validation'
import { generateSlug } from '@/lib/utils/slug'

const GALLERY_MIMES = [
  'image/webp',
  'image/jpeg',
  'image/png',
  'image/gif',
  'video/mp4',
  'video/webm',
]
const MIME_TO_EXT: Record<string, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
}
const MAX_GALLERY_BYTES = 20 * 1024 * 1024

function extractGalleryLocation(fileUrl: string): { bucket: 'gallery-images' | 'gallery-private'; path: string } | null {
  if (!fileUrl) return null
  if (fileUrl.includes('/gallery-private/')) {
    const p = fileUrl.split('/gallery-private/')[1]?.split('?')[0]
    return p ? { bucket: 'gallery-private', path: p } : null
  }
  if (fileUrl.includes('/gallery-images/')) {
    const p = fileUrl.split('/gallery-images/')[1]?.split('?')[0]
    return p ? { bucket: 'gallery-images', path: p } : null
  }
  if (fileUrl.startsWith('private/')) {
    return { bucket: 'gallery-private', path: fileUrl.split('?')[0] }
  }
  return null
}

// ─── Categories ─────────────────────────────────────────────────────────────

export async function createGalleryCategory(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 120)
  if (!title) return { error: 'Title is required.' }
  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const insert: GalleryCategoryInsert = {
    title,
    slug,
    description: String(formData.get('description') || '').trim().slice(0, 1000) || null,
    cover_image_url: sanitizeUrl(formData.get('cover_image_url') as string),
    sort_order: parseInt(String(formData.get('sort_order') || '0'), 10) || 0,
    is_published: formData.get('is_published') === 'true',
  }

  const { error } = await supabase.from('gallery_categories').insert(insert)
  if (error) return { error: safeActionError('createGalleryCategory', error) }
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function updateGalleryCategory(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid category ID.' }

  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 120)
  const slugRaw = String(formData.get('slug') || '').trim()

  const update: GalleryCategoryUpdate = {
    title: title || undefined,
    slug: slugRaw ? generateSlug(slugRaw) || undefined : undefined,
    description: String(formData.get('description') || '').trim().slice(0, 1000) || null,
    cover_image_url: sanitizeUrl(formData.get('cover_image_url') as string),
  }

  if (formData.has('sort_order')) {
    update.sort_order = parseInt(String(formData.get('sort_order')), 10) || 0
  }
  if (formData.has('is_published')) {
    update.is_published = formData.get('is_published') === 'true'
  }

  const { error } = await supabase.from('gallery_categories').update(update).eq('id', id)
  if (error) return { error: safeActionError('updateGalleryCategory', error) }
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function deleteGalleryCategory(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid category ID.' }

  const supabase = await createClient()
  const { error } = await supabase.from('gallery_categories').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteGalleryCategory', error) }
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function reorderGalleryCategories(orderedIds: string[]) {
  await requireAdmin()
  if (!Array.isArray(orderedIds) || !orderedIds.every(isValidUuid)) {
    return { error: 'Invalid category IDs.' }
  }

  const supabase = await createClient()
  await Promise.all(
    orderedIds.slice(0, 200).map((catId, i) =>
      supabase.from('gallery_categories').update({ sort_order: i }).eq('id', catId)
    )
  )
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

// ─── Gallery Items ──────────────────────────────────────────────────────────

export async function uploadGalleryItem(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const file = formData.get('file') as File | null
  if (!file) return { error: 'No file provided' }

  const check = validateUploadFile(file, GALLERY_MIMES, MAX_GALLERY_BYTES)
  if (!check.ok) return { error: check.error }

  const isPublic = formData.get('is_public') === 'true'
  const bucket = isPublic ? 'gallery-images' : 'gallery-private'
  const subfolder = isPublic ? 'public' : 'private'

  const date = new Date()
  const yearMonth = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}`
  const safeExt = MIME_TO_EXT[file.type] || 'bin'
  const fileName = `${crypto.randomUUID()}.${safeExt}`
  const path = `${subfolder}/${yearMonth}/${fileName}`

  const result = await uploadFile(bucket, path, file, file.type)
  if ('error' in result) return { error: safeActionError('uploadGalleryItem.upload', result.error) }
  const storedUrl = isPublic ? result.url : path

  const categoryIdRaw = String(formData.get('category_id') || '').trim()
  const category_id = categoryIdRaw && isValidUuid(categoryIdRaw) ? categoryIdRaw : null

  const { data, error } = await supabase
    .from('gallery')
    .insert({
      title: String(formData.get('title') || '').trim().slice(0, 200) || undefined,
      description: String(formData.get('description') || '').trim().slice(0, 2000) || undefined,
      file_url: storedUrl,
      thumbnail_url: storedUrl,
      file_type: file.type.startsWith('video/') ? 'video' : 'image',
      category: String(formData.get('category') || '').trim().slice(0, 80) || undefined,
      category_id,
      tags: safeParseStringArray(formData.get('tags') as string),
      taken_at: String(formData.get('taken_at') || '').trim() || undefined,
      location: String(formData.get('location') || '').trim().slice(0, 120) || undefined,
      is_public: isPublic,
      is_published: formData.get('is_published') === 'true',
      is_featured: formData.get('is_featured') === 'true',
    })
    .select()
    .single()

  if (error) return { error: safeActionError('uploadGalleryItem', error) }
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { data }
}

export async function updateGalleryItem(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid gallery item ID.' }

  const supabase = await createClient()

  const categoryIdRaw = String(formData.get('category_id') || '').trim()
  const category_id = categoryIdRaw && isValidUuid(categoryIdRaw) ? categoryIdRaw : null

  const update: Record<string, unknown> = {
    title: String(formData.get('title') || '').trim().slice(0, 200) || null,
    description: String(formData.get('description') || '').trim().slice(0, 2000) || null,
    category: String(formData.get('category') || '').trim().slice(0, 80) || null,
    category_id,
    tags: safeParseStringArray(formData.get('tags') as string),
    taken_at: String(formData.get('taken_at') || '').trim() || null,
    location: String(formData.get('location') || '').trim().slice(0, 120) || null,
  }

  if (formData.has('is_public')) update.is_public = formData.get('is_public') === 'true'
  if (formData.has('is_published')) update.is_published = formData.get('is_published') === 'true'
  if (formData.has('is_featured')) update.is_featured = formData.get('is_featured') === 'true'

  const { error } = await supabase.from('gallery').update(update).eq('id', id)
  if (error) return { error: safeActionError('updateGalleryItem', error) }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function deleteGalleryItem(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid gallery item ID.' }

  const supabase = await createClient()
  const { data: item } = await supabase.from('gallery').select('file_url').eq('id', id).single()

  const { error } = await supabase.from('gallery').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteGalleryItem', error) }

  if (item?.file_url) {
    try {
      const loc = extractGalleryLocation(item.file_url)
      if (loc) {
        await supabase.storage.from(loc.bucket).remove([loc.path])
      }
    } catch (e) {
      console.error('[deleteGalleryItem] Failed to delete file from storage', e)
    }
  }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

// ─── Bulk Operations ────────────────────────────────────────────────────────

export async function bulkDeleteGalleryItems(ids: string[]) {
  await requireAdmin()
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every(isValidUuid)) {
    return { error: 'Invalid gallery item IDs.' }
  }

  const supabase = await createClient()
  const safeIds = ids.slice(0, 100)
  const { data: items } = await supabase.from('gallery').select('file_url').in('id', safeIds)

  const { error } = await supabase.from('gallery').delete().in('id', safeIds)
  if (error) return { error: safeActionError('bulkDeleteGalleryItems', error) }

  if (items && items.length > 0) {
    try {
      const publicPaths: string[] = []
      const privatePaths: string[] = []
      for (const item of items) {
        const loc = extractGalleryLocation(item.file_url)
        if (!loc) continue
        if (loc.bucket === 'gallery-private') privatePaths.push(loc.path)
        else publicPaths.push(loc.path)
      }
      if (publicPaths.length > 0) {
        await supabase.storage.from('gallery-images').remove(publicPaths)
      }
      if (privatePaths.length > 0) {
        await supabase.storage.from('gallery-private').remove(privatePaths)
      }
    } catch (e) {
      console.error('[bulkDeleteGalleryItems] Failed to bulk delete storage files', e)
    }
  }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function bulkMoveGalleryItems(ids: string[], categoryId: string | null) {
  await requireAdmin()
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every(isValidUuid)) {
    return { error: 'Invalid gallery item IDs.' }
  }
  if (categoryId !== null && !isValidUuid(categoryId)) {
    return { error: 'Invalid category ID.' }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('gallery')
    .update({ category_id: categoryId })
    .in('id', ids.slice(0, 100))
  if (error) return { error: safeActionError('bulkMoveGalleryItems', error) }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function bulkTogglePublished(ids: string[], is_published: boolean) {
  await requireAdmin()
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every(isValidUuid)) {
    return { error: 'Invalid gallery item IDs.' }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('gallery')
    .update({ is_published: Boolean(is_published) })
    .in('id', ids.slice(0, 100))
  if (error) return { error: safeActionError('bulkTogglePublished', error) }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function bulkToggleFeatured(ids: string[], is_featured: boolean) {
  await requireAdmin()
  if (!Array.isArray(ids) || ids.length === 0 || !ids.every(isValidUuid)) {
    return { error: 'Invalid gallery item IDs.' }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('gallery')
    .update({ is_featured: Boolean(is_featured) })
    .in('id', ids.slice(0, 100))
  if (error) return { error: safeActionError('bulkToggleFeatured', error) }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function reorderGalleryItems(orderedIds: string[]) {
  await requireAdmin()
  if (!Array.isArray(orderedIds) || !orderedIds.every(isValidUuid)) {
    return { error: 'Invalid gallery item IDs.' }
  }

  const supabase = await createClient()
  await Promise.all(
    orderedIds.slice(0, 500).map((itemId, i) =>
      supabase.from('gallery').update({ display_order: i }).eq('id', itemId)
    )
  )
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}
