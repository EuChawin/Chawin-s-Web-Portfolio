import { adminGetProjectById } from '@/lib/supabase/admin-queries'
import { isValidUuid } from '@/lib/security/validation'
import { ProjectForm } from '../_components/ProjectForm'
import { notFound } from 'next/navigation'

export const metadata = { title: 'Edit Project | Admin CMS' }

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!isValidUuid(id)) {
    notFound()
  }
  const project = await adminGetProjectById(id)

  if (!project) {
    notFound()
  }

  return <ProjectForm initialData={project} isEdit />
}
