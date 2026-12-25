-- 009_create_inquiries.sql
-- Structured project inquiry CRM table for Studio Chawin.
-- Public submissions flow exclusively through /api/inquiries (server-validated,
-- rate-limited, honeypot-protected) using the service role key.

CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 160),
  company text,
  service_type text NOT NULL CHECK (service_type IN ('web-development', 'ai-automation', 'software-mvp', 'care-retainer', 'consulting', 'other')),
  market text NOT NULL DEFAULT 'THB' CHECK (market IN ('THB', 'USD')),
  budget_range text,
  timeline text,
  project_summary text NOT NULL CHECK (char_length(project_summary) BETWEEN 10 AND 4000),
  source_channel text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'scoping', 'won', 'archived')),
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status_created_at
  ON public.inquiries (status, created_at DESC);

DROP TRIGGER IF EXISTS set_inquiries_updated_at ON public.inquiries;
CREATE TRIGGER set_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.inquiries FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.inquiries TO authenticated;
GRANT ALL ON TABLE public.inquiries TO service_role;

DROP POLICY IF EXISTS "Admin full access to inquiries" ON public.inquiries;
CREATE POLICY "Admin full access to inquiries"
  ON public.inquiries
  FOR ALL
  TO authenticated
  USING ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'))
  WITH CHECK ((SELECT (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'));
