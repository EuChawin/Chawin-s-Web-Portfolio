'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import { adminGetProfile } from '@/lib/supabase/admin-queries'
import {
  sanitizeUrl,
  validateUploadFile,
  safeActionError,
} from '@/lib/security/validation'

const AVATAR_MIMES = ['image/webp', 'image/jpeg', 'image/png', 'image/gif']
const MAX_AVATAR_BYTES = 5 * 1024 * 1024

function parseOptionalNumber(raw: FormDataEntryValue | null, min: number, max: number): number | undefined {
  if (raw === null || String(raw).trim() === '') return undefined
  const num = Number(raw)
  if (!Number.isFinite(num) || num < min || num > max) return undefined
  return num
}

export async function updateProfile(formData: FormData) {
  const user = await requireAdmin()
  const supabase = await createClient()

  const currentProfile = await adminGetProfile()
  if (!currentProfile) {
    return { error: 'Profile not found.' }
  }

  const avatarFile = formData.get('avatar') as File | null
  let avatar_url: string | undefined

  if (avatarFile && avatarFile.size > 0) {
    const check = validateUploadFile(avatarFile, AVATAR_MIMES, MAX_AVATAR_BYTES)
    if (!check.ok) return { error: check.error }
    const result = await uploadFile(
      'profile-images',
      `${user.id}/avatar.webp`,
      avatarFile,
      avatarFile.type
    )
    if ('error' in result) return { error: safeActionError('updateProfile.upload', result.error) }
    avatar_url = `${result.url}?v=${Date.now()}`
  }

  const existingMeta = (currentProfile.metadata as Record<string, unknown>) ?? {}

  const update: Record<string, unknown> = {
    full_name: String(formData.get('full_name') || '').trim().slice(0, 120),
    headline: String(formData.get('headline') || '').trim().slice(0, 200),
    bio_short: String(formData.get('bio_short') || '').trim().slice(0, 500),
    bio_long: String(formData.get('bio_long') || '').trim().slice(0, 10_000),
    location: String(formData.get('location') || '').trim().slice(0, 120),
    email: String(formData.get('email') || '').trim().slice(0, 150) || null,
    github_url: sanitizeUrl(formData.get('github_url') as string),
    linkedin_url: sanitizeUrl(formData.get('linkedin_url') as string),
    twitter_url: sanitizeUrl(formData.get('twitter_url') as string),
    gpa: String(formData.get('gpa') || '').trim().slice(0, 10) || null,
    metadata: {
      ...existingMeta,
      ielts_score: parseOptionalNumber(formData.get('ielts_score'), 0, 9),
      certifications_count: parseOptionalNumber(formData.get('certifications_count'), 0, 500),
      projects_count: parseOptionalNumber(formData.get('projects_count'), 0, 500),
    },
  }
  if (avatar_url) update.avatar_url = avatar_url

  const { error } = await supabase
    .from('profiles')
    .update(update)
    .eq('id', currentProfile.id)
  if (error) return { error: safeActionError('updateProfile', error) }

  revalidatePath('/admin/profile')
  revalidatePath('/')
  revalidatePath('/about')
  return { success: true }
}
