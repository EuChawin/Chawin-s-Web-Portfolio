'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth/admin'
import { createClient } from '@/lib/supabase/server'
import { uploadFile } from '@/lib/supabase/storage'
import {
  isValidUuid,
  validateUploadFile,
  sanitizeFilename,
  safeActionError,
} from '@/lib/security/validation'

const MAX_RESUME_BYTES = 10 * 1024 * 1024

export async function uploadResumeFile(formData: FormData) {
  await requireAdmin()
  const supabase = await createClient()

  const file = formData.get('file') as File | null
  if (!file) return { error: 'No file provided' }

  const check = validateUploadFile(file, ['application/pdf'], MAX_RESUME_BYTES)
  if (!check.ok) return { error: check.error }

  const dateStr = new Date().toISOString().split('T')[0]
  const safeName = sanitizeFilename(file.name, 'resume.pdf')
  const fileName = `${dateStr}-${safeName.toLowerCase().endsWith('.pdf') ? safeName : `${safeName}.pdf`}`
  const path = `versions/${fileName}`

  const result = await uploadFile('resume-files', path, file, 'application/pdf')
  if ('error' in result) return { error: safeActionError('uploadResumeFile.upload', result.error) }

  const { data, error } = await supabase
    .from('resume_files')
    .insert({
      file_name: safeName,
      file_url: result.url,
      label: String(formData.get('label') || safeName).trim().slice(0, 120),
      notes: String(formData.get('version_notes') || '').trim().slice(0, 1000) || null,
      file_size_bytes: file.size,
      is_active: formData.get('is_active') === 'true',
    })
    .select()
    .single()

  if (error) return { error: safeActionError('uploadResumeFile', error) }

  revalidatePath('/admin/resume')
  revalidatePath('/resume')
  return { data }
}

export async function setActiveResumeFile(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid resume file ID.' }

  const supabase = await createClient()
  const { error } = await supabase
    .from('resume_files')
    .update({ is_active: true })
    .eq('id', id)

  if (error) return { error: safeActionError('setActiveResumeFile', error) }
  revalidatePath('/admin/resume')
  revalidatePath('/resume')
  return { success: true }
}

export async function deleteResumeFile(id: string) {
  await requireAdmin()
  if (!isValidUuid(id)) return { error: 'Invalid resume file ID.' }

  const supabase = await createClient()
  const { data: fileItem } = await supabase
    .from('resume_files')
    .select('file_url, is_active')
    .eq('id', id)
    .single()

  if (!fileItem) {
    return { error: 'Resume file not found.' }
  }

  if (fileItem.is_active) {
    return { error: 'Cannot delete the active resume. Set another file as active first.' }
  }

  if (fileItem.file_url) {
    const parts = fileItem.file_url.split('/resume-files/')
    if (parts.length > 1) {
      const storagePath = parts[1].split('?')[0]
      if (storagePath) {
        await supabase.storage.from('resume-files').remove([storagePath])
      }
    }
  }

  const { error } = await supabase.from('resume_files').delete().eq('id', id)
  if (error) return { error: safeActionError('deleteResumeFile', error) }

  revalidatePath('/admin/resume')
  revalidatePath('/resume')
  return { success: true }
}
