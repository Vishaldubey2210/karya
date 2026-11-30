-- ============================================================
-- Karya Saarthi: phone_otps table migration
-- Manager Guideline Step 4 — OTP storage for WhatsApp/SMS
-- Run this in Supabase SQL Editor:
--   https://supabase.com/dashboard/project/rzrnashgdonblrpuxqcd/editor
-- ============================================================

CREATE TABLE IF NOT EXISTS public.phone_otps (
  id          BIGSERIAL PRIMARY KEY,
  phone       VARCHAR(20) NOT NULL,
  otp_hash    TEXT        NOT NULL,
  purpose     VARCHAR(50) NOT NULL DEFAULT 'whatsapp_otp',
  used        BOOLEAN     NOT NULL DEFAULT false,
  attempts    INT         NOT NULL DEFAULT 0,
  expires_at  TIMESTAMPTZ NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast lookup by phone + purpose + used
CREATE INDEX IF NOT EXISTS idx_phone_otps_phone_purpose ON public.phone_otps(phone, purpose, used);
CREATE INDEX IF NOT EXISTS idx_phone_otps_created_at ON public.phone_otps(created_at);

-- Auto-cleanup: delete expired/used OTPs older than 1 hour (keep table lean)
-- Enable pg_cron extension in Supabase then uncomment:
-- SELECT cron.schedule('cleanup-phone-otps', '0 * * * *',
--   $$DELETE FROM phone_otps WHERE created_at < NOW() - INTERVAL '1 hour'$$);

-- RLS: Only service role can read/write (backend only, never client-side)
ALTER TABLE public.phone_otps ENABLE ROW LEVEL SECURITY;

-- Allow only service role (server) — no public access
CREATE POLICY "phone_otps_service_only" ON public.phone_otps
  USING (false)
  WITH CHECK (false);

-- Also add google_id + avatar_url columns to users table if not already present
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS google_id       TEXT,
  ADD COLUMN IF NOT EXISTS avatar_url      TEXT,
  ADD COLUMN IF NOT EXISTS email_verified  BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS registration_type VARCHAR(30) DEFAULT 'email',
  ADD COLUMN IF NOT EXISTS last_login      TIMESTAMPTZ;

-- Index for Google Sign-In lookup
CREATE INDEX IF NOT EXISTS idx_users_google_id ON public.users(google_id) WHERE google_id IS NOT NULL;
