-- ============================================================================
-- SARISA Robotics — Verification Provenance, Multi-Part Licenses & Publishers
-- Migration: 003_verification_and_provenance.sql
-- ============================================================================

ALTER TYPE public.license_verification_enum ADD VALUE IF NOT EXISTS 'verified_open_content';

ALTER TABLE public.resources
  ADD COLUMN IF NOT EXISTS publisher_name TEXT,
  ADD COLUMN IF NOT EXISTS publisher_url TEXT,
  ADD COLUMN IF NOT EXISTS license_scope TEXT,
  ADD COLUMN IF NOT EXISTS license_breakdown JSONB,
  ADD COLUMN IF NOT EXISTS ros_support_tier TEXT,
  ADD COLUMN IF NOT EXISTS ros_evidence_url TEXT,
  ADD COLUMN IF NOT EXISTS verification_method TEXT NOT NULL DEFAULT 'automated_check',
  ADD COLUMN IF NOT EXISTS human_verified_at TIMESTAMPTZ;
