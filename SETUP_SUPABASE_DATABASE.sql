-- ==============================================================================
-- KARYA SAARTHI COMPLETE DATABASE SETUP FOR SUPABASE
-- Project: rzrnashgdonblrpuxqcd.supabase.co
-- Instructions:
-- 1. Open Supabase Dashboard: https://supabase.com/dashboard/project/rzrnashgdonblrpuxqcd/sql/new
-- 2. Paste this entire file into the SQL Editor.
-- 3. Click the green "RUN" button (or Ctrl+Enter).
-- ==============================================================================

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id BIGSERIAL PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(25),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'customer',
    department VARCHAR(30),
    pillar_role VARCHAR(30),
    is_approved BOOLEAN DEFAULT TRUE,
    avatar_url TEXT,
    google_id TEXT,
    client_number VARCHAR(50),
    user_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    email_verified BOOLEAN DEFAULT FALSE,
    registration_type VARCHAR(30) DEFAULT 'email',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_phone ON public.users(phone);
CREATE INDEX IF NOT EXISTS idx_users_google_id ON public.users(google_id) WHERE google_id IS NOT NULL;

-- 2. EMAIL OTPS TABLE (for Signup Verification & Forgot Password)
CREATE TABLE IF NOT EXISTS public.email_otps (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    otp_hash VARCHAR(255) NOT NULL,
    purpose VARCHAR(50) NOT NULL DEFAULT 'signup_verification',
    expires_at TIMESTAMPTZ NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    attempts INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_email_otps_lookup ON public.email_otps(email, purpose, used);
CREATE INDEX IF NOT EXISTS idx_email_otps_created ON public.email_otps(created_at);

-- 3. PHONE OTPS TABLE (for WhatsApp & SMS OTP)
CREATE TABLE IF NOT EXISTS public.phone_otps (
    id BIGSERIAL PRIMARY KEY,
    phone VARCHAR(25) NOT NULL,
    otp_hash TEXT NOT NULL,
    purpose VARCHAR(50) NOT NULL DEFAULT 'whatsapp_otp',
    used BOOLEAN DEFAULT FALSE,
    attempts INT DEFAULT 0,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_phone_otps_lookup ON public.phone_otps(phone, purpose, used);
CREATE INDEX IF NOT EXISTS idx_phone_otps_created ON public.phone_otps(created_at);

-- 4. REFRESH TOKENS TABLE (JWT Sessions)
CREATE TABLE IF NOT EXISTS public.refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    revoked BOOLEAN DEFAULT FALSE
);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_hash ON public.refresh_tokens(token_hash);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON public.refresh_tokens(user_id);

-- 5. WALLET TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    type VARCHAR(30) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
    description TEXT,
    status VARCHAR(30) DEFAULT 'completed',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wallet_user ON public.wallet_transactions(user_id);

-- 6. INVOICES TABLE
CREATE TABLE IF NOT EXISTS public.invoices (
    id BIGSERIAL PRIMARY KEY,
    invoice_number VARCHAR(50) UNIQUE,
    user_id BIGINT REFERENCES public.users(id) ON DELETE SET NULL,
    customer_name VARCHAR(100),
    customer_email VARCHAR(100),
    customer_phone VARCHAR(25),
    amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(30) DEFAULT 'pending',
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PAYMENTS TABLE (Razorpay Transactions)
CREATE TABLE IF NOT EXISTS public.payments (
    id BIGSERIAL PRIMARY KEY,
    order_id VARCHAR(100) UNIQUE,
    payment_id VARCHAR(100),
    signature VARCHAR(255),
    user_id BIGINT REFERENCES public.users(id) ON DELETE SET NULL,
    invoice_id BIGINT REFERENCES public.invoices(id) ON DELETE SET NULL,
    amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(30) DEFAULT 'created',
    method VARCHAR(50),
    customer_name VARCHAR(100),
    customer_email VARCHAR(100),
    customer_phone VARCHAR(25),
    description TEXT,
    raw_response JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payments_order ON public.payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_user ON public.payments(user_id);

-- 8. ROW LEVEL SECURITY (RLS) POLICIES
-- Service role key has full access; allow all authenticated/anon read where necessary
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_otps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phone_otps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.refresh_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role full access users" ON public.users;
CREATE POLICY "Service role full access users" ON public.users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access email_otps" ON public.email_otps;
CREATE POLICY "Service role full access email_otps" ON public.email_otps FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access phone_otps" ON public.phone_otps;
CREATE POLICY "Service role full access phone_otps" ON public.phone_otps FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access refresh_tokens" ON public.refresh_tokens;
CREATE POLICY "Service role full access refresh_tokens" ON public.refresh_tokens FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access wallet_transactions" ON public.wallet_transactions;
CREATE POLICY "Service role full access wallet_transactions" ON public.wallet_transactions FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access invoices" ON public.invoices;
CREATE POLICY "Service role full access invoices" ON public.invoices FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access payments" ON public.payments;
CREATE POLICY "Service role full access payments" ON public.payments FOR ALL USING (true) WITH CHECK (true);
