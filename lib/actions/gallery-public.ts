'use server'

import { getPublicGallery } from '@/lib/supabase/queries'
import { isValidUuid } from '@/lib/security/validation'

export async function fetchGalleryPage(page: number, categoryId?: string) {
  const safePage = Number.isInteger(page) ? Math.max(1, Math.min(page, 1000)) : 1

  if (categoryId !== undefined && categoryId !== '' && !isValidUuid(categoryId)) {
    return { data: [], count: 0 }
  }

  return getPublicGallery({
    page: safePage,
    limit: 20,
    categoryId: categoryId || undefined,
  })
}
