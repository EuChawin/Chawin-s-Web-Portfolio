'use server'

import { requireAdmin } from '@/lib/auth/admin'
import { uploadFile } from '@/lib/supabase/storage'
import { validateUploadFile, safeActionError } from '@/lib/security/validation'

const ALLOWED_IMAGE_MIMES = ['image/webp', 'image/jpeg', 'image/png', 'image/gif']
const MAX_EDITOR_IMAGE_BYTES = 10 * 1024 * 1024

export async function uploadImageFromEditor(formData: FormData) {
  try {
    await requireAdmin()
  } catch {
    return { error: 'Unauthorized' }
  }

  const file = formData.get('file') as File | null
  if (!file) {
    return { error: 'No file provided' }
  }

  const check = validateUploadFile(file, ALLOWED_IMAGE_MIMES, MAX_EDITOR_IMAGE_BYTES)
  if (!check.ok) {
    return { error: check.error }
  }

  const date = new Date()
  const path = `content/${date.getFullYear()}/${date.getMonth() + 1}/${crypto.randomUUID()}`

  try {
    const result = await uploadFile('blog-images', path, file, file.type)
    if ('error' in result) {
      return { error: safeActionError('uploadImageFromEditor', result.error) }
    }
    return result
  } catch (err) {
    return { error: safeActionError('uploadImageFromEditor', err) }
  }
}
