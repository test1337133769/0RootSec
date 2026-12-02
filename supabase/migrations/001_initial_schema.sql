-- ==============================================================================
-- 0RootSec Initial Database Schema & Row-Level Security (RLS)
-- Target: PostgreSQL / Supabase
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. User Roles Enum
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('admin', 'consultant', 'client');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- 2. Organizations (Isolated Tenant Boundary)
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  primary_domain TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. User Profiles (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  role public.user_role NOT NULL DEFAULT 'client',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Contact Inquiries (Public Intake)
CREATE TABLE IF NOT EXISTS public.contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  business_email TEXT NOT NULL,
  company TEXT NOT NULL,
  job_title TEXT NOT NULL,
  website_url TEXT,
  service_interested TEXT NOT NULL,
  project_description TEXT NOT NULL,
  preferred_contact_method TEXT NOT NULL,
  consent_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Security Assessment Requests (Scoping Intake)
CREATE TABLE IF NOT EXISTS public.assessment_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT UNIQUE NOT NULL,
  organization_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  assessment_type TEXT NOT NULL,
  number_of_assets TEXT NOT NULL,
  application_type TEXT NOT NULL,
  desired_timeline TEXT NOT NULL,
  scope_description TEXT NOT NULL,
  additional_requirements TEXT,
  authorization_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'pending_review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Client Projects / Engagements
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  assessment_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scoping',
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Findings & Remediation Tracking
CREATE TABLE IF NOT EXISTS public.findings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  finding_code TEXT NOT NULL,
  title TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('Critical', 'High', 'Medium', 'Low', 'Informational')),
  remediation_status TEXT NOT NULL DEFAULT 'Open',
  retest_status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Reports Metadata (Files stored in PRIVATE Supabase Storage bucket; never public URLs)
CREATE TABLE IF NOT EXISTS public.reports_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  storage_object_path TEXT NOT NULL,
  sha256_checksum TEXT NOT NULL,
  version TEXT NOT NULL DEFAULT '1.0',
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Audit Events
CREATE TABLE IF NOT EXISTS public.audit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- Enable Row-Level Security (RLS) on all tables
-- ==============================================================================
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.findings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_events ENABLE ROW LEVEL SECURITY;

-- Helper function: current user's role
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- Helper function: current user's organization_id
CREATE OR REPLACE FUNCTION public.current_user_org()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT organization_id FROM public.profiles WHERE id = auth.uid();
$$;

-- Profiles: users can view own profile; admins/consultants can view all
CREATE POLICY "profiles_select_policy" ON public.profiles
  FOR SELECT USING (
    id = auth.uid() OR public.current_user_role() IN ('admin', 'consultant')
  );

-- Projects: clients see only their organization's projects; staff see all
CREATE POLICY "projects_select_policy" ON public.projects
  FOR SELECT USING (
    organization_id = public.current_user_org()
    OR public.current_user_role() IN ('admin', 'consultant')
  );

-- Findings: clients see findings belonging to their organization's projects
CREATE POLICY "findings_select_policy" ON public.findings
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = findings.project_id
      AND p.organization_id = public.current_user_org()
    )
    OR public.current_user_role() IN ('admin', 'consultant')
  );

-- Reports Metadata: strictly isolated by organization
CREATE POLICY "reports_select_policy" ON public.reports_metadata
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = reports_metadata.project_id
      AND p.organization_id = public.current_user_org()
    )
    OR public.current_user_role() IN ('admin', 'consultant')
  );

-- Contact & Assessment intake tables: NO public SELECT access (service_role inserts only)
CREATE POLICY "inquiries_staff_select" ON public.contact_inquiries
  FOR SELECT USING (public.current_user_role() IN ('admin', 'consultant'));

CREATE POLICY "assessments_staff_select" ON public.assessment_requests
  FOR SELECT USING (public.current_user_role() IN ('admin', 'consultant'));

-- Audit Events: admin only
CREATE POLICY "audit_admin_select" ON public.audit_events
  FOR SELECT USING (public.current_user_role() = 'admin');

-- 10. Verified Client Reviews (Publicly readable when published = true)
CREATE TABLE IF NOT EXISTS public.client_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  service_taken TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.client_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reviews_public_select" ON public.client_reviews
  FOR SELECT USING (published = TRUE);
