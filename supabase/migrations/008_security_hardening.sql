-- ============================================================
-- Migration 008: Security Hardening
--
-- Hardens:
--   1. Non-user-editable admin role claim in auth.users.raw_app_meta_data
--   2. Function search_path & SECURITY DEFINER exposure (fixes Security Advisor lints)
--   3. Least-privilege PostgreSQL table grants for anon / authenticated
--   4. Strict TO authenticated + app_metadata.role = 'admin' RLS policies on all 16 public tables
--   5. Strict TO authenticated + app_metadata.role = 'admin' RLS policies on storage.objects
--   6. Cleans up stray typo in activities.provider
-- ============================================================

-- 1. Grant admin claim in app_metadata (NOT user_metadata, which users can edit)
UPDATE auth.users
SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
WHERE email = 'annonloumitzi@gmail.com';

-- 2. Fix Security Advisor warnings on functions
ALTER FUNCTION public.handle_updated_at() SET search_path = public;

REVOKE ALL ON FUNCTION public.ensure_single_active_resume() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

ALTER FUNCTION public.get_published_blog_posts(INT, INT, TEXT, TEXT) SECURITY INVOKER;

REVOKE ALL ON FUNCTION public.increment_blog_view_count(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_blog_view_count(TEXT) TO service_role;

-- 3. Revoke excessive PostgreSQL table grants
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE TRUNCATE, REFERENCES, TRIGGER ON ALL TABLES IN SCHEMA public FROM authenticated;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLES FROM anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  REVOKE TRUNCATE, REFERENCES, TRIGGER ON TABLES FROM authenticated;

-- 4. Replace overly broad RLS policies on all 16 public tables

-- achievements
DROP POLICY IF EXISTS "Admin: manage achievements" ON public.achievements;
DROP POLICY IF EXISTS "Public: view published achievements" ON public.achievements;
CREATE POLICY "Public: view published achievements"
  ON public.achievements FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "Admin: manage achievements"
  ON public.achievements FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- activities
DROP POLICY IF EXISTS "Admin: manage all activities" ON public.activities;
DROP POLICY IF EXISTS "Public: view published non-archived activities" ON public.activities;
CREATE POLICY "Public: view published non-archived activities"
  ON public.activities FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE AND archived_at IS NULL);
CREATE POLICY "Admin: manage all activities"
  ON public.activities FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- activity_skills
DROP POLICY IF EXISTS "Admin: manage activity skills" ON public.activity_skills;
DROP POLICY IF EXISTS "Public: view activity skills for published activities" ON public.activity_skills;
CREATE POLICY "Public: view activity skills for published activities"
  ON public.activity_skills FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.activities a
      WHERE a.id = activity_skills.activity_id
        AND a.is_published = TRUE
        AND a.archived_at IS NULL
    )
  );
CREATE POLICY "Admin: manage activity skills"
  ON public.activity_skills FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- blog_posts
DROP POLICY IF EXISTS "Admin: manage all blog posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public: view published live blog posts" ON public.blog_posts;
CREATE POLICY "Public: view published live blog posts"
  ON public.blog_posts FOR SELECT
  TO anon, authenticated
  USING (
    status = 'published'
    AND published_at IS NOT NULL
    AND published_at <= NOW()
    AND archived_at IS NULL
  );
CREATE POLICY "Admin: manage all blog posts"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- certifications
DROP POLICY IF EXISTS "Admin: manage certifications" ON public.certifications;
DROP POLICY IF EXISTS "Public: view published certifications" ON public.certifications;
CREATE POLICY "Public: view published certifications"
  ON public.certifications FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "Admin: manage certifications"
  ON public.certifications FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- currently
DROP POLICY IF EXISTS "Admin: manage currently" ON public.currently;
DROP POLICY IF EXISTS "Public: view active currently items" ON public.currently;
CREATE POLICY "Public: view active currently items"
  ON public.currently FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE);
CREATE POLICY "Admin: manage currently"
  ON public.currently FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- gallery
DROP POLICY IF EXISTS "Admin: manage all gallery items including private" ON public.gallery;
DROP POLICY IF EXISTS "Public: view public published gallery items" ON public.gallery;
CREATE POLICY "Public: view public published gallery items"
  ON public.gallery FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE AND is_public = TRUE);
CREATE POLICY "Admin: manage all gallery items including private"
  ON public.gallery FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- gallery_categories
DROP POLICY IF EXISTS "gallery_categories_admin_all" ON public.gallery_categories;
DROP POLICY IF EXISTS "gallery_categories_public_read" ON public.gallery_categories;
CREATE POLICY "gallery_categories_public_read"
  ON public.gallery_categories FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "gallery_categories_admin_all"
  ON public.gallery_categories FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- profiles
DROP POLICY IF EXISTS "Admin: manage profile" ON public.profiles;
DROP POLICY IF EXISTS "Public: view profile" ON public.profiles;
CREATE POLICY "Public: view profile"
  ON public.profiles FOR SELECT
  TO anon, authenticated
  USING (TRUE);
CREATE POLICY "Admin: manage profile"
  ON public.profiles FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- project_gallery
DROP POLICY IF EXISTS "Admin: manage project gallery" ON public.project_gallery;
DROP POLICY IF EXISTS "Public: view project gallery for published content" ON public.project_gallery;
CREATE POLICY "Public: view project gallery for published content"
  ON public.project_gallery FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_gallery.project_id
        AND p.is_published = TRUE
        AND p.archived_at IS NULL
    )
    AND EXISTS (
      SELECT 1 FROM public.gallery g
      WHERE g.id = project_gallery.gallery_id
        AND g.is_published = TRUE
        AND g.is_public = TRUE
    )
  );
CREATE POLICY "Admin: manage project gallery"
  ON public.project_gallery FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- project_skills
DROP POLICY IF EXISTS "Admin: manage project skills" ON public.project_skills;
DROP POLICY IF EXISTS "Public: view project skills for published projects" ON public.project_skills;
CREATE POLICY "Public: view project skills for published projects"
  ON public.project_skills FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_skills.project_id
        AND p.is_published = TRUE
        AND p.archived_at IS NULL
    )
  );
CREATE POLICY "Admin: manage project skills"
  ON public.project_skills FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- projects
DROP POLICY IF EXISTS "Admin: manage all projects" ON public.projects;
DROP POLICY IF EXISTS "Public: view published non-archived projects" ON public.projects;
CREATE POLICY "Public: view published non-archived projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE AND archived_at IS NULL);
CREATE POLICY "Admin: manage all projects"
  ON public.projects FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- resume
DROP POLICY IF EXISTS "Admin: manage resume sections" ON public.resume;
DROP POLICY IF EXISTS "Public: view published resume sections" ON public.resume;
CREATE POLICY "Public: view published resume sections"
  ON public.resume FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "Admin: manage resume sections"
  ON public.resume FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- resume_files
DROP POLICY IF EXISTS "Admin: manage all resume files" ON public.resume_files;
DROP POLICY IF EXISTS "Public: view active resume file" ON public.resume_files;
CREATE POLICY "Public: view active resume file"
  ON public.resume_files FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE);
CREATE POLICY "Admin: manage all resume files"
  ON public.resume_files FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- skills
DROP POLICY IF EXISTS "Admin: manage skills" ON public.skills;
DROP POLICY IF EXISTS "Public: view published skills" ON public.skills;
CREATE POLICY "Public: view published skills"
  ON public.skills FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "Admin: manage skills"
  ON public.skills FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- timeline
DROP POLICY IF EXISTS "Admin: manage timeline" ON public.timeline;
DROP POLICY IF EXISTS "Public: view published timeline" ON public.timeline;
CREATE POLICY "Public: view published timeline"
  ON public.timeline FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);
CREATE POLICY "Admin: manage timeline"
  ON public.timeline FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));

-- 5. Harden storage.objects admin policies
DROP POLICY IF EXISTS "Admin write: public buckets" ON storage.objects;
DROP POLICY IF EXISTS "Admin update: public buckets" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete: public buckets" ON storage.objects;
DROP POLICY IF EXISTS "Admin read: gallery all folders" ON storage.objects;
DROP POLICY IF EXISTS "Admin write: gallery" ON storage.objects;
DROP POLICY IF EXISTS "Admin update: gallery" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete: gallery" ON storage.objects;
DROP POLICY IF EXISTS "Admin only: resume-files read" ON storage.objects;
DROP POLICY IF EXISTS "Admin only: resume-files write" ON storage.objects;
DROP POLICY IF EXISTS "Admin only: resume-files update" ON storage.objects;
DROP POLICY IF EXISTS "Admin only: resume-files delete" ON storage.objects;

CREATE POLICY "Admin write: public buckets"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
    AND bucket_id IN (
      'profile-images', 'project-images', 'activity-images',
      'certification-images', 'achievement-images', 'blog-images',
      'skill-icons', 'organization-logos'
    )
  );

CREATE POLICY "Admin update: public buckets"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
    AND bucket_id IN (
      'profile-images', 'project-images', 'activity-images',
      'certification-images', 'achievement-images', 'blog-images',
      'skill-icons', 'organization-logos'
    )
  )
  WITH CHECK (
    (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
    AND bucket_id IN (
      'profile-images', 'project-images', 'activity-images',
      'certification-images', 'achievement-images', 'blog-images',
      'skill-icons', 'organization-logos'
    )
  );

CREATE POLICY "Admin delete: public buckets"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
    AND bucket_id IN (
      'profile-images', 'project-images', 'activity-images',
      'certification-images', 'achievement-images', 'blog-images',
      'skill-icons', 'organization-logos'
    )
  );

CREATE POLICY "Admin read: gallery all folders"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'gallery-images'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin write: gallery"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'gallery-images'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin update: gallery"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'gallery-images'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  )
  WITH CHECK (
    bucket_id = 'gallery-images'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin delete: gallery"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'gallery-images'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin only: resume-files read"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'resume-files'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin only: resume-files write"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'resume-files'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin only: resume-files update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'resume-files'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  )
  WITH CHECK (
    bucket_id = 'resume-files'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

CREATE POLICY "Admin only: resume-files delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'resume-files'
    AND (SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  );

-- 6. Fix stray typo in activities.provider
UPDATE public.activities
SET provider = 'King Mongkut''s Institute of Technology Ladkrabang'
WHERE slug = 'first-camp-pathway-2025'
  AND provider LIKE '%Description:%';
