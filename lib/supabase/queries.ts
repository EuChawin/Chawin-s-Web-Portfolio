// lib/supabase/queries.ts
// Reusable typed query helpers for all public pages.
// All these run as the anon user — RLS filters automatically.
// Uses createAnonClient() which has NO cookie dependency, making it safe
// to call from generateStaticParams() and other build-time contexts.

import { createAnonClient } from '@/lib/supabase/anon'
import type {
  Profile, Currently, Skill, TimelineItem, Project,
  Activity, Certification, Achievement, BlogPost,
  GalleryCategoryDB, ResumeSection, ResumeFile
} from '@/lib/types/database'
import type { GalleryItem } from '@/lib/types'

function logQueryError(name: string, error: { message?: string; code?: string } | null) {
  if (!error) return
  // Ignore PGRST116 (0 rows on .single()) since null is an expected return value
  if (error.code === 'PGRST116') return
  console.error(`[supabase:queries:${name}]`, error.message || error)
}

// ─── Profile ─────────────────────────────────────────────────
export async function getProfile(): Promise<Profile | null> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, display_name, email, headline, bio_short, bio_long, avatar_url, location, website_url, github_url, linkedin_url, twitter_url, instagram_url, resume_url, gpa, metadata, created_at, updated_at')
    .limit(1)
    .single()
  logQueryError('getProfile', error)
  return (data as Profile | null) ?? null
}

// ─── Currently ───────────────────────────────────────────────
export async function getCurrentlyItems(): Promise<Currently[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('currently')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true })
  logQueryError('getCurrentlyItems', error)
  return data ?? []
}

// ─── Skills ──────────────────────────────────────────────────
export async function getPublishedSkills(): Promise<Skill[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
  logQueryError('getPublishedSkills', error)
  return data ?? []
}

// ─── Timeline ────────────────────────────────────────────────
export async function getPublishedTimeline(): Promise<TimelineItem[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('timeline')
    .select('*')
    .eq('is_published', true)
    .order('start_date', { ascending: false })
  logQueryError('getPublishedTimeline', error)
  return data ?? []
}

// ─── Projects ────────────────────────────────────────────────
export async function getPublishedProjects(): Promise<Project[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .is('archived_at', null)
    .order('display_order', { ascending: true })
  logQueryError('getPublishedProjects', error)
  return data ?? []
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .eq('is_featured', true)
    .is('archived_at', null)
    .order('display_order', { ascending: true })
    .limit(3)
  logQueryError('getFeaturedProjects', error)
  return data ?? []
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .is('archived_at', null)
    .single()
  logQueryError('getProjectBySlug', error)
  return data
}

// ─── Activities ──────────────────────────────────────────────
export async function getPublishedActivities(): Promise<Activity[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .eq('is_published', true)
    .is('archived_at', null)
    .order('start_date', { ascending: false })
  logQueryError('getPublishedActivities', error)
  return data ?? []
}

export async function getActivityBySlug(slug: string): Promise<Activity | null> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .is('archived_at', null)
    .single()
  logQueryError('getActivityBySlug', error)
  return data
}

// ─── Certifications ──────────────────────────────────────────
export async function getPublishedCertifications(): Promise<Certification[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('certifications')
    .select('*')
    .eq('is_published', true)
    .order('issue_date', { ascending: false })
  logQueryError('getPublishedCertifications', error)
  return data ?? []
}

// ─── Achievements ────────────────────────────────────────────
export async function getPublishedAchievements(): Promise<Achievement[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('achievements')
    .select('*')
    .eq('is_published', true)
    .order('awarded_date', { ascending: false })
  logQueryError('getPublishedAchievements', error)
  return data ?? []
}

// ─── Blog Posts ──────────────────────────────────────────────
export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('id, slug, title, excerpt, cover_image_url, tags, category, reading_time_minutes, published_at, is_featured, view_count, status, created_at, updated_at, metadata, archived_at')
    .eq('status', 'published')
    .is('archived_at', null)
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
  logQueryError('getPublishedBlogPosts', error)
  return (data ?? []) as BlogPost[]
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .is('archived_at', null)
    .lte('published_at', new Date().toISOString())
    .single()
  logQueryError('getBlogPostBySlug', error)
  return data
}

// ─── Gallery ─────────────────────────────────────────────────
export async function getPublishedGalleryCategories(): Promise<GalleryCategoryDB[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('gallery_categories')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
  logQueryError('getPublishedGalleryCategories', error)
  return data ?? []
}

export async function getPublicGallery(
  options?: { page?: number; limit?: number; categoryId?: string }
): Promise<{ data: GalleryItem[]; count: number }> {
  const supabase = createAnonClient()
  let query = supabase
    .from('gallery')
    .select('*, category_data:gallery_categories(*)', { count: 'exact' })
    .eq('is_published', true)
    .eq('is_public', true)

  if (options?.categoryId) {
    query = query.eq('category_id', options.categoryId)
  }

  query = query
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (options?.page && options?.limit) {
    const from = (options.page - 1) * options.limit
    const to = from + options.limit - 1
    query = query.range(from, to)
  }

  const { data, count, error } = await query
  logQueryError('getPublicGallery', error)
  return { data: (data as unknown as GalleryItem[]) ?? [], count: count ?? 0 }
}

// ─── Resume ──────────────────────────────────────────────────
export async function getPublishedResumeSections(): Promise<ResumeSection[]> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('resume')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
  logQueryError('getPublishedResumeSections', error)
  return data ?? []
}

export async function getActiveResumeFile(): Promise<ResumeFile | null> {
  const supabase = createAnonClient()
  const { data, error } = await supabase
    .from('resume_files')
    .select('*')
    .eq('is_active', true)
    .single()
  logQueryError('getActiveResumeFile', error)
  return data
}
