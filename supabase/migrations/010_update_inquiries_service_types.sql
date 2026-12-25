-- 010_update_inquiries_service_types.sql
-- Expand inquiries.service_type CHECK constraint for Studio Chawin's focused
-- website offerings while retaining legacy values for backward compatibility.

ALTER TABLE public.inquiries
  DROP CONSTRAINT IF EXISTS inquiries_service_type_check;

ALTER TABLE public.inquiries
  ADD CONSTRAINT inquiries_service_type_check
  CHECK (
    service_type IN (
      'landing-pages',
      'business-websites',
      'website-refresh',
      'care-retainer',
      'other',
      'web-development',
      'ai-automation',
      'software-mvp',
      'consulting'
    )
  );
