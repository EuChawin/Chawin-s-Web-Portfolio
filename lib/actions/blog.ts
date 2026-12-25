'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import { generateSlug, estimateReadingTime } from '@/lib/utils/slug'
import {
  isValidUuid,
  safeParseStringArray,
  validateUploadFile,
  sanitizeHtml,
  safeActionError,
} from '@/lib/security/validation'

const IMAGE_MIMES = ['image/webp', 'image/jpeg', 'image/png', 'image/gif']
const MAX_IMAGE_BYTES = 10 * 1024 * 1024
const VALID_STATUSES = ['draft', 'published', 'archived'] as const

export async function createBlogPost(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 250)
  if (!title) return { error: 'Title is required.' }

  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const content = sanitizeHtml(String(formData.get('content') || '').slice(0, 100_000))

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile('blog-images', `${slug}/cover.webp`, coverFile, coverFile.type)
    if ('error' in result) return { error: safeActionError('createBlogPost.upload', result.error) }
    cover_image_url = result.url
  }

  const statusRaw = String(formData.get('status') || 'draft')
  const status = (VALID_STATUSES as readonly string[]).includes(statusRaw) ? statusRaw : 'draft'
  const published_at_input = String(formData.get('published_at') || '').trim()

  let published_at = published_at_input || null
  if (status === 'published' && !published_at) {
    published_at = new Date().toISOString()
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      slug,
      title,
      excerpt: String(formData.get('excerpt') || '').trim().slice(0, 1000) || undefined,
      content,
      tags: safeParseStringArray(formData.get('tags') as string),
      category: String(formData.get('category') || '').trim().slice(0, 80) || undefined,
      reading_time_minutes: estimateReadingTime(content),
      status,
      published_at,
      is_featured: formData.get('is_featured') === 'true',
      cover_image_url,
    })
    .select()
    .single()

  if (error) return { error: safeActionError('createBlogPost', error) }
  revalidatePath('/admin/blog')
  revalidatePath('/blog')
  return { data }
}

export async function updateBlogPost(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid post ID.' }

  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 250)
  if (!title) return { error: 'Title is required.' }

  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const content = sanitizeHtml(String(formData.get('content') || '').slice(0, 100_000))

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile('blog-images', `${slug}/cover.webp`, coverFile, coverFile.type)
    if ('error' in result) return { error: safeActionError('updateBlogPost.upload', result.error) }
    cover_image_url = result.url
  }

  const statusRaw = String(formData.get('status') || 'draft')
  const status = (VALID_STATUSES as readonly string[]).includes(statusRaw) ? statusRaw : 'draft'
  const published_at_input = String(formData.get('published_at') || '').trim()

  let published_at = published_at_input || null
  if (status === 'published' && !published_at) {
    published_at = new Date().toISOString()
  }

  const update: Record<string, unknown> = {
    slug,
    title,
    excerpt: String(formData.get('excerpt') || '').trim().slice(0, 1000) || null,
    content,
    tags: safeParseStringArray(formData.get('tags') as string),
    category: String(formData.get('category') || '').trim().slice(0, 80) || null,
    reading_time_minutes: estimateReadingTime(content),
    status,
    published_at,
    is_featured: formData.get('is_featured') === 'true',
  }
  if (cover_image_url) update.cover_image_url = cover_image_url

  const { error } = await supabase.from('blog_posts').update(update).eq('id', id)
  if (error) return { error: safeActionError('updateBlogPost', error) }

  revalidatePath('/admin/blog')
  revalidatePath(`/admin/blog/${id}`)
  revalidatePath('/blog')
  revalidatePath(`/blog/${slug}`)
  return { success: true }
}

export async function archiveBlogPost(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid post ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('blog_posts')
    .update({ archived_at: new Date().toISOString(), status: 'archived' })
    .eq('id', id)
  if (error) return { error: safeActionError('archiveBlogPost', error) }
  revalidatePath('/admin/blog')
  revalidatePath('/blog')
  return { success: true }
}
