import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/auth/admin'
import { redirect } from 'next/navigation'
import { InquiriesManager } from './_components/InquiriesManager'
import type { Inquiry } from '@/lib/types/database'

export const dynamic = 'force-dynamic'

export default async function AdminInquiriesPage() {
  try {
    await requireAdmin()
  } catch {
    redirect('/admin/login')
  }

  const supabase = await createClient()
  const { data } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })

  const inquiries = (data ?? []) as Inquiry[]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-h2 mb-1" style={{ color: 'var(--text-primary)' }}>
          Inquiries &amp; Messages
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Unified inbox for Origoform project inquiries and personal portfolio contact messages.
        </p>
      </div>
      <InquiriesManager initialInquiries={inquiries} />
    </div>
  )
}
