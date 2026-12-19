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
const VALID_STATUSES = ['in_progress', 'completed', 'archived', 'concept'] as const

function parseSections(raw: string | null) {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((s) => s && typeof s === 'object')
      .slice(0, 30)
      .map((s, i) => ({
        title: typeof s.title === 'string' ? s.title.trim().slice(0, 120) : 'Section',
        content: typeof s.content === 'string' ? s.content.slice(0, 20_000) : '',
        order: typeof s.order === 'number' ? s.order : i,
        visible: typeof s.visible === 'boolean' ? s.visible : true,
      }))
  } catch {
    return []
  }
}

export async function createProject(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 200)
  if (!title) return { error: 'Title is required.' }

  const rawSlug = String(formData.get('slug') || '').trim()
  const slug = generateSlug(rawSlug || title)
  if (!slug) return { error: 'Invalid slug.' }

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile(
      'project-images',
      `${slug}/cover.webp`,
      coverFile,
      coverFile.type
    )
    if ('error' in result) return { error: safeActionError('createProject.upload', result.error) }
    cover_image_url = result.url
  }

  const statusRaw = String(formData.get('status') || 'completed')
  const status = (VALID_STATUSES as readonly string[]).includes(statusRaw) ? statusRaw : 'completed'

  const { data, error } = await supabase
    .from('projects')
    .insert({
      slug,
      title,
      tagline: String(formData.get('tagline') || '').trim().slice(0, 300) || undefined,
      description: String(formData.get('description') || '').trim().slice(0, 20_000) || undefined,
      demo_url: sanitizeUrl(formData.get('demo_url') as string) || undefined,
      repo_url: sanitizeUrl(formData.get('repo_url') as string) || undefined,
      tech_stack: safeParseStringArray(formData.get('tech_stack') as string),
      tags: safeParseStringArray(formData.get('tags') as string),
      status,
      start_date: String(formData.get('start_date') || '').trim() || undefined,
      end_date: String(formData.get('end_date') || '').trim() || undefined,
      is_featured: formData.get('is_featured') === 'true',
      is_published: formData.get('is_published') === 'true',
      metadata: { sections: parseSections(formData.get('metadata_sections') as string) },
      cover_image_url,
    })
    .select()
    .single()

  if (error) return { error: safeActionError('createProject', error) }

  revalidatePath('/admin/projects')
  revalidatePath('/projects')
  revalidatePath('/')
  return { data }
}

export async function updateProject(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid project ID.' }

  const supabase = await createClient()

  const title = String(formData.get('title') || '').trim().slice(0, 200)
  if (!title) return { error: 'Title is required.' }

  const slug = generateSlug(String(formData.get('slug') || title))
  if (!slug) return { error: 'Invalid slug.' }

  const coverFile = formData.get('cover_image') as File | null
  let cover_image_url: string | undefined

  if (coverFile && coverFile.size > 0) {
    const check = validateUploadFile(coverFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile(
      'project-images',
      `${slug}/cover.webp`,
      coverFile,
      coverFile.type
    )
    if ('error' in result) return { error: safeActionError('updateProject.upload', result.error) }
    cover_image_url = result.url
  }

  const statusRaw = String(formData.get('status') || 'completed')
  const status = (VALID_STATUSES as readonly string[]).includes(statusRaw) ? statusRaw : 'completed'

  const { data: currentProject } = await supabase
    .from('projects')
    .select('metadata')
    .eq('id', id)
    .single()

  const update: Record<string, unknown> = {
    slug,
    title,
    tagline: String(formData.get('tagline') || '').trim().slice(0, 300) || null,
    description: String(formData.get('description') || '').trim().slice(0, 20_000) || null,
    demo_url: sanitizeUrl(formData.get('demo_url') as string),
    repo_url: sanitizeUrl(formData.get('repo_url') as string),
    tech_stack: safeParseStringArray(formData.get('tech_stack') as string),
    tags: safeParseStringArray(formData.get('tags') as string),
    status,
    start_date: String(formData.get('start_date') || '').trim() || null,
    end_date: String(formData.get('end_date') || '').trim() || null,
    is_featured: formData.get('is_featured') === 'true',
    is_published: formData.get('is_published') === 'true',
    metadata: {
      ...((currentProject?.metadata as Record<string, unknown>) ?? {}),
      sections: parseSections(formData.get('metadata_sections') as string),
    },
  }
  if (cover_image_url) update.cover_image_url = cover_image_url

  const { error } = await supabase.from('projects').update(update).eq('id', id)
  if (error) return { error: safeActionError('updateProject', error) }

  revalidatePath('/admin/projects')
  revalidatePath(`/admin/projects/${id}`)
  revalidatePath('/projects')
  revalidatePath(`/projects/${slug}`)
  revalidatePath('/')
  return { success: true }
}

export async function toggleProjectPublish(id: string, is_published: boolean) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid project ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('projects')
    .update({ is_published: Boolean(is_published) })
    .eq('id', id)
  if (error) return { error: safeActionError('toggleProjectPublish', error) }

  revalidatePath('/admin/projects')
  revalidatePath('/projects')
  revalidatePath('/')
  return { success: true }
}

export async function archiveProject(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid project ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('projects')
    .update({ archived_at: new Date().toISOString(), is_published: false })
    .eq('id', id)
  if (error) return { error: safeActionError('archiveProject', error) }

  revalidatePath('/admin/projects')
  revalidatePath('/projects')
  revalidatePath('/')
  return { success: true }
}
