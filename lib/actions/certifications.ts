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

export async function addCertification(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  let cover_image_url: string | undefined
  const imageFile = formData.get('image') as File | null
  if (imageFile && imageFile.size > 0) {
    const check = validateUploadFile(imageFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const path = `certifications/${Date.now()}-${sanitizeFilename(imageFile.name, 'cert.webp')}`
    const result = await uploadFile('certification-images', path, imageFile, imageFile.type)
    if ('error' in result) return { error: safeActionError('addCertification.upload', result.error) }
    cover_image_url = result.url
  }

  const { error } = await supabase.from('certifications').insert({
    name: String(formData.get('name') || '').trim().slice(0, 200),
    issuer: String(formData.get('issuer') || '').trim().slice(0, 200),
    issue_date: String(formData.get('issue_date') || '').trim() || null,
    expiry_date: String(formData.get('expiry_date') || '').trim() || undefined,
    credential_id: String(formData.get('credential_id') || '').trim().slice(0, 120) || undefined,
    credential_url: sanitizeUrl(formData.get('credential_url') as string) || undefined,
    cover_image_url,
    is_published: formData.get('is_published') === 'true',
    display_order: parseInt(String(formData.get('display_order') || '0'), 10) || 0,
  })

  if (error) return { error: safeActionError('addCertification', error) }
  revalidatePath('/admin/certifications')
  revalidatePath('/certifications')
  revalidatePath('/')
  return { success: true }
}

export async function updateCertification(id: string, formData: FormData) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid certification ID.' }

  const supabase = await createClient()

  const updateData: Record<string, unknown> = {
    name: String(formData.get('name') || '').trim().slice(0, 200),
    issuer: String(formData.get('issuer') || '').trim().slice(0, 200),
    issue_date: String(formData.get('issue_date') || '').trim() || null,
    expiry_date: String(formData.get('expiry_date') || '').trim() || null,
    credential_id: String(formData.get('credential_id') || '').trim().slice(0, 120) || null,
    credential_url: sanitizeUrl(formData.get('credential_url') as string),
    is_published: formData.get('is_published') === 'true',
  }

  const imageFile = formData.get('image') as File | null
  if (imageFile && imageFile.size > 0) {
    const check = validateUploadFile(imageFile, IMAGE_MIMES, MAX_IMAGE_BYTES)
    if (!check.ok) return { error: check.error }
    const path = `certifications/${Date.now()}-${sanitizeFilename(imageFile.name, 'cert.webp')}`
    const result = await uploadFile('certification-images', path, imageFile, imageFile.type)
    if ('error' in result) return { error: safeActionError('updateCertification.upload', result.error) }
    updateData.cover_image_url = result.url
  }

  const { error } = await supabase.from('certifications').update(updateData).eq('id', id)
  if (error) return { error: safeActionError('updateCertification', error) }
  revalidatePath('/admin/certifications')
  revalidatePath('/certifications')
  revalidatePath('/')
  return { success: true }
}

export async function deleteCertification(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid certification ID.' }

  const supabase = await createClient()
  const { error } = await supabase.from('certifications').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteCertification', error) }

  revalidatePath('/admin/certifications')
  revalidatePath('/certifications')
  revalidatePath('/')
  return { success: true }
}
