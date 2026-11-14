-- ========================================================
-- KaryaSaarthi Master Schema Setup for Supabase
-- ========================================================

-- ── FILE: supabase_schema.sql ──
-- KaryaSaarthi PostgreSQL Schema for Supabase
-- Run this in Supabase SQL Editor

-- 1. Users Table (Extended with RBAC)
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'customer' CHECK (role IN ('super_admin', 'admin', 'vendor', 'customer', 'pending_admin')),
    department VARCHAR(20) CHECK (department IN ('hr', 'finance', 'operations', 'marketing') OR department IS NULL),
    is_approved BOOLEAN DEFAULT FALSE,
    avatar_url TEXT,
    user_type VARCHAR(20) CHECK (user_type IN ('student', 'business', 'professional', 'freelancer') OR user_type IS NULL),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'blocked')),
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 2. Refresh Tokens Table (JWT)
CREATE TABLE IF NOT EXISTS refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    revoked BOOLEAN DEFAULT FALSE
);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_hash ON refresh_tokens(token_hash);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON refresh_tokens(user_id);

-- 3. Admin Requests Table
CREATE TABLE IF NOT EXISTS admin_requests (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    requested_department VARCHAR(20) NOT NULL CHECK (requested_department IN ('hr', 'finance', 'operations', 'marketing')),
    message TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    reviewed_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_admin_requests_status ON admin_requests(status);
CREATE INDEX IF NOT EXISTS idx_admin_requests_user ON admin_requests(user_id);

-- 4. Vendors Table
CREATE TABLE IF NOT EXISTS vendors (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(150),
    specialization VARCHAR(100),
    bio TEXT,
    portfolio_url TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2) DEFAULT 0,
    total_projects INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_vendors_user ON vendors(user_id);

-- 5. Blog Categories Table
CREATE TABLE IF NOT EXISTS blog_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default blog categories
INSERT INTO blog_categories (name, slug, description) VALUES
    ('Educational', 'educational', 'Academic tips, study guides, and learning resources'),
    ('Project', 'project', 'Project management, case studies, and success stories'),
    ('Tech', 'tech', 'Technology trends, web development, and digital tools'),
    ('Business', 'business', 'Business strategies, entrepreneurship, and market insights')
ON CONFLICT (slug) DO NOTHING;

-- 6. Blogs Table
CREATE TABLE IF NOT EXISTS blogs (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    category_id BIGINT REFERENCES blog_categories(id) ON DELETE SET NULL,
    author_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    featured_image TEXT,
    tags TEXT[] DEFAULT '{}',
    is_published BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    meta_title VARCHAR(255),
    meta_description TEXT,
    views INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
CREATE INDEX IF NOT EXISTS idx_blogs_author ON blogs(author_id);
CREATE INDEX IF NOT EXISTS idx_blogs_category ON blogs(category_id);
CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(is_published);

-- 7. Service Requests Table (6-step project lifecycle)
CREATE TABLE IF NOT EXISTS service_requests (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_type VARCHAR(100) NOT NULL,
    description TEXT,
    budget DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'assigned', 'in_progress', 'review', 'delivered', 'completed', 'cancelled')),
    progress INT DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_service_status ON service_requests(status);
CREATE INDEX IF NOT EXISTS idx_service_user ON service_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_service_assigned ON service_requests(assigned_to);

-- 7b. Project Messages Table (per-project chat)
CREATE TABLE IF NOT EXISTS messages (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE,
    sender_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_messages_project ON messages(project_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);

-- 8. Project Quotes Table
CREATE TABLE IF NOT EXISTS project_quotes (
    id BIGSERIAL PRIMARY KEY,
    service_request_id BIGINT NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE,
    quoted_by BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    notes TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quotes_request ON project_quotes(service_request_id);

-- 9. Password Reset Tokens
CREATE TABLE IF NOT EXISTS password_resets (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    token VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ DEFAULT NOW(),
    used BOOLEAN DEFAULT FALSE
);
CREATE INDEX IF NOT EXISTS idx_reset_token ON password_resets(token);
CREATE INDEX IF NOT EXISTS idx_reset_email ON password_resets(email);

-- 10. Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    details TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_activity_user ON activity_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_action ON activity_logs(action);

-- 11. Contact Form Submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    service VARCHAR(100),
    message TEXT,
    status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE refresh_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies: Allow service role full access
DROP POLICY IF EXISTS "Service role full access" ON users;
CREATE POLICY "Service role full access" ON users FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON service_requests;
CREATE POLICY "Service role full access" ON service_requests FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON contact_submissions;
CREATE POLICY "Service role full access" ON contact_submissions FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON blogs;
CREATE POLICY "Service role full access" ON blogs FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON blog_categories;
CREATE POLICY "Service role full access" ON blog_categories FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON admin_requests;
CREATE POLICY "Service role full access" ON admin_requests FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON vendors;
CREATE POLICY "Service role full access" ON vendors FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON project_quotes;
CREATE POLICY "Service role full access" ON project_quotes FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON refresh_tokens;
CREATE POLICY "Service role full access" ON refresh_tokens FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON messages;
CREATE POLICY "Service role full access" ON messages FOR ALL USING (true);


-- ── FILE: otp_migration.sql ──
-- Email OTPs table for forgot password and signup verification
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS email_otps (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    otp_hash VARCHAR(255) NOT NULL,
    purpose VARCHAR(30) NOT NULL CHECK (purpose IN ('forgot_password', 'signup_verification')),
    expires_at TIMESTAMPTZ NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    attempts INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_email_otps_email ON email_otps(email);
CREATE INDEX IF NOT EXISTS idx_email_otps_purpose ON email_otps(purpose);
CREATE INDEX IF NOT EXISTS idx_email_otps_expires ON email_otps(expires_at);

ALTER TABLE email_otps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role full access" ON email_otps;
CREATE POLICY "Service role full access" ON email_otps FOR ALL USING (true);

-- Cleanup old expired OTPs (run periodically or via cron)
-- DELETE FROM email_otps WHERE expires_at < NOW() - INTERVAL '1 day';


-- ── FILE: phase5_enterprise_schema.sql ──
-- ============================================================
-- KaryaSaarthi Enterprise Schema — Phase 5
-- Run in Supabase SQL Editor
-- ============================================================

-- -------------------------------------------------------
-- STEP 0: Expand role + add new columns to users
-- -------------------------------------------------------

ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check
  CHECK (role IN ('super_admin','board_member','admin','vendor','customer','pending_admin','pillar_member'));

ALTER TABLE users ADD COLUMN IF NOT EXISTS pillar_role VARCHAR(20)
  CHECK (pillar_role IN ('campus','digital','calling','government','market') OR pillar_role IS NULL);

ALTER TABLE users ADD COLUMN IF NOT EXISTS employee_id VARCHAR(30);
ALTER TABLE users ADD COLUMN IF NOT EXISTS joining_date DATE;

-- -------------------------------------------------------
-- STEP 1: Services (marketplace)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  short_description TEXT,
  category VARCHAR(50) NOT NULL CHECK (category IN ('academic','technical','business','government','design','marketing','legal','other')),
  price_min DECIMAL(10,2),
  price_max DECIMAL(10,2),
  delivery_days INT DEFAULT 3,
  featured_image TEXT,
  tags TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  expert_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  rating DECIMAL(3,2) DEFAULT 0,
  total_orders INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_services_active ON services(is_active);

-- -------------------------------------------------------
-- STEP 2: Service Wishlist
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_wishlist (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id BIGINT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, service_id)
);
CREATE INDEX IF NOT EXISTS idx_wishlist_user ON service_wishlist(user_id);

-- -------------------------------------------------------
-- STEP 3: Service Enquiries
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_enquiries (
  id BIGSERIAL PRIMARY KEY,
  service_id BIGINT REFERENCES services(id) ON DELETE SET NULL,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(15),
  message TEXT,
  budget VARCHAR(50),
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new','contacted','converted','closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 4: CRM Leads
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(15),
  source VARCHAR(30) DEFAULT 'website' CHECK (source IN ('website','whatsapp','call','social','referral','walk_in','other')),
  service_interest VARCHAR(100),
  budget VARCHAR(50),
  stage VARCHAR(20) DEFAULT 'new' CHECK (stage IN ('new','contacted','interested','proposal','won','lost')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  score INT DEFAULT 0 CHECK (score >= 0 AND score <= 100),
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  segment VARCHAR(20) DEFAULT 'student' CHECK (segment IN ('student','startup','corporate','government','freelancer','other')),
  next_followup TIMESTAMPTZ,
  lost_reason TEXT,
  converted_to_user BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_leads_stage ON leads(stage);
CREATE INDEX IF NOT EXISTS idx_leads_assigned ON leads(assigned_to);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);

-- -------------------------------------------------------
-- STEP 5: Lead Notes (follow-up timeline)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS lead_notes (
  id BIGSERIAL PRIMARY KEY,
  lead_id BIGINT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  note_type VARCHAR(20) DEFAULT 'note' CHECK (note_type IN ('note','call','email','whatsapp','meeting')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_lead_notes_lead ON lead_notes(lead_id);

-- -------------------------------------------------------
-- STEP 6: Invoices
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS invoices (
  id BIGSERIAL PRIMARY KEY,
  invoice_number VARCHAR(30) UNIQUE NOT NULL,
  project_id BIGINT REFERENCES service_requests(id) ON DELETE SET NULL,
  client_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  issued_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax_percent DECIMAL(5,2) DEFAULT 18,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','overdue','cancelled')),
  due_date DATE,
  paid_at TIMESTAMPTZ,
  razorpay_order_id VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_invoices_client ON invoices(client_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_project ON invoices(project_id);

-- -------------------------------------------------------
-- STEP 7: Invoice Items
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS invoice_items (
  id BIGSERIAL PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  description VARCHAR(255) NOT NULL,
  quantity INT DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice ON invoice_items(invoice_id);

-- -------------------------------------------------------
-- STEP 8: Events (Podcast / Hackathon / Seminar)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS events (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('podcast','hackathon','seminar','webinar','workshop','other')),
  description TEXT,
  short_description TEXT,
  featured_image TEXT,
  event_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  venue TEXT,
  is_online BOOLEAN DEFAULT TRUE,
  meeting_link TEXT,
  max_participants INT,
  prize_pool TEXT,
  registration_fee DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'upcoming' CHECK (status IN ('draft','upcoming','live','completed','cancelled')),
  tags TEXT[] DEFAULT '{}',
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_events_type ON events(type);
CREATE INDEX IF NOT EXISTS idx_events_status ON events(status);
CREATE INDEX IF NOT EXISTS idx_events_slug ON events(slug);

-- -------------------------------------------------------
-- STEP 9: Event Registrations
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS event_registrations (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(15),
  team_name VARCHAR(100),
  team_members TEXT,
  status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered','confirmed','attended','no_show','waitlisted')),
  payment_status VARCHAR(20) DEFAULT 'free' CHECK (payment_status IN ('free','pending','paid')),
  razorpay_order_id VARCHAR(100),
  registered_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_event_reg_event ON event_registrations(event_id);
CREATE INDEX IF NOT EXISTS idx_event_reg_user ON event_registrations(user_id);

-- -------------------------------------------------------
-- STEP 10: Marketing Campaigns
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS campaigns (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  type VARCHAR(20) DEFAULT 'email' CHECK (type IN ('email','whatsapp','social','sms','event','referral')),
  target_segment VARCHAR(20) CHECK (target_segment IN ('all','student','startup','corporate','government')),
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft','scheduled','active','paused','completed')),
  send_at TIMESTAMPTZ,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  total_sent INT DEFAULT 0,
  total_opened INT DEFAULT 0,
  total_clicked INT DEFAULT 0,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 11: Pillar Members
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS pillar_members (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pillar VARCHAR(20) NOT NULL CHECK (pillar IN ('campus','digital','calling','government','market')),
  college_name VARCHAR(200),
  territory VARCHAR(100),
  commission_rate DECIMAL(5,2) DEFAULT 10,
  total_referrals INT DEFAULT 0,
  total_commission DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','inactive','suspended')),
  joined_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_pillar_members_pillar ON pillar_members(pillar);
CREATE INDEX IF NOT EXISTS idx_pillar_members_user ON pillar_members(user_id);

-- -------------------------------------------------------
-- STEP 12: Commissions / Referrals
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS referrals (
  id BIGSERIAL PRIMARY KEY,
  referrer_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  referred_user BIGINT REFERENCES users(id) ON DELETE SET NULL,
  project_id BIGINT REFERENCES service_requests(id) ON DELETE SET NULL,
  commission_amount DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','approved','paid')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 13: Call Logs (Calling Saarthi)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS call_logs (
  id BIGSERIAL PRIMARY KEY,
  caller_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  lead_id BIGINT REFERENCES leads(id) ON DELETE SET NULL,
  phone VARCHAR(15) NOT NULL,
  duration_seconds INT DEFAULT 0,
  outcome VARCHAR(20) DEFAULT 'no_answer' CHECK (outcome IN ('no_answer','voicemail','interested','not_interested','callback','converted','wrong_number')),
  notes TEXT,
  called_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_call_logs_caller ON call_logs(caller_id);
CREATE INDEX IF NOT EXISTS idx_call_logs_lead ON call_logs(lead_id);

-- -------------------------------------------------------
-- STEP 14: Tenders (Government Saarthi)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS tenders (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  organisation VARCHAR(200),
  tender_number VARCHAR(100),
  published_date DATE,
  deadline DATE,
  estimated_value DECIMAL(15,2),
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new','applied','shortlisted','won','lost','withdrawn')),
  category VARCHAR(50),
  document_url TEXT,
  notes TEXT,
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 15: Announcements (Internal)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS announcements (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  target_roles TEXT[] DEFAULT '{}',
  is_urgent BOOLEAN DEFAULT FALSE,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 16: Leave Requests (HR)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS leave_requests (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  leave_type VARCHAR(20) DEFAULT 'casual' CHECK (leave_type IN ('casual','sick','earned','maternity','paternity','other')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days INT DEFAULT 1,
  reason TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected','cancelled')),
  reviewed_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_leave_user ON leave_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_leave_status ON leave_requests(status);

-- -------------------------------------------------------
-- STEP 17: Attendance
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS attendance (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  check_in TIMESTAMPTZ,
  check_out TIMESTAMPTZ,
  status VARCHAR(20) DEFAULT 'present' CHECK (status IN ('present','absent','half_day','late','on_leave')),
  notes TEXT,
  UNIQUE(user_id, date)
);
CREATE INDEX IF NOT EXISTS idx_attendance_user ON attendance(user_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);

-- -------------------------------------------------------
-- STEP 18: Newsletter Subscriptions
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- STEP 19: Project files (expand messages table)
-- -------------------------------------------------------
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS invoice_id BIGINT REFERENCES invoices(id) ON DELETE SET NULL;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS title VARCHAR(200);
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low','medium','high','urgent'));
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS due_date DATE;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}';

-- -------------------------------------------------------
-- STEP 20: Seed sample services
-- -------------------------------------------------------
INSERT INTO services (title, slug, description, short_description, category, price_min, price_max, delivery_days, is_active, is_featured) VALUES
  ('Thesis & Research Paper Writing', 'thesis-research-paper', 'Professional academic writing services for thesis, dissertations, and research papers with proper citations and formatting.', 'Expert academic writing with plagiarism-free content', 'academic', 1500, 15000, 7, true, true),
  ('MBA / BBA Project Report', 'mba-project-report', 'Complete project reports for MBA, BBA and other management students including data analysis and presentations.', 'Complete project reports with analysis', 'academic', 2000, 8000, 5, true, true),
  ('Website Development', 'website-development', 'Custom website development using modern frameworks. From landing pages to full-featured web applications.', 'Modern websites built for your business', 'technical', 5000, 80000, 14, true, true),
  ('Business Plan Writing', 'business-plan', 'Comprehensive business plans for startups, investor pitches, and bank loan applications.', 'Investor-ready business plans', 'business', 3000, 20000, 7, true, true),
  ('Government Tender Documentation', 'govt-tender-docs', 'End-to-end support for government tender documentation, bid preparation and compliance review.', 'Professional tender document preparation', 'government', 5000, 50000, 10, true, false),
  ('Resume & LinkedIn Profile', 'resume-linkedin', 'ATS-optimized resumes and LinkedIn profile optimization to boost your career prospects.', 'Job-winning resumes and profiles', 'business', 500, 3000, 2, true, false),
  ('Data Analysis & Reports', 'data-analysis', 'Statistical analysis, data visualisation and research reports using SPSS, Excel, Python.', 'Professional data analysis services', 'technical', 1000, 12000, 5, true, false),
  ('App Development', 'app-development', 'Mobile app development for Android and iOS using React Native and Flutter.', 'Cross-platform mobile apps', 'technical', 15000, 200000, 30, true, false)
ON CONFLICT (slug) DO NOTHING;

-- -------------------------------------------------------
-- STEP 21: RLS Policies for new tables
-- -------------------------------------------------------
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE pillar_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenders ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Service role full access for all new tables
CREATE POLICY "Service role full access" ON services FOR ALL USING (true);
CREATE POLICY "Service role full access" ON service_wishlist FOR ALL USING (true);
CREATE POLICY "Service role full access" ON service_enquiries FOR ALL USING (true);
CREATE POLICY "Service role full access" ON leads FOR ALL USING (true);
CREATE POLICY "Service role full access" ON lead_notes FOR ALL USING (true);
CREATE POLICY "Service role full access" ON invoices FOR ALL USING (true);
CREATE POLICY "Service role full access" ON invoice_items FOR ALL USING (true);
CREATE POLICY "Service role full access" ON events FOR ALL USING (true);
CREATE POLICY "Service role full access" ON event_registrations FOR ALL USING (true);
CREATE POLICY "Service role full access" ON campaigns FOR ALL USING (true);
CREATE POLICY "Service role full access" ON pillar_members FOR ALL USING (true);
CREATE POLICY "Service role full access" ON referrals FOR ALL USING (true);
CREATE POLICY "Service role full access" ON call_logs FOR ALL USING (true);
CREATE POLICY "Service role full access" ON tenders FOR ALL USING (true);
CREATE POLICY "Service role full access" ON announcements FOR ALL USING (true);
CREATE POLICY "Service role full access" ON leave_requests FOR ALL USING (true);
CREATE POLICY "Service role full access" ON attendance FOR ALL USING (true);
CREATE POLICY "Service role full access" ON newsletter_subscribers FOR ALL USING (true);


-- ── FILE: master_fix_migration.sql ──
-- ============================================================
-- MASTER FIX MIGRATION v2
-- Run this in Supabase SQL Editor — safe to run multiple times
-- NOTE: This app uses custom JWT auth, NOT Supabase Auth.
--       RLS policies only restrict anonymous (public) reads.
--       All admin writes go through service role key (bypasses RLS).
-- ============================================================

-- ── 1. ABOUT PAGE TABLES ──────────────────────────────────────

CREATE TABLE IF NOT EXISTS about_company (
  id SERIAL PRIMARY KEY,
  vision TEXT,
  mission TEXT,
  story TEXT,
  tagline TEXT DEFAULT 'From a small idea to India''s most trusted work companion — powered by passion, driven by purpose.',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO about_company (vision, mission, story, tagline)
SELECT
  'To create a global platform where knowledge meets opportunity, making quality education and professional services accessible to every student and business across India and beyond.',
  'To empower 10 million students and 1 million businesses by 2030 through collaborative learning and affordable professional services.',
  'Karya Saarthi was founded with a vision to bridge the gap between what education teaches and what the industry demands.',
  'From a small idea to India''s most trusted work companion — powered by passion, driven by purpose.'
WHERE NOT EXISTS (SELECT 1 FROM about_company);

CREATE TABLE IF NOT EXISTS about_timeline (
  id SERIAL PRIMARY KEY,
  year VARCHAR(10) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO about_timeline (year, title, description, sort_order)
SELECT year, title, description, sort_order FROM (VALUES
  ('2024', 'Karya Saarthi Founded', 'Started with a vision to make professional services accessible to every student and business.', 1),
  ('2024', 'First 100 Clients', 'Crossed 100 happy clients within 6 months of launch.', 2),
  ('2025', '500+ Projects Done', 'Expanded to 50+ service categories across academic, tech, and design.', 3),
  ('2025', 'Going Digital', 'Launched online platform with AI-powered service matching and project tracking.', 4)
) AS v(year, title, description, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM about_timeline);

CREATE TABLE IF NOT EXISTS about_achievements (
  id SERIAL PRIMARY KEY,
  icon VARCHAR(20) DEFAULT '🏆',
  value VARCHAR(50) NOT NULL,
  label VARCHAR(100) NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO about_achievements (icon, value, label, sort_order)
SELECT icon, value, label, sort_order FROM (VALUES
  ('🏆', '500+', 'Projects Delivered', 1),
  ('⭐', '4.9/5', 'Average Rating', 2),
  ('🎓', '50+', 'Service Categories', 3),
  ('🌐', '10+', 'Cities Served', 4),
  ('👨‍💼', '100+', 'Verified Experts', 5),
  ('🔄', '80%', 'Repeat Rate', 6)
) AS v(icon, value, label, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM about_achievements);

CREATE TABLE IF NOT EXISTS about_members (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  role VARCHAR(200) NOT NULL,
  image_url TEXT,
  vision TEXT,
  mission TEXT,
  statement TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO about_members (name, role, image_url, vision, mission, statement, sort_order)
SELECT name, role, image_url, vision, mission, statement, sort_order FROM (VALUES
  ('Adv. Saloni Kumari', 'Founder & Director', '/images/team/Saloni.jpg',
   'To create a global platform where knowledge meets opportunity.',
   'To empower 10 million students and 1 million businesses by 2030.',
   'As a legal professional turned entrepreneur, I''ve witnessed the gap between what education teaches and what the industry demands. Karya Saarthi bridges that gap.', 1),
  ('Pawandeep Kaur', 'Co-Founder & Project Manager Head', '/images/team/Pawandeep.jpg',
   'To build the most efficient and customer-centric project delivery system in India.',
   'To ensure 100% on-time delivery with 98%+ customer satisfaction.',
   'Project management is not about deadlines alone - it''s about people.', 2),
  ('Bhawna', 'HR Executive', '/images/team/Bhawna.jpeg',
   'To build the strongest network of verified experts where talent meets opportunity.',
   'To recruit, train, and retain the best talent with 1000+ verified experts by 2027.',
   'People are our biggest asset.', 3),
  ('Rakhi Bhatt', 'Operations Manager', '/images/team/Rakhi.jpeg',
   'To create the most streamlined operational framework where every customer query is resolved within hours.',
   'To maintain 99% operational efficiency through daily monitoring and continuous improvement.',
   'Operations is the backbone of any business. I monitor, I improve, I optimize - daily.', 4)
) AS v(name, role, image_url, vision, mission, statement, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM about_members);

-- RLS: only public SELECT policies needed (writes use service role key)
ALTER TABLE about_company ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_members ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "about_company_public_read" ON about_company;
CREATE POLICY "about_company_public_read" ON about_company FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_timeline_public_read" ON about_timeline;
CREATE POLICY "about_timeline_public_read" ON about_timeline FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_achievements_public_read" ON about_achievements;
CREATE POLICY "about_achievements_public_read" ON about_achievements FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_members_public_read" ON about_members;
CREATE POLICY "about_members_public_read" ON about_members FOR SELECT USING (is_active = true);


-- ── 2. BLOGS TABLES ─────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS blog_categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO blog_categories (name, slug)
SELECT name, slug FROM (VALUES
  ('Technology', 'technology'),
  ('Business', 'business'),
  ('Design', 'design'),
  ('Marketing', 'marketing'),
  ('Academic', 'academic'),
  ('Career', 'career'),
  ('Government', 'government'),
  ('Legal', 'legal')
) AS v(name, slug)
WHERE NOT EXISTS (SELECT 1 FROM blog_categories);

CREATE TABLE IF NOT EXISTS blogs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  category_id INT REFERENCES blog_categories(id) ON DELETE SET NULL,
  author_id INT REFERENCES users(id) ON DELETE SET NULL,
  featured_image TEXT,
  tags TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  views INT DEFAULT 0,
  meta_title VARCHAR(500),
  meta_description TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for blogs
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "blogs_public_read" ON blogs;
CREATE POLICY "blogs_public_read" ON blogs FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "blog_categories_public_read" ON blog_categories;
CREATE POLICY "blog_categories_public_read" ON blog_categories FOR SELECT USING (true);


-- ── 3. EVENTS TABLE FIXES ───────────────────────────────────────

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='events' AND column_name='guest_name') THEN
    ALTER TABLE events ADD COLUMN guest_name VARCHAR(500);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='events' AND column_name='audio_url') THEN
    ALTER TABLE events ADD COLUMN audio_url TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='events' AND column_name='status') THEN
    ALTER TABLE events ADD COLUMN status VARCHAR(50) DEFAULT 'upcoming';
  END IF;
END $$;

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "events_public_read" ON events;
CREATE POLICY "events_public_read" ON events FOR SELECT USING (true);


-- ── 4. CONTACT SUBMISSIONS ──────────────────────────────────────

CREATE TABLE IF NOT EXISTS contact_submissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(300) NOT NULL,
  email VARCHAR(300) NOT NULL,
  phone VARCHAR(30),
  subject VARCHAR(500),
  message TEXT NOT NULL,
  source VARCHAR(50) DEFAULT 'contact_form',
  status VARCHAR(50) DEFAULT 'new',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "contact_public_insert" ON contact_submissions;
CREATE POLICY "contact_public_insert" ON contact_submissions FOR INSERT WITH CHECK (true);

-- Admins read/update via service role key (bypasses RLS) — no extra policy needed


-- ── 5. VERIFY — Run this to confirm row counts ──────────────────
SELECT 'about_company' AS tbl, COUNT(*) AS rows FROM about_company
UNION ALL SELECT 'about_timeline', COUNT(*) FROM about_timeline
UNION ALL SELECT 'about_achievements', COUNT(*) FROM about_achievements
UNION ALL SELECT 'about_members', COUNT(*) FROM about_members
UNION ALL SELECT 'blog_categories', COUNT(*) FROM blog_categories
UNION ALL SELECT 'blogs', COUNT(*) FROM blogs
UNION ALL SELECT 'contact_submissions', COUNT(*) FROM contact_submissions;


-- ── FILE: digital_saarthi_setup.sql ──
-- =====================================================
-- Digital Saarthi + Internal Team Setup
-- Run this in Supabase SQL Editor
-- =====================================================

-- 1. Content Creators Roster
CREATE TABLE IF NOT EXISTS digital_creators (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT,
  phone       TEXT,
  platforms   TEXT[] DEFAULT '{}',   -- ['YouTube','Instagram','LinkedIn']
  categories  TEXT[] DEFAULT '{}',   -- ['Tech','Finance','Lifestyle']
  status      TEXT DEFAULT 'active', -- active | inactive | paused
  rate_per_post NUMERIC(10,2) DEFAULT 0,
  notes       TEXT,
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Content Submissions (creator → digital team)
CREATE TABLE IF NOT EXISTS content_submissions (
  id              BIGSERIAL PRIMARY KEY,
  creator_id      BIGINT REFERENCES digital_creators(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  platform        TEXT NOT NULL,
  content_url     TEXT,
  content_type    TEXT DEFAULT 'post', -- post | video | reel | story | podcast
  status          TEXT DEFAULT 'pending', -- pending | approved | rejected | revision
  reviewer_notes  TEXT,
  reviewed_by     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at     TIMESTAMPTZ,
  submitted_at    TIMESTAMPTZ DEFAULT NOW(),
  scheduled_for   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Digital Lead Generation per Channel
CREATE TABLE IF NOT EXISTS digital_leads (
  id          BIGSERIAL PRIMARY KEY,
  channel     TEXT NOT NULL,           -- organic | paid_ads | social | email | referral | direct
  platform    TEXT,                    -- Instagram, Google, LinkedIn, etc.
  lead_count  INTEGER DEFAULT 0,
  date        DATE DEFAULT CURRENT_DATE,
  campaign_id TEXT,
  notes       TEXT,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Revenue attributed to digital campaigns
CREATE TABLE IF NOT EXISTS digital_revenue (
  id              BIGSERIAL PRIMARY KEY,
  campaign_name   TEXT NOT NULL,
  channel         TEXT,
  creator_id      BIGINT REFERENCES digital_creators(id) ON DELETE SET NULL,
  revenue_amount  NUMERIC(12,2) DEFAULT 0,
  leads_generated INTEGER DEFAULT 0,
  conversions     INTEGER DEFAULT 0,
  period_start    DATE,
  period_end      DATE,
  notes           TEXT,
  created_by      INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Ad Creative Library
CREATE TABLE IF NOT EXISTS ad_creatives (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  asset_url   TEXT NOT NULL,
  asset_type  TEXT DEFAULT 'image',   -- image | video | gif | carousel
  platform    TEXT,                   -- Google | Meta | LinkedIn | All
  campaign    TEXT,
  status      TEXT DEFAULT 'pending', -- pending | approved | rejected | archived
  dimensions  TEXT,                   -- e.g. "1080x1080"
  file_size   TEXT,
  notes       TEXT,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  approved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Content Calendar Entries
CREATE TABLE IF NOT EXISTS content_calendar (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  creator_id  BIGINT REFERENCES digital_creators(id) ON DELETE SET NULL,
  platform    TEXT NOT NULL,
  content_type TEXT DEFAULT 'post',
  scheduled_date DATE NOT NULL,
  status      TEXT DEFAULT 'planned', -- planned | in_progress | submitted | published | cancelled
  notes       TEXT,
  assigned_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Shared Document Workspace
CREATE TABLE IF NOT EXISTS workspace_documents (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  doc_type    TEXT DEFAULT 'document', -- document | wiki | sop | template | resource
  content     TEXT,                    -- rich text or URL
  doc_url     TEXT,                    -- external link / google docs / file URL
  tags        TEXT[] DEFAULT '{}',
  department  TEXT,                    -- NULL = visible to all
  is_pinned   BOOLEAN DEFAULT FALSE,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Staff Personal Documents (Joining docs, payslips, appraisals)
CREATE TABLE IF NOT EXISTS staff_documents (
  id          BIGSERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  doc_type    TEXT NOT NULL,  -- joining_letter | offer_letter | payslip | appraisal | id_card | nda | other
  title       TEXT NOT NULL,
  doc_url     TEXT,           -- Supabase Storage URL or external
  month       TEXT,           -- YYYY-MM for payslips
  notes       TEXT,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Staff Appraisals
CREATE TABLE IF NOT EXISTS staff_appraisals (
  id              BIGSERIAL PRIMARY KEY,
  user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  period          TEXT NOT NULL,   -- e.g. "Q1 2025", "FY 2024-25"
  rating          NUMERIC(3,1),    -- 1.0 to 5.0
  performance_score INTEGER,       -- 0-100
  goals_met       INTEGER,         -- out of 10
  feedback        TEXT,
  strengths       TEXT,
  areas_to_improve TEXT,
  reviewed_by     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Personal Leave (also visible to staff themselves)
-- (Already exists as leave_requests — skip if present)

-- Enable RLS & basic policies
ALTER TABLE digital_creators ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_revenue ENABLE ROW LEVEL SECURITY;
ALTER TABLE ad_creatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_appraisals ENABLE ROW LEVEL SECURITY;

-- Allow service_role full access (API uses service role)
CREATE POLICY "service_role_all_digital_creators" ON digital_creators FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_content_submissions" ON content_submissions FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_digital_leads" ON digital_leads FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_digital_revenue" ON digital_revenue FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_ad_creatives" ON ad_creatives FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_content_calendar" ON content_calendar FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_workspace_documents" ON workspace_documents FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_staff_documents" ON staff_documents FOR ALL TO service_role USING (true);
CREATE POLICY "service_role_all_staff_appraisals" ON staff_appraisals FOR ALL TO service_role USING (true);


-- ── FILE: govt_crm_setup.sql ──
-- ============================================================
--  Government Saarthi + CRM Enhancement Tables
--  Run this in Supabase SQL Editor
-- ============================================================

-- ── 1. Govt Bid / Proposal Log ───────────────────────────────
CREATE TABLE IF NOT EXISTS govt_bids (
  id              BIGSERIAL PRIMARY KEY,
  project_id      BIGINT REFERENCES govt_projects(id) ON DELETE CASCADE,
  tender_id       BIGINT REFERENCES govt_tenders(id) ON DELETE SET NULL,
  bid_ref         TEXT,
  bid_value       NUMERIC(14,2),
  submitted_at    DATE,
  status          TEXT NOT NULL DEFAULT 'submitted'
                    CHECK (status IN ('draft','submitted','shortlisted','won','lost')),
  doc_url         TEXT,
  notes           TEXT,
  created_by      BIGINT REFERENCES users(id),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE govt_bids ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_govt_bids" ON govt_bids USING (true) WITH CHECK (true);

-- ── 2. Govt Revenue ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS govt_revenue (
  id              BIGSERIAL PRIMARY KEY,
  project_id      BIGINT REFERENCES govt_projects(id) ON DELETE CASCADE,
  amount          NUMERIC(14,2) NOT NULL DEFAULT 0,
  invoice_ref     TEXT,
  payment_mode    TEXT DEFAULT 'bank_transfer',
  received_date   DATE,
  status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','received','partial','overdue')),
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE govt_revenue ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_govt_revenue" ON govt_revenue USING (true) WITH CHECK (true);

-- ── 3. Govt Project Coordination Tasks ──────────────────────
CREATE TABLE IF NOT EXISTS govt_project_tasks (
  id              BIGSERIAL PRIMARY KEY,
  project_id      BIGINT REFERENCES govt_projects(id) ON DELETE CASCADE,
  task            TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'todo'
                    CHECK (status IN ('todo','in_progress','done','blocked')),
  priority        TEXT DEFAULT 'medium'
                    CHECK (priority IN ('low','medium','high','critical')),
  assignee_id     BIGINT REFERENCES users(id) ON DELETE SET NULL,
  due_date        DATE,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE govt_project_tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_govt_tasks" ON govt_project_tasks USING (true) WITH CHECK (true);

-- ── 4. Govt Compliance Checklist ────────────────────────────
CREATE TABLE IF NOT EXISTS govt_compliance (
  id              BIGSERIAL PRIMARY KEY,
  project_id      BIGINT REFERENCES govt_projects(id) ON DELETE CASCADE,
  item            TEXT NOT NULL,
  category        TEXT DEFAULT 'general',
  is_complete     BOOLEAN DEFAULT FALSE,
  completed_at    TIMESTAMPTZ,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE govt_compliance ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_govt_compliance" ON govt_compliance USING (true) WITH CHECK (true);

-- ── 5. MOU / Agreement Tracker ──────────────────────────────
CREATE TABLE IF NOT EXISTS govt_mous (
  id              BIGSERIAL PRIMARY KEY,
  client_id       BIGINT REFERENCES govt_clients(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  signed_date     DATE,
  expiry_date     DATE,
  doc_url         TEXT,
  status          TEXT NOT NULL DEFAULT 'active'
                    CHECK (status IN ('draft','active','expired','terminated','renewed')),
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE govt_mous ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_govt_mous" ON govt_mous USING (true) WITH CHECK (true);

-- ── 6. CRM Invoices ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_invoices (
  id              BIGSERIAL PRIMARY KEY,
  invoice_number  TEXT UNIQUE,
  lead_id         BIGINT REFERENCES leads(id) ON DELETE SET NULL,
  client_name     TEXT NOT NULL,
  client_email    TEXT,
  client_phone    TEXT,
  pillar          TEXT,
  service         TEXT,
  amount          NUMERIC(14,2) NOT NULL DEFAULT 0,
  tax_amount      NUMERIC(14,2) DEFAULT 0,
  total_amount    NUMERIC(14,2) NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft','sent','paid','overdue','cancelled')),
  due_date        DATE,
  paid_date       DATE,
  notes           TEXT,
  items           JSONB DEFAULT '[]',
  created_by      BIGINT REFERENCES users(id),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE crm_invoices ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_crm_invoices" ON crm_invoices USING (true) WITH CHECK (true);

-- ── 7. CRM Follow-up Log ────────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_followup_log (
  id              BIGSERIAL PRIMARY KEY,
  lead_id         BIGINT REFERENCES leads(id) ON DELETE CASCADE,
  note            TEXT NOT NULL,
  note_type       TEXT DEFAULT 'call'
                    CHECK (note_type IN ('call','email','whatsapp','meeting','note')),
  next_followup   DATE,
  created_by      BIGINT REFERENCES users(id),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE crm_followup_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_crm_followup" ON crm_followup_log USING (true) WITH CHECK (true);

-- ── 8. CRM Bulk Message Log ─────────────────────────────────
CREATE TABLE IF NOT EXISTS crm_bulk_messages (
  id              BIGSERIAL PRIMARY KEY,
  channel         TEXT NOT NULL CHECK (channel IN ('email','whatsapp')),
  segment         TEXT,
  subject         TEXT,
  message         TEXT NOT NULL,
  recipient_count INTEGER DEFAULT 0,
  sent_at         TIMESTAMPTZ DEFAULT NOW(),
  sent_by         BIGINT REFERENCES users(id)
);
ALTER TABLE crm_bulk_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_role_crm_bulk" ON crm_bulk_messages USING (true) WITH CHECK (true);

-- ── Extend govt_projects if missing columns ─────────────────
ALTER TABLE govt_projects ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE govt_projects ADD COLUMN IF NOT EXISTS assigned_to BIGINT REFERENCES users(id);
ALTER TABLE govt_projects ADD COLUMN IF NOT EXISTS start_date DATE;

-- ── Extend govt_clients if missing columns ──────────────────
ALTER TABLE govt_clients ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE govt_clients ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE govt_clients ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE govt_clients ADD COLUMN IF NOT EXISTS website TEXT;
ALTER TABLE govt_clients ADD COLUMN IF NOT EXISTS since_date DATE;

-- ── Extend leads for pillar auto-assign ─────────────────────
ALTER TABLE leads ADD COLUMN IF NOT EXISTS pillar TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS segment TEXT DEFAULT 'student';
ALTER TABLE leads ADD COLUMN IF NOT EXISTS service_interest TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS satisfaction_score INTEGER;

-- ── Invoice sequence function ────────────────────────────────
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS TEXT AS $$
DECLARE
  seq INTEGER;
  yr  TEXT := TO_CHAR(NOW(), 'YY');
BEGIN
  SELECT COALESCE(MAX(CAST(SPLIT_PART(invoice_number, '-', 3) AS INTEGER)), 0) + 1
    INTO seq FROM crm_invoices WHERE invoice_number LIKE 'KS-' || yr || '-%';
  RETURN 'KS-' || yr || '-' || LPAD(seq::TEXT, 4, '0');
END;
$$ LANGUAGE plpgsql;


-- ── FILE: saarthi_xpress_migration.sql ──
-- ============================================================
-- Saarthi Xpress Services Table
-- Run this in Supabase SQL editor
-- ============================================================

CREATE TABLE IF NOT EXISTS saarthi_xpress_services (
  id            SERIAL PRIMARY KEY,
  title         TEXT NOT NULL,
  slug          TEXT UNIQUE,
  category      TEXT DEFAULT 'express',
  short_description TEXT,
  delivery_hours INTEGER DEFAULT 24,  -- 1 = 1 Hour, 4 = 4 Hours, 24 = 24 Hours, 0 = Expert
  price_min     NUMERIC,
  price_max     NUMERIC,
  featured_image TEXT,
  rating        NUMERIC DEFAULT 0,
  total_orders  INTEGER DEFAULT 0,
  is_featured   BOOLEAN DEFAULT false,
  is_active     BOOLEAN DEFAULT true,
  tags          TEXT[] DEFAULT '{}',
  sort_order    INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION update_saarthi_xpress_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS saarthi_xpress_updated_at_trigger ON saarthi_xpress_services;
CREATE TRIGGER saarthi_xpress_updated_at_trigger
  BEFORE UPDATE ON saarthi_xpress_services
  FOR EACH ROW
  EXECUTE FUNCTION update_saarthi_xpress_updated_at();

-- Enable RLS
ALTER TABLE saarthi_xpress_services ENABLE ROW LEVEL SECURITY;

-- Public read for active services
CREATE POLICY "Public can read active saarthi xpress services"
  ON saarthi_xpress_services FOR SELECT
  USING (is_active = true);

-- Seed with Saarthi Express services from the official service catalog
INSERT INTO saarthi_xpress_services (title, slug, category, short_description, delivery_hours, price_min, price_max, is_featured, tags, sort_order)
VALUES
  ('Thesis Formatting (APA/MLA/IEEE)', 'thesis-formatting-apa-mla-ieee', 'Academic', 'Professional formatting and structure alignment as per APA, MLA or IEEE standards.', 4, 500, 2500, true, ARRAY['thesis','academic','formatting'], 1),
  ('AI Content Humanisation (Bypass Detectors)', 'ai-content-humanisation-bypass-detectors', 'Academic', 'Human-like rewriting and polishing to improve natural flow and reduce AI detection risk.', 4, 500, 2000, true, ARRAY['ai','rewrite','academic'], 2),
  ('ATS-Friendly Resume Writing', 'ats-friendly-resume-writing', 'Career', 'Strategy-led resume writing with ATS compatibility and recruiter-focused framing.', 4, 500, 1500, true, ARRAY['resume','ats','career'], 3),
  ('Statement of Purpose (SOP) Drafting', 'statement-of-purpose-sop-drafting', 'Career', 'Strong SOP drafting for admissions, scholarships and study abroad needs.', 4, 1000, 3000, true, ARRAY['sop','admissions','career'], 4),
  ('PowerPoint Presentation (PPT) Redesign', 'powerpoint-presentation-ppt-redesign', 'Design', 'Presentation redesign for clarity, strong storytelling and stakeholder-ready visuals.', 4, 800, 2500, true, ARRAY['ppt','presentation','design'], 5),
  ('Landing Page UI/UX Design', 'landing-page-ui-ux-design', 'Tech', 'Conversion-focused landing page design with intuitive structure and mobile-first flow.', 4, 1500, 4000, true, ARRAY['ux','landing-page','design'], 6),
  ('Investor Pitch Deck Creation', 'investor-pitch-deck-creation', 'Business', 'Professional investor deck with strong messaging and clean visual organization.', 4, 2000, 5000, true, ARRAY['pitch','investor','strategy'], 7),
  ('Blog Post Writing (500-800 words)', 'blog-post-writing-500-800-words', 'Content', 'SEO-friendly blog content for engagement, readability and strategic brand growth.', 4, 500, 1500, false, ARRAY['blog','seo','content'], 8),
  ('Urgent Plagiarism Removal & Rewriting', 'urgent-plagiarism-removal-rewriting', 'Academic', 'Quick plagiarism cleanup with contextual rewriting and original content improvement.', 4, 800, 3000, false, ARRAY['plagiarism','rewriting','academic'], 9),
  ('Research Paper Proofreading & Editing', 'research-paper-proofreading-editing', 'Academic', 'Technical proofreading and editing for accuracy, coherence and research quality.', 4, 800, 3000, false, ARRAY['research','proofreading','editing'], 10),
  ('Minimalist Logo Design', 'minimalist-logo-design', 'Design', 'Clean, memorable logo concepts tailored to your brand identity and positioning.', 4, 800, 2500, false, ARRAY['logo','branding','design'], 11),
  ('YouTube Thumbnail Design (High CTR)', 'youtube-thumbnail-design-high-ctr', 'Design', 'High-converting thumbnail design built for higher click-through and stronger visibility.', 4, 300, 800, false, ARRAY['thumbnail','youtube','design'], 12),
  ('Business Email Setup', 'business-email-setup', 'Tech', 'Professional business email setup and configuration for reliable communication.', 4, 500, 1500, false, ARRAY['email','business','setup'], 13),
  ('Basic API Integration', 'basic-api-integration', 'Tech', 'Functional API integration support for third-party and workflow-based systems.', 4, 1000, 3000, false, ARRAY['api','integration','backend'], 14),
  ('Video Subtitling / Captions (SRT)', 'video-subtitling-captions-srt', 'Design', 'Professional subtitle creation and sync support for videos and short-form content.', 4, 300, 800, false, ARRAY['subtitle','captions','video'], 15),
  ('Business Plan (Executive Summary)', 'business-plan-executive-summary', 'Business', 'Concise executive summary and planning support for new ventures and proposals.', 4, 1000, 3000, false, ARRAY['business-plan','strategy','summary'], 16),
  ('PDF to Word/Excel Conversion', 'pdf-to-word-excel-conversion', 'Content', 'Fast conversion of PDF files into editable Word or Excel documents.', 4, 200, 800, false, ARRAY['pdf','conversion','content'], 17),
  ('Data Cleaning & Formatting (Excel)', 'data-cleaning-formatting-excel', 'Content', 'Excel cleanup and organization for cleaner records and easier processing.', 4, 500, 1500, false, ARRAY['excel','data-cleaning','content'], 18),
  ('Google My Business Setup', 'google-my-business-setup', 'Tech', 'Business listing setup and local optimization to strengthen local discovery.', 4, 500, 1500, false, ARRAY['google-my-business','local','seo'], 19),
  ('Web Banner / Ad Creative Design', 'web-banner-ad-creative-design', 'Design', 'Ad-ready digital banner creatives for campaigns, promotion and lead generation.', 4, 500, 1500, false, ARRAY['banner','ads','design'], 20)
ON CONFLICT (slug) DO NOTHING;


-- ── FILE: campus_migration.sql ──
-- ─── 1. CAMPUS EVENTS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_events (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  college TEXT,
  event_date DATE,
  registrations INT DEFAULT 0,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming','completed','cancelled')),
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 2. CAMPUS AMBASSADORS ───────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_ambassadors (
  id BIGSERIAL PRIMARY KEY,
  fullname TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  college TEXT,
  referral_code TEXT UNIQUE,
  leads INT DEFAULT 0,
  revenue NUMERIC DEFAULT 0,
  commission NUMERIC DEFAULT 0,
  target INT DEFAULT 50,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 3. RLS POLICIES (FULL ACCESS) ─────────
ALTER TABLE campus_events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Full access" ON campus_events;
CREATE POLICY "Full access" ON campus_events FOR ALL USING (true) WITH CHECK (true);

ALTER TABLE campus_ambassadors ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Full access" ON campus_ambassadors;
CREATE POLICY "Full access" ON campus_ambassadors FOR ALL USING (true) WITH CHECK (true);

SELECT 'Campus migration complete!' as status;


-- ── FILE: campus_saarthi_v2.sql ──
-- ─── CAMPUS SAARTHI V2 MIGRATION ────────────────────────────────────────────
-- Run this in Supabase SQL editor

-- ─── 1. TRAINING MATERIALS (DB-backed) ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_training_materials (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  file_type TEXT DEFAULT 'pdf',
  pillar TEXT DEFAULT 'campus',
  is_published BOOLEAN DEFAULT true,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE campus_training_materials ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Full access campus training" ON campus_training_materials;
CREATE POLICY "Full access campus training" ON campus_training_materials FOR ALL USING (true) WITH CHECK (true);

-- ─── 2. REFERRAL CODE USAGE TRACKING ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_referral_uses (
  id BIGSERIAL PRIMARY KEY,
  ambassador_id BIGINT REFERENCES campus_ambassadors(id) ON DELETE CASCADE,
  referral_code TEXT NOT NULL,
  lead_name TEXT,
  lead_email TEXT,
  lead_phone TEXT,
  revenue NUMERIC DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'converted', 'lost')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE campus_referral_uses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Full access referral uses" ON campus_referral_uses;
CREATE POLICY "Full access referral uses" ON campus_referral_uses FOR ALL USING (true) WITH CHECK (true);

-- ─── 3. AMBASSADOR MONTHLY TARGETS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ambassador_monthly_targets (
  id BIGSERIAL PRIMARY KEY,
  ambassador_id BIGINT REFERENCES campus_ambassadors(id) ON DELETE CASCADE,
  month TEXT NOT NULL,  -- format: 'YYYY-MM'
  target INT DEFAULT 0,
  achieved INT DEFAULT 0,
  revenue NUMERIC DEFAULT 0,
  commission NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(ambassador_id, month)
);

ALTER TABLE ambassador_monthly_targets ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Full access monthly targets" ON ambassador_monthly_targets;
CREATE POLICY "Full access monthly targets" ON ambassador_monthly_targets FOR ALL USING (true) WITH CHECK (true);

-- ─── 4. ADD MISSING COLUMNS TO campus_ambassadors IF NOT EXISTS ──────────────
ALTER TABLE campus_ambassadors ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE campus_ambassadors ADD COLUMN IF NOT EXISTS city TEXT;

-- ─── 5. CREATE STORAGE BUCKET for campus training materials ──────────────────
-- Run this via Supabase dashboard: Storage > New bucket > campus-training (Public)
-- OR run: INSERT INTO storage.buckets (id, name, public) VALUES ('campus-training', 'campus-training', true) ON CONFLICT DO NOTHING;

SELECT 'Campus Saarthi v2 migration complete!' as status;


-- ── FILE: setup_hr_tables.sql ──
-- HR Management Tables (Payroll & Appraisals)

CREATE TABLE IF NOT EXISTS public.payroll (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  user_id BIGINT REFERENCES public.users(id) ON DELETE CASCADE,
  month VARCHAR(20) NOT NULL,
  year INT NOT NULL,
  base_salary DECIMAL(10,2) DEFAULT 0,
  bonuses DECIMAL(10,2) DEFAULT 0,
  deductions DECIMAL(10,2) DEFAULT 0,
  net_salary DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'unpaid', -- unpaid, paid
  payment_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.appraisals (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  user_id BIGINT REFERENCES public.users(id) ON DELETE CASCADE,
  reviewer_id BIGINT REFERENCES public.users(id) ON DELETE SET NULL,
  review_period VARCHAR(50) NOT NULL,
  performance_score INT NOT NULL, -- 1-10
  feedback TEXT,
  goals_achieved TEXT,
  areas_of_improvement TEXT,
  status VARCHAR(20) DEFAULT 'draft', -- draft, finalized
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies
ALTER TABLE public.payroll ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appraisals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "SuperAdmins and Board can view payroll" ON public.payroll;
CREATE POLICY "SuperAdmins and Board can view payroll"
  ON public.payroll FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'board_member')
    )
    OR user_id = auth.uid()
  );

DROP POLICY IF EXISTS "SuperAdmins can manage payroll" ON public.payroll;
CREATE POLICY "SuperAdmins can manage payroll"
  ON public.payroll FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role = 'super_admin'
    )
  );

DROP POLICY IF EXISTS "SuperAdmins and Board can view appraisals" ON public.appraisals;
CREATE POLICY "SuperAdmins and Board can view appraisals"
  ON public.appraisals FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'board_member')
    )
    OR user_id = auth.uid()
  );

DROP POLICY IF EXISTS "SuperAdmins can manage appraisals" ON public.appraisals;
CREATE POLICY "SuperAdmins can manage appraisals"
  ON public.appraisals FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role = 'super_admin'
    )
  );


-- ── FILE: fix_ops_tables.sql ──
-- Fix Operations & Digital Marketing Tables

CREATE TABLE IF NOT EXISTS ops_inventory (
  id BIGSERIAL PRIMARY KEY,
  item_name VARCHAR(200) NOT NULL,
  category VARCHAR(100),
  quantity INT DEFAULT 0,
  min_threshold INT DEFAULT 10,
  unit_price DECIMAL(10,2),
  supplier_id BIGINT,
  status VARCHAR(20) DEFAULT 'in_stock',
  last_restocked TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS interdept_tasks (
  id BIGSERIAL PRIMARY KEY,
  from_user_id BIGINT,
  to_department VARCHAR(100) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  priority VARCHAR(20) DEFAULT 'medium',
  status VARCHAR(20) DEFAULT 'pending',
  due_date TIMESTAMPTZ,
  completed_by BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_seo_keywords (
  id BIGSERIAL PRIMARY KEY,
  keyword VARCHAR(200) NOT NULL,
  search_volume INT,
  difficulty INT,
  current_rank INT,
  target_url TEXT,
  status VARCHAR(20) DEFAULT 'tracking',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_ad_campaigns (
  id BIGSERIAL PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  campaign_name VARCHAR(200) NOT NULL,
  budget DECIMAL(10,2),
  spent DECIMAL(10,2) DEFAULT 0,
  clicks INT DEFAULT 0,
  impressions INT DEFAULT 0,
  conversions INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_social_posts (
  id BIGSERIAL PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  post_content TEXT NOT NULL,
  media_url TEXT,
  scheduled_for TIMESTAMPTZ,
  likes INT DEFAULT 0,
  shares INT DEFAULT 0,
  comments INT DEFAULT 0,
  status VARCHAR(20) DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_email_campaigns (
  id BIGSERIAL PRIMARY KEY,
  subject VARCHAR(200) NOT NULL,
  audience_segment VARCHAR(100),
  sent_count INT DEFAULT 0,
  open_rate DECIMAL(5,2) DEFAULT 0.00,
  click_rate DECIMAL(5,2) DEFAULT 0.00,
  status VARCHAR(20) DEFAULT 'draft',
  scheduled_for TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_content_performance (
  id BIGSERIAL PRIMARY KEY,
  content_type VARCHAR(50) NOT NULL,
  title VARCHAR(200) NOT NULL,
  url TEXT,
  views INT DEFAULT 0,
  engagement_time INT DEFAULT 0,
  bounce_rate DECIMAL(5,2) DEFAULT 0.00,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Force PostgREST to reload schema cache
NOTIFY pgrst, 'reload schema';


-- ── FILE: fix_all_panels.sql ──
-- ============================================================
-- KaryaSaarthi — FULL PANEL FIX MIGRATION v3
-- Run this ENTIRE file in Supabase SQL Editor
-- ============================================================

-- ─── 1. PREVIOUS MIGRATIONS (idempotent) ─────────────────────
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS deadline TIMESTAMPTZ;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS priority TEXT DEFAULT 'medium';
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS sla_breach BOOLEAN DEFAULT FALSE;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS vendor_price NUMERIC;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

CREATE TABLE IF NOT EXISTS legal_documents (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT DEFAULT 'policy',
  status TEXT DEFAULT 'draft',
  description TEXT,
  file_url TEXT,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sop_documents (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  category TEXT DEFAULT 'general',
  version TEXT DEFAULT '1.0',
  is_published BOOLEAN DEFAULT false,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  source TEXT DEFAULT 'other',
  stage TEXT DEFAULT 'new',
  expected_value NUMERIC,
  notes TEXT,
  follow_up_date DATE,
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 2. PROJECT TASKS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS project_tasks (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT REFERENCES service_requests(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  assignee TEXT,
  assignee_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  deadline DATE,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low','medium','high','urgent')),
  status TEXT DEFAULT 'todo' CHECK (status IN ('todo','in_progress','review','done')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 3. PROJECT COMM LOGS ────────────────────────────────────
CREATE TABLE IF NOT EXISTS project_comm_logs (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT REFERENCES service_requests(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  author TEXT NOT NULL,
  type TEXT DEFAULT 'note' CHECK (type IN ('note','call','email','meeting','escalation')),
  author_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 4. PROJECT CHECKLISTS ───────────────────────────────────
CREATE TABLE IF NOT EXISTS project_checklists (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT REFERENCES service_requests(id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  checked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 5. CALLING LOGS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS calling_logs (
  id BIGSERIAL PRIMARY KEY,
  caller_name TEXT NOT NULL,
  prospect_name TEXT NOT NULL,
  prospect_phone TEXT,
  duration TEXT,
  outcome TEXT DEFAULT 'interested' CHECK (outcome IN ('interested','not_interested','callback','converted','no_answer')),
  notes TEXT,
  lead_id BIGINT REFERENCES leads(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 6. CALLING SCRIPTS ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS calling_scripts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  objection_handling TEXT,
  category TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 7. CAMPUS EVENTS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_events (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  college TEXT,
  event_date DATE,
  registrations INT DEFAULT 0,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming','completed','cancelled')),
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 8. CAMPUS AMBASSADORS ───────────────────────────────────
CREATE TABLE IF NOT EXISTS campus_ambassadors (
  id BIGSERIAL PRIMARY KEY,
  fullname TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  college TEXT,
  referral_code TEXT UNIQUE,
  leads INT DEFAULT 0,
  revenue NUMERIC DEFAULT 0,
  commission NUMERIC DEFAULT 0,
  target INT DEFAULT 50,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 9. CALLERS ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS callers (
  id BIGSERIAL PRIMARY KEY,
  fullname TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  shift TEXT DEFAULT 'morning' CHECK (shift IN ('morning','afternoon','evening','night')),
  calls_today INT DEFAULT 0,
  leads_today INT DEFAULT 0,
  conversion_rate NUMERIC DEFAULT 0,
  revenue NUMERIC DEFAULT 0,
  target_calls INT DEFAULT 50,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 10. CAMPAIGNS ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS campaigns (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'digital',
  channel TEXT DEFAULT 'social',
  budget NUMERIC,
  start_date DATE,
  end_date DATE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','paused','completed','draft')),
  leads_generated INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 11. GOVERNMENT TENDERS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS govt_tenders (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  dept TEXT,
  value TEXT,
  deadline DATE,
  submission_ref TEXT,
  status TEXT DEFAULT 'under_review' CHECK (status IN ('under_review','preparing','submitted','won','lost')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 12. GOVERNMENT CLIENTS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS govt_clients (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  dept TEXT,
  state TEXT,
  contact_person TEXT,
  contract_value TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 13. GOVERNMENT PROJECTS ─────────────────────────────────
CREATE TABLE IF NOT EXISTS govt_projects (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  client_name TEXT,
  phase TEXT DEFAULT 'proposal' CHECK (phase IN ('proposal','approval','execution','review','completed')),
  progress INT DEFAULT 0,
  deadline DATE,
  value TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 14. GOVERNMENT DOCUMENTS ────────────────────────────────
CREATE TABLE IF NOT EXISTS govt_documents (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  doc_type TEXT DEFAULT 'MOU' CHECK (doc_type IN ('MOU','Contract','Letter of Intent','Quotation','Report','Certificate')),
  status TEXT DEFAULT 'valid' CHECK (status IN ('valid','expired','pending','draft')),
  file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 15. MARKET B2B CLIENTS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS market_clients (
  id BIGSERIAL PRIMARY KEY,
  company TEXT NOT NULL,
  industry TEXT,
  contact_person TEXT,
  phone TEXT,
  email TEXT,
  contract_value TEXT,
  stage TEXT DEFAULT 'prospect',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 16. MARKET DEALS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS market_deals (
  id BIGSERIAL PRIMARY KEY,
  company TEXT NOT NULL,
  service TEXT,
  value TEXT,
  probability INT DEFAULT 50,
  close_date DATE,
  stage TEXT DEFAULT 'qualifying',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 17. MARKET RESEARCH ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS market_research (
  id BIGSERIAL PRIMARY KEY,
  sector TEXT NOT NULL,
  insight TEXT NOT NULL,
  source TEXT,
  research_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 18. MARKET PARTNERS ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS market_partners (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  partner_type TEXT DEFAULT 'channel',
  benefit TEXT,
  contact_person TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── 19. DIGITAL & OPS SUB-TABLES ──────────────────────────────
CREATE TABLE IF NOT EXISTS marketing_calendar (id BIGSERIAL PRIMARY KEY, title TEXT NOT NULL, type TEXT, platform TEXT, date DATE, status TEXT DEFAULT 'planned', created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS marketing_referrals (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, code TEXT NOT NULL UNIQUE, referrals INT DEFAULT 0, commission NUMERIC DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS marketing_events (id BIGSERIAL PRIMARY KEY, title TEXT NOT NULL, type TEXT, venue TEXT, capacity INT DEFAULT 0, registrations INT DEFAULT 0, date DATE, status TEXT DEFAULT 'upcoming', created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS marketing_competitors (id BIGSERIAL PRIMARY KEY, competitor TEXT NOT NULL, strength TEXT, weakness TEXT, note TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS marketing_brand_assets (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, type TEXT, url TEXT, description TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS dm_seo_keywords (id BIGSERIAL PRIMARY KEY, keyword TEXT NOT NULL, position INT DEFAULT 50, volume INT DEFAULT 0, change INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS dm_ad_campaigns (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, platform TEXT, spend NUMERIC DEFAULT 0, clicks INT DEFAULT 0, conversions INT DEFAULT 0, cpc NUMERIC DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS dm_social_posts (id BIGSERIAL PRIMARY KEY, platform TEXT, content TEXT NOT NULL, date TIMESTAMPTZ, likes INT DEFAULT 0, reach INT DEFAULT 0, status TEXT DEFAULT 'scheduled', created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS dm_email_campaigns (id BIGSERIAL PRIMARY KEY, subject TEXT NOT NULL, sent INT DEFAULT 0, opens INT DEFAULT 0, clicks INT DEFAULT 0, date DATE, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS dm_content_performance (id BIGSERIAL PRIMARY KEY, title TEXT NOT NULL, type TEXT, views INT DEFAULT 0, date DATE, link TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS ops_inventory (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL, type TEXT, cost NUMERIC DEFAULT 0, renewal_date DATE, status TEXT DEFAULT 'active', vendor TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
CREATE TABLE IF NOT EXISTS interdept_tasks (id BIGSERIAL PRIMARY KEY, task TEXT NOT NULL, "from" TEXT, "to" TEXT, due DATE, status TEXT DEFAULT 'pending', created_at TIMESTAMPTZ DEFAULT NOW());

-- ─── 20. RLS POLICIES (FULL ACCESS — ADJUST IN PROD) ─────────
DO $$
DECLARE
  tbls TEXT[] := ARRAY[
    'project_tasks','project_comm_logs','project_checklists',
    'calling_logs','calling_scripts','campus_events','campus_ambassadors','callers',
    'campaigns','legal_documents','sop_documents','leads',
    'govt_tenders','govt_clients','govt_projects','govt_documents',
    'market_clients','market_deals','market_research','market_partners',
    'marketing_calendar', 'marketing_referrals', 'marketing_events', 'marketing_competitors', 'marketing_brand_assets',
    'dm_seo_keywords', 'dm_ad_campaigns', 'dm_social_posts', 'dm_email_campaigns', 'dm_content_performance',
    'ops_inventory', 'interdept_tasks'
  ];
  t TEXT;
BEGIN
  FOREACH t IN ARRAY tbls LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS "Full access" ON %I', t);
    EXECUTE format('CREATE POLICY "Full access" ON %I FOR ALL USING (true) WITH CHECK (true)', t);
  END LOOP;
END $$;

-- ─── 20. SEED DATA ───────────────────────────────────────────
INSERT INTO sop_documents (title, content, category, version, is_published) VALUES
  ('Client Onboarding Process', E'Step 1: Initial call\nStep 2: Requirements gathering\nStep 3: Proposal sent\nStep 4: Agreement signed\nStep 5: Project kick-off', 'operations', '1.0', true),
  ('Vendor Assignment Guidelines', E'1. Check expertise match\n2. Verify workload < 5 active projects\n3. Get vendor confirmation\n4. Set SLA deadline', 'operations', '1.0', true),
  ('Lead Conversion SOP', E'1. Initial contact within 2 hours\n2. Qualify budget and timeline\n3. Send proposal within 24 hours\n4. Follow up every 2 days', 'calling', '1.0', true)
ON CONFLICT DO NOTHING;

INSERT INTO legal_documents (title, type, status, description) VALUES
  ('Privacy Policy v2.1', 'policy', 'approved', 'Platform privacy policy governing user data collection and usage'),
  ('Vendor Agreement Template', 'agreement', 'approved', 'Standard vendor onboarding agreement template'),
  ('MOU – Campus Saarthi Partnership', 'mou', 'pending_approval', 'Memorandum of Understanding with partner institutions'),
  ('Compliance Checklist FY2025', 'compliance', 'draft', 'Annual regulatory compliance checklist')
ON CONFLICT DO NOTHING;

INSERT INTO calling_scripts (title, content, objection_handling, category) VALUES
  ('Cold Call Opening', E'Hi, am I speaking with [Name]?\nGreat! I''m [Your Name] from KaryaSaarthi.\nWe help students and professionals with career growth.\nDo you have 2 minutes?', 'If they say busy: "I completely understand. When would be a good time to call back?"', 'general'),
  ('Follow-up Call', E'Hi [Name], this is [Your Name] from KaryaSaarthi.\nI''m following up on our previous conversation about [topic].\nHave you had a chance to review what we discussed?', 'If no recall: "We spoke about our [service] program that helps with [benefit]. Let me give you a quick recap."', 'follow_up')
ON CONFLICT DO NOTHING;

SELECT 'Full panel migration v3 complete!' as status;


-- ── FILE: about_services_migration.sql ──
-- ============================================================
-- About Page Dynamic Content Tables
-- ============================================================

-- Company vision & mission (singleton)
CREATE TABLE IF NOT EXISTS about_company (
  id SERIAL PRIMARY KEY,
  vision TEXT,
  mission TEXT,
  story TEXT,
  tagline TEXT DEFAULT 'From a small idea to India''s most trusted work companion — powered by passion, driven by purpose.',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default row if none exists
INSERT INTO about_company (vision, mission, story)
SELECT
  'To create a global platform where knowledge meets opportunity, making quality education and professional services accessible to every student and business across India and beyond.',
  'To empower 10 million students and 1 million businesses by 2030 through collaborative learning and affordable professional services.',
  'Karya Saarthi was founded with a vision to bridge the gap between what education teaches and what the industry demands.'
WHERE NOT EXISTS (SELECT 1 FROM about_company);

-- Timeline entries
CREATE TABLE IF NOT EXISTS about_timeline (
  id SERIAL PRIMARY KEY,
  year VARCHAR(10) NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default timeline
INSERT INTO about_timeline (year, title, description, sort_order) VALUES
  ('2024', 'Karya Saarthi Founded', 'Started with a vision to make professional services accessible to every student and business.', 1),
  ('2024', 'First 100 Clients', 'Crossed 100 happy clients within 6 months of launch.', 2),
  ('2025', '500+ Projects Done', 'Expanded to 50+ service categories across academic, tech, and design.', 3),
  ('2025', 'Going Digital', 'Launched online platform with AI-powered service matching and project tracking.', 4)
ON CONFLICT DO NOTHING;

-- Achievement stats
CREATE TABLE IF NOT EXISTS about_achievements (
  id SERIAL PRIMARY KEY,
  icon VARCHAR(20) DEFAULT '🏆',
  value VARCHAR(50) NOT NULL,
  label VARCHAR(100) NOT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default achievements
INSERT INTO about_achievements (icon, value, label, sort_order) VALUES
  ('🏆', '500+', 'Projects Delivered', 1),
  ('⭐', '4.9/5', 'Average Rating', 2),
  ('🎓', '50+', 'Service Categories', 3),
  ('🌐', '10+', 'Cities Served', 4),
  ('👨‍💼', '100+', 'Verified Experts', 5),
  ('🔄', '80%', 'Repeat Rate', 6)
ON CONFLICT DO NOTHING;

-- Team members / Board of Directors
CREATE TABLE IF NOT EXISTS about_members (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  role VARCHAR(200) NOT NULL,
  image_url TEXT,
  vision TEXT,
  mission TEXT,
  statement TEXT,
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default members
INSERT INTO about_members (name, role, image_url, vision, mission, statement, sort_order) VALUES
  ('Adv. Saloni Kumari', 'Founder & Director', '/images/team/Saloni.jpg',
   'To create a global platform where knowledge meets opportunity, making quality education and professional services accessible to every student and business across India and beyond.',
   'To empower 10 million students and 1 million businesses by 2030 through collaborative learning and affordable professional services.',
   'As a legal professional turned entrepreneur, I''ve witnessed the gap between what education teaches and what the industry demands. Karya Saarthi bridges that gap. We are not service providers; we are growth partners.',
   1),
  ('Pawandeep Kaur', 'Co-Founder & Project Manager Head', '/images/team/Pawandeep.jpg',
   'To build the most efficient and customer-centric project delivery system in India.',
   'To ensure 100% on-time delivery with 98%+ customer satisfaction through transparent communication and quality control.',
   'Project management is not about deadlines alone - it''s about people. Every project has a student behind it with dreams. My role is to ensure they sleep peacefully knowing their project is in safe hands.',
   2),
  ('Bhawna', 'HR Executive', '/images/team/Bhawna.jpeg',
   'To build the strongest network of verified experts where talent meets opportunity.',
   'To recruit, train, and retain the best talent with 1000+ verified experts across 100+ specializations by 2027.',
   'People are our biggest asset. Every vendor we hire, every intern we train - they all contribute to the Karya Saarthi family.',
   3),
  ('Rakhi Bhatt', 'Operations Manager', '/images/team/Rakhi.jpeg',
   'To create the most streamlined operational framework where every customer query is resolved within hours.',
   'To maintain 99% operational efficiency through daily monitoring, customer feedback integration, and continuous improvement.',
   'Operations is the backbone of any business. I monitor, I improve, I optimize - daily.',
   4)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Services: ensure featured_image, is_active, is_featured columns exist
-- (safe to run even if columns already exist)
-- ============================================================
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='featured_image') THEN
    ALTER TABLE services ADD COLUMN featured_image TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='is_active') THEN
    ALTER TABLE services ADD COLUMN is_active BOOLEAN DEFAULT TRUE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='is_featured') THEN
    ALTER TABLE services ADD COLUMN is_featured BOOLEAN DEFAULT FALSE;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='rating') THEN
    ALTER TABLE services ADD COLUMN rating NUMERIC(3,2) DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='total_orders') THEN
    ALTER TABLE services ADD COLUMN total_orders INT DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='services' AND column_name='tags') THEN
    ALTER TABLE services ADD COLUMN tags TEXT[] DEFAULT '{}';
  END IF;
END $$;

-- RLS: allow public reads for about tables
ALTER TABLE about_company ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_members ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "about_company_public_read" ON about_company;
CREATE POLICY "about_company_public_read" ON about_company FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_timeline_public_read" ON about_timeline;
CREATE POLICY "about_timeline_public_read" ON about_timeline FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_achievements_public_read" ON about_achievements;
CREATE POLICY "about_achievements_public_read" ON about_achievements FOR SELECT USING (true);

DROP POLICY IF EXISTS "about_members_public_read" ON about_members;
CREATE POLICY "about_members_public_read" ON about_members FOR SELECT USING (is_active = true);


-- ── FILE: blueprint_completion_setup.sql ──
-- =====================================================================
-- blueprint_completion_setup.sql
-- Run this in your Supabase SQL Editor
-- =====================================================================

-- ── Market Saarthi: Field Agents Pillar ──

CREATE TABLE IF NOT EXISTS field_agents (
  id             BIGSERIAL PRIMARY KEY,
  fullname       TEXT NOT NULL,
  phone          TEXT,
  email          TEXT,
  territory      TEXT,
  city           TEXT,
  daily_target   INT DEFAULT 5,
  total_leads    INT DEFAULT 0,
  total_revenue  NUMERIC(10,2) DEFAULT 0,
  status         TEXT DEFAULT 'active' CHECK (status IN ('active','inactive','on_leave')),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS field_visits (
  id             BIGSERIAL PRIMARY KEY,
  agent_id       BIGINT REFERENCES field_agents(id) ON DELETE SET NULL,
  agent_name     TEXT,
  area           TEXT NOT NULL,
  city           TEXT,
  contact_name   TEXT,
  contact_phone  TEXT,
  geo_lat        NUMERIC(10,6),
  geo_lng        NUMERIC(10,6),
  outcome        TEXT DEFAULT 'visited' CHECK (outcome IN ('visited','interested','not_home','declined')),
  notes          TEXT,
  visit_date     DATE DEFAULT CURRENT_DATE,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS field_stalls (
  id              BIGSERIAL PRIMARY KEY,
  agent_id        BIGINT REFERENCES field_agents(id) ON DELETE SET NULL,
  agent_name      TEXT,
  event_name      TEXT NOT NULL,
  location        TEXT,
  city            TEXT,
  stall_date      DATE DEFAULT CURRENT_DATE,
  footfall        INT DEFAULT 0,
  leads_collected INT DEFAULT 0,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS walk_in_leads (
  id               BIGSERIAL PRIMARY KEY,
  agent_id         BIGINT REFERENCES field_agents(id) ON DELETE SET NULL,
  agent_name       TEXT,
  name             TEXT NOT NULL,
  phone            TEXT NOT NULL,
  email            TEXT,
  service_interest TEXT,
  city             TEXT,
  notes            TEXT,
  status           TEXT DEFAULT 'new' CHECK (status IN ('new','contacted','converted','lost')),
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── Digital Saarthi: Content Calendar ──
CREATE TABLE IF NOT EXISTS content_calendar (
  id             BIGSERIAL PRIMARY KEY,
  creator_id     BIGINT,
  creator_name   TEXT,
  platform       TEXT NOT NULL,
  content_type   TEXT DEFAULT 'post',
  title          TEXT,
  scheduled_date DATE NOT NULL,
  status         TEXT DEFAULT 'planned' CHECK (status IN ('planned','in_progress','published','cancelled')),
  notes          TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ── Digital: Digital Revenue per campaign ──
CREATE TABLE IF NOT EXISTS digital_campaign_revenue (
  id              BIGSERIAL PRIMARY KEY,
  campaign_name   TEXT NOT NULL,
  channel         TEXT,
  platform        TEXT,
  creator_id      BIGINT,
  creator_name    TEXT,
  revenue_amount  NUMERIC(10,2) DEFAULT 0,
  leads_generated INT DEFAULT 0,
  conversions     INT DEFAULT 0,
  period_start    DATE,
  period_end      DATE,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── BOD: Board Meeting Notes ──
CREATE TABLE IF NOT EXISTS board_meeting_notes (
  id           BIGSERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  meeting_date DATE NOT NULL,
  agenda       TEXT,
  minutes      TEXT,
  file_url     TEXT,
  created_by   BIGINT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ── BOD: Brand Assets ──
CREATE TABLE IF NOT EXISTS brand_assets (
  id           BIGSERIAL PRIMARY KEY,
  name         TEXT NOT NULL,
  category     TEXT DEFAULT 'logo' CHECK (category IN ('logo','guideline','template','banner','presentation','legal','other')),
  file_url     TEXT NOT NULL,
  description  TEXT,
  uploaded_by  BIGINT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ── Add guest_name + episode_number + audio_url to events if missing ──
ALTER TABLE events ADD COLUMN IF NOT EXISTS guest_name TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS episode_number INT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS audio_url TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS recording_url TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS speaker_name TEXT;

-- ── Add referral_code to crm_leads if missing ──
ALTER TABLE crm_leads ADD COLUMN IF NOT EXISTS referral_code TEXT;

-- ── Add lead_score to crm_leads if missing ──
ALTER TABLE crm_leads ADD COLUMN IF NOT EXISTS lead_score INT DEFAULT 0;

-- ── Enable RLS (permissive for now) ──
ALTER TABLE field_agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE field_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE field_stalls ENABLE ROW LEVEL SECURITY;
ALTER TABLE walk_in_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_campaign_revenue ENABLE ROW LEVEL SECURITY;
ALTER TABLE board_meeting_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_assets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all for authenticated" ON field_agents;
CREATE POLICY "Allow all for authenticated" ON field_agents FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON field_visits;
CREATE POLICY "Allow all for authenticated" ON field_visits FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON field_stalls;
CREATE POLICY "Allow all for authenticated" ON field_stalls FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON walk_in_leads;
CREATE POLICY "Allow all for authenticated" ON walk_in_leads FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON content_calendar;
CREATE POLICY "Allow all for authenticated" ON content_calendar FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON digital_campaign_revenue;
CREATE POLICY "Allow all for authenticated" ON digital_campaign_revenue FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON board_meeting_notes;
CREATE POLICY "Allow all for authenticated" ON board_meeting_notes FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for authenticated" ON brand_assets;
CREATE POLICY "Allow all for authenticated" ON brand_assets FOR ALL USING (true);


-- ── FILE: phase4_update.sql ──
-- KaryaSaarthi Phase 4 Migration SQL
-- Run this in Supabase SQL Editor

-- 1. Ratings table
CREATE TABLE IF NOT EXISTS ratings (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE,
    customer_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    vendor_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(project_id, customer_id)
);
CREATE INDEX IF NOT EXISTS idx_ratings_vendor ON ratings(vendor_id);
CREATE INDEX IF NOT EXISTS idx_ratings_project ON ratings(project_id);

-- 2. Notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT,
    project_id BIGINT REFERENCES service_requests(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(is_read);

-- 3. RLS
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role full access" ON ratings;
CREATE POLICY "Service role full access" ON ratings FOR ALL USING (true);

DROP POLICY IF EXISTS "Service role full access" ON notifications;
CREATE POLICY "Service role full access" ON notifications FOR ALL USING (true);


-- ── FILE: phase5_additional_tables.sql ──
-- ========================================================
-- KaryaSaarthi Phase 5 — Additional Tables
-- Run AFTER phase5_enterprise_schema.sql
-- ========================================================

-- Payments table (Razorpay)
CREATE TABLE IF NOT EXISTS payments (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  razorpay_order_id TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT,
  invoice_id BIGINT REFERENCES invoices(id) ON DELETE SET NULL,
  service_id BIGINT REFERENCES services(id) ON DELETE SET NULL,
  amount DECIMAL(12,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'captured', 'paid', 'failed', 'refunded')),
  description TEXT,
  captured_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Newsletter subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Service wishlist
CREATE TABLE IF NOT EXISTS service_wishlist (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id BIGINT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, service_id)
);

-- Service enquiries
CREATE TABLE IF NOT EXISTS service_enquiries (
  id BIGSERIAL PRIMARY KEY,
  service_id BIGINT REFERENCES services(id) ON DELETE SET NULL,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  budget TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Event registrations (if not already in phase5 schema)
CREATE TABLE IF NOT EXISTS event_registrations (
  id BIGSERIAL PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  team_name TEXT,
  team_members TEXT,
  status TEXT DEFAULT 'registered' CHECK (status IN ('registered', 'confirmed', 'attended', 'cancelled', 'no_show')),
  payment_status TEXT DEFAULT 'free' CHECK (payment_status IN ('free', 'pending', 'paid', 'refunded')),
  razorpay_payment_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Invoice items (if not already created)
CREATE TABLE IF NOT EXISTS invoice_items (
  id BIGSERIAL PRIMARY KEY,
  invoice_id BIGINT NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity INTEGER DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  total DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lead notes (activity log)
CREATE TABLE IF NOT EXISTS lead_notes (
  id BIGSERIAL PRIMARY KEY,
  lead_id BIGINT NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  note TEXT NOT NULL,
  note_type TEXT DEFAULT 'note' CHECK (note_type IN ('note', 'call', 'email', 'meeting', 'stage_change')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add missing columns to existing tables (safe with IF NOT EXISTS equivalent)
ALTER TABLE users ADD COLUMN IF NOT EXISTS joining_date DATE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS employee_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS pillar_role TEXT;
ALTER TABLE service_requests ADD COLUMN IF NOT EXISTS sla_breach BOOLEAN DEFAULT false;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS razorpay_payment_id TEXT;
ALTER TABLE leave_requests ADD COLUMN IF NOT EXISTS reviewed_by BIGINT REFERENCES users(id);
ALTER TABLE leave_requests ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ;

-- RLS Policies for new tables
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Payments own" ON payments FOR SELECT USING (user_id IN (SELECT id FROM users WHERE id = user_id));
CREATE POLICY "Wishlist own" ON service_wishlist FOR ALL USING (true);
CREATE POLICY "Enquiries insert" ON service_enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Event reg insert" ON event_registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Newsletter insert" ON newsletter_subscribers FOR INSERT WITH CHECK (true);


-- ── FILE: phase6_migration.sql ──
-- ============================================================
-- KaryaSaarthi — Phase 6 Migration
-- Safe to run on top of phase5_enterprise_schema.sql
--   AND phase5_complete_schema.sql (whichever you ran)
-- All statements use IF NOT EXISTS / DO $$ blocks
-- Run this entire file in Supabase SQL Editor
-- ============================================================


-- ─── SECTION 1: Extend existing tables safely ────────────────────

-- leads: add consultation/callback type support
ALTER TABLE leads ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'lead'
  CHECK (type IN ('lead', 'consultation', 'callback', 'enquiry'));
ALTER TABLE leads ADD COLUMN IF NOT EXISTS preferred_date DATE;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS preferred_time TEXT;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS referral_code TEXT;

-- service_enquiries: add deadline + referral support
ALTER TABLE service_enquiries ADD COLUMN IF NOT EXISTS deadline DATE;
ALTER TABLE service_enquiries ADD COLUMN IF NOT EXISTS referral_code TEXT;
ALTER TABLE service_enquiries ADD COLUMN IF NOT EXISTS step_completed INT DEFAULT 3;

-- campaigns: extend with channel + budget tracking
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS channel TEXT
  CHECK (channel IN ('google', 'meta', 'linkedin', 'email', 'organic', 'whatsapp', 'referral', 'other') OR channel IS NULL);
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS budget DECIMAL(12,2) DEFAULT 0;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS spent DECIMAL(12,2) DEFAULT 0;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS leads_generated INT DEFAULT 0;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS start_date DATE;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS end_date DATE;
ALTER TABLE campaigns ADD COLUMN IF NOT EXISTS subject TEXT;

-- pillar_members: add monthly targets + platform assignments
ALTER TABLE pillar_members ADD COLUMN IF NOT EXISTS monthly_target INT DEFAULT 0;
ALTER TABLE pillar_members ADD COLUMN IF NOT EXISTS platform_assignment TEXT;  -- for digital pillar
ALTER TABLE pillar_members ADD COLUMN IF NOT EXISTS shift_schedule TEXT;       -- for calling pillar
ALTER TABLE pillar_members ADD COLUMN IF NOT EXISTS territory_zone TEXT;       -- for market pillar

-- tenders: extend if exists (from phase5_enterprise_schema.sql only, not complete)
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'tenders') THEN
    CREATE TABLE tenders (
      id BIGSERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      organisation TEXT,
      tender_number TEXT,
      published_date DATE,
      deadline DATE,
      estimated_value DECIMAL(15,2),
      status TEXT DEFAULT 'new' CHECK (status IN ('new','applied','shortlisted','won','lost','withdrawn')),
      category TEXT,
      document_url TEXT,
      notes TEXT,
      compliance_checklist JSONB DEFAULT '[]',
      assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  ELSE
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS compliance_checklist JSONB DEFAULT '[]';
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS mou_expiry_date DATE;
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS contact_name TEXT;
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS contact_email TEXT;
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS contact_phone TEXT;
    ALTER TABLE tenders ADD COLUMN IF NOT EXISTS bid_document_url TEXT;
  END IF;
END $$;

-- call_logs: extend if exists
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'call_logs') THEN
    CREATE TABLE call_logs (
      id BIGSERIAL PRIMARY KEY,
      caller_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
      lead_id BIGINT REFERENCES leads(id) ON DELETE SET NULL,
      phone TEXT NOT NULL,
      duration_seconds INT DEFAULT 0,
      outcome TEXT DEFAULT 'no_answer'
        CHECK (outcome IN ('no_answer','voicemail','interested','not_interested','callback','converted','wrong_number')),
      notes TEXT,
      follow_up_date DATE,
      called_at TIMESTAMPTZ DEFAULT NOW()
    );
  ELSE
    ALTER TABLE call_logs ADD COLUMN IF NOT EXISTS follow_up_date DATE;
  END IF;
END $$;


-- ─── SECTION 2: NEW TABLES ────────────────────────────────────────

-- Referral Codes (for ambassadors and campaigns)
CREATE TABLE IF NOT EXISTS referral_codes (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  pillar_member_id BIGINT REFERENCES pillar_members(id) ON DELETE SET NULL,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  uses INT DEFAULT 0,
  max_uses INT,                      -- NULL = unlimited
  discount_percent DECIMAL(5,2) DEFAULT 0,
  bonus_amount DECIMAL(10,2) DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_referral_codes_code ON referral_codes(code);
CREATE INDEX IF NOT EXISTS idx_referral_codes_member ON referral_codes(pillar_member_id);

-- SOP Documents (Operations — shared library)
CREATE TABLE IF NOT EXISTS sop_documents (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  category TEXT DEFAULT 'general'
    CHECK (category IN ('general','operations','campus','digital','calling','government','market','hr','finance')),
  version TEXT DEFAULT '1.0',
  is_published BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  file_url TEXT,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_sop_category ON sop_documents(category);
CREATE INDEX IF NOT EXISTS idx_sop_published ON sop_documents(is_published);

-- Social Media Posts (Digital Marketing scheduling)
CREATE TABLE IF NOT EXISTS social_posts (
  id BIGSERIAL PRIMARY KEY,
  platform TEXT NOT NULL
    CHECK (platform IN ('instagram','facebook','linkedin','twitter','youtube','whatsapp')),
  title TEXT,
  content TEXT NOT NULL,
  media_url TEXT,
  hashtags TEXT[] DEFAULT '{}',
  scheduled_at TIMESTAMPTZ,
  published_at TIMESTAMPTZ,
  status TEXT DEFAULT 'draft'
    CHECK (status IN ('draft','scheduled','published','failed','cancelled')),
  likes INT DEFAULT 0,
  comments INT DEFAULT 0,
  shares INT DEFAULT 0,
  reach INT DEFAULT 0,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  campaign_id BIGINT REFERENCES campaigns(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_social_posts_platform ON social_posts(platform);
CREATE INDEX IF NOT EXISTS idx_social_posts_status ON social_posts(status);
CREATE INDEX IF NOT EXISTS idx_social_posts_scheduled ON social_posts(scheduled_at);

-- Consultation Bookings (Lead magnet / free consultation)
CREATE TABLE IF NOT EXISTS consultation_bookings (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service_interest TEXT,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending'
    CHECK (status IN ('pending','confirmed','completed','cancelled','no_show')),
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  zoom_link TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_consultation_status ON consultation_bookings(status);
CREATE INDEX IF NOT EXISTS idx_consultation_date ON consultation_bookings(preferred_date);

-- Training Materials (Campus / Pillar training uploads)
CREATE TABLE IF NOT EXISTS training_materials (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  file_type TEXT DEFAULT 'pdf'
    CHECK (file_type IN ('pdf','video','doc','slides','link','other')),
  pillar TEXT
    CHECK (pillar IN ('campus','digital','calling','government','market','all')),
  is_published BOOLEAN DEFAULT true,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_training_pillar ON training_materials(pillar);

-- Content Submissions (Digital Saarthi — creator submissions)
CREATE TABLE IF NOT EXISTS content_submissions (
  id BIGSERIAL PRIMARY KEY,
  creator_id BIGINT REFERENCES pillar_members(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  platform TEXT CHECK (platform IN ('instagram','facebook','linkedin','youtube','twitter','blog','other')),
  content_url TEXT,
  media_url TEXT,
  description TEXT,
  status TEXT DEFAULT 'draft'
    CHECK (status IN ('draft','submitted','under_review','approved','rejected','published')),
  reviewer_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
  reviewer_notes TEXT,
  published_at TIMESTAMPTZ,
  likes INT DEFAULT 0,
  views INT DEFAULT 0,
  leads_generated INT DEFAULT 0,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_content_submissions_creator ON content_submissions(creator_id);
CREATE INDEX IF NOT EXISTS idx_content_submissions_status ON content_submissions(status);

-- Ad Creative Library (Digital Saarthi)
CREATE TABLE IF NOT EXISTS ad_creatives (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT DEFAULT 'image'
    CHECK (type IN ('image','video','carousel','story','banner','other')),
  platform TEXT CHECK (platform IN ('google','meta','linkedin','instagram','other')),
  file_url TEXT,
  status TEXT DEFAULT 'active'
    CHECK (status IN ('active','archived','rejected')),
  campaign_id BIGINT REFERENCES campaigns(id) ON DELETE SET NULL,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Field Agent Visits (Market Saarthi — geo reports)
CREATE TABLE IF NOT EXISTS field_visits (
  id BIGSERIAL PRIMARY KEY,
  agent_id BIGINT REFERENCES pillar_members(id) ON DELETE CASCADE,
  location TEXT NOT NULL,
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  visit_type TEXT DEFAULT 'client_visit'
    CHECK (visit_type IN ('client_visit','event','stall','campus_visit','cold_call','other')),
  notes TEXT,
  leads_captured INT DEFAULT 0,
  outcome TEXT,
  visited_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_field_visits_agent ON field_visits(agent_id);
CREATE INDEX IF NOT EXISTS idx_field_visits_date ON field_visits(visited_at);

-- Govt Client Contacts (Government Saarthi directory)
CREATE TABLE IF NOT EXISTS govt_contacts (
  id BIGSERIAL PRIMARY KEY,
  organisation TEXT NOT NULL,
  contact_name TEXT,
  designation TEXT,
  email TEXT,
  phone TEXT,
  department TEXT,
  category TEXT DEFAULT 'central'
    CHECK (category IN ('central','state','psu','municipality','other')),
  notes TEXT,
  tender_id BIGINT REFERENCES tenders(id) ON DELETE SET NULL,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Monthly Targets (Pillar performance tracking)
CREATE TABLE IF NOT EXISTS monthly_targets (
  id BIGSERIAL PRIMARY KEY,
  pillar_member_id BIGINT REFERENCES pillar_members(id) ON DELETE CASCADE,
  month TEXT NOT NULL,       -- format: 'YYYY-MM'
  target_leads INT DEFAULT 0,
  target_revenue DECIMAL(12,2) DEFAULT 0,
  actual_leads INT DEFAULT 0,
  actual_revenue DECIMAL(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(pillar_member_id, month)
);
CREATE INDEX IF NOT EXISTS idx_monthly_targets_member ON monthly_targets(pillar_member_id);
CREATE INDEX IF NOT EXISTS idx_monthly_targets_month ON monthly_targets(month);

-- Content Calendar (Marketing — blog, social, email schedule)
CREATE TABLE IF NOT EXISTS content_calendar (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content_type TEXT DEFAULT 'blog'
    CHECK (content_type IN ('blog','social','email','video','podcast','event','other')),
  platform TEXT,
  scheduled_date DATE NOT NULL,
  status TEXT DEFAULT 'planned'
    CHECK (status IN ('planned','in_progress','ready','published','cancelled')),
  assigned_to BIGINT REFERENCES users(id) ON DELETE SET NULL,
  description TEXT,
  campaign_id BIGINT REFERENCES campaigns(id) ON DELETE SET NULL,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_content_calendar_date ON content_calendar(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_content_calendar_status ON content_calendar(status);

-- Paid Ads Tracker (Digital Marketing — manual input)
CREATE TABLE IF NOT EXISTS paid_ads (
  id BIGSERIAL PRIMARY KEY,
  platform TEXT NOT NULL
    CHECK (platform IN ('google','meta','linkedin','youtube','twitter','other')),
  campaign_name TEXT,
  month TEXT NOT NULL,     -- format: 'YYYY-MM'
  budget DECIMAL(12,2) DEFAULT 0,
  spent DECIMAL(12,2) DEFAULT 0,
  impressions INT DEFAULT 0,
  clicks INT DEFAULT 0,
  leads INT DEFAULT 0,
  conversions INT DEFAULT 0,
  revenue DECIMAL(12,2) DEFAULT 0,
  campaign_id BIGINT REFERENCES campaigns(id) ON DELETE SET NULL,
  created_by BIGINT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(platform, month, campaign_name)
);
CREATE INDEX IF NOT EXISTS idx_paid_ads_platform ON paid_ads(platform);
CREATE INDEX IF NOT EXISTS idx_paid_ads_month ON paid_ads(month);


-- ─── SECTION 3: ROW LEVEL SECURITY ───────────────────────────────

ALTER TABLE referral_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE sop_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultation_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ad_creatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE field_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE govt_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_calendar ENABLE ROW LEVEL SECURITY;
ALTER TABLE paid_ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenders ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_logs ENABLE ROW LEVEL SECURITY;

-- Drop and recreate to avoid duplicate policy errors
DO $$ 
DECLARE policies TEXT[] := ARRAY[
  'referral_codes', 'sop_documents', 'social_posts', 'consultation_bookings',
  'training_materials', 'content_submissions', 'ad_creatives', 'field_visits',
  'govt_contacts', 'monthly_targets', 'content_calendar', 'paid_ads',
  'tenders', 'call_logs'
];
p TEXT;
BEGIN
  FOREACH p IN ARRAY policies LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Full access" ON %I', p);
    EXECUTE format('CREATE POLICY "Full access" ON %I FOR ALL USING (true)', p);
  END LOOP;
END $$;

-- Public: consultation booking (no login required)
DROP POLICY IF EXISTS "Public consultation submit" ON consultation_bookings;
CREATE POLICY "Public consultation submit" ON consultation_bookings
  FOR INSERT WITH CHECK (true);

-- Public: training materials read
DROP POLICY IF EXISTS "Public training read" ON training_materials;
CREATE POLICY "Public training read" ON training_materials
  FOR SELECT USING (is_published = true);

-- Public: SOP read (published)
DROP POLICY IF EXISTS "Public sop read" ON sop_documents;
CREATE POLICY "Public sop read" ON sop_documents
  FOR SELECT USING (is_published = true);


-- ─── SECTION 4: SEED DATA ────────────────────────────────────────

-- Default SOP documents
INSERT INTO sop_documents (title, content, category, version, is_published) VALUES
  ('Client Onboarding Process', 'Step 1: Initial call\nStep 2: Requirements gathering\nStep 3: Proposal\nStep 4: Agreement\nStep 5: Project kick-off', 'operations', '1.0', true),
  ('Vendor Assignment Guidelines', 'When assigning vendors:\n1. Check expertise match\n2. Check current workload < 3 active projects\n3. Get vendor confirmation\n4. Set SLA deadline', 'operations', '1.0', true),
  ('Lead Qualification Criteria', 'Score leads: Budget (30pts) + Timeline (20pts) + Decision maker (30pts) + Fit (20pts)\nHigh priority: 70+\nMedium: 40-69\nLow: <40', 'general', '1.0', true)
ON CONFLICT DO NOTHING;

-- Seed referral codes example
INSERT INTO referral_codes (code, discount_percent, is_active) VALUES
  ('KARYA10', 10, true),
  ('CAMPUS20', 20, true),
  ('WELCOME15', 15, true)
ON CONFLICT (code) DO NOTHING;

-- Default content calendar entries for current month
INSERT INTO content_calendar (title, content_type, platform, scheduled_date, status) VALUES
  ('KaryaSaarthi Services Overview Blog', 'blog', 'website', CURRENT_DATE + 2, 'planned'),
  ('LinkedIn Company Update', 'social', 'linkedin', CURRENT_DATE + 3, 'planned'),
  ('Monthly Newsletter', 'email', 'email', CURRENT_DATE + 7, 'planned')
ON CONFLICT DO NOTHING;


-- ── FILE: chat_migration.sql ──
-- Group Chats Table
CREATE TABLE IF NOT EXISTS group_chats (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  avatar TEXT,
  type TEXT DEFAULT 'general',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Group Chat Members Table 
CREATE TABLE IF NOT EXISTS group_chat_members (
  group_id INTEGER REFERENCES group_chats(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member', -- 'admin' or 'member'
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

-- Group Messages Table
CREATE TABLE IF NOT EXISTS group_messages (
  id SERIAL PRIMARY KEY,
  group_id INTEGER REFERENCES group_chats(id) ON DELETE CASCADE,
  sender_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Group Message Read Receipts
CREATE TABLE IF NOT EXISTS group_message_reads (
  message_id INTEGER REFERENCES group_messages(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (message_id, user_id)
);

-- Direct Messages Table (just in case it's missing too)
CREATE TABLE IF NOT EXISTS direct_messages (
  id SERIAL PRIMARY KEY,
  sender_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  file_url TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ── FILE: meetings_migration.sql ──
-- Meetings table for video call scheduling
CREATE TABLE IF NOT EXISTS meetings (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  jitsi_room TEXT NOT NULL UNIQUE,
  scheduled_at TIMESTAMPTZ,
  duration_min INTEGER DEFAULT 60,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_recurring BOOLEAN DEFAULT FALSE
);

-- Participants table (optional — for invitations tracking)
CREATE TABLE IF NOT EXISTS meeting_participants (
  id SERIAL PRIMARY KEY,
  meeting_id INTEGER REFERENCES meetings(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'invited',  -- invited, accepted, declined
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(meeting_id, user_id)
);

-- Index for fast lookup by creator
CREATE INDEX IF NOT EXISTS idx_meetings_created_by ON meetings(created_by);
CREATE INDEX IF NOT EXISTS idx_meetings_scheduled_at ON meetings(scheduled_at);


-- ── FILE: vendor_applications_migration.sql ──
-- Table for multi-step vendor applications
CREATE TABLE IF NOT EXISTS vendor_applications (
    id BIGSERIAL PRIMARY KEY,
    vendor_id VARCHAR(50),
    user_id BIGINT REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
    current_step INT DEFAULT 1,
    fullname VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    education VARCHAR(255),
    experience_years INT DEFAULT 0,
    skills TEXT[] DEFAULT '{}',
    previous_companies TEXT,
    certifications TEXT,
    resume_link TEXT,
    work_samples JSONB DEFAULT '[]'::jsonb,
    q1_projects_experience TEXT,
    q2_pricing TEXT,
    q3_guidelines_corrections TEXT,
    q4_teaching_ability TEXT,
    q5_sample_sharing TEXT,
    interview_date TIMESTAMPTZ,
    total_score INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_vendor_applications_email ON vendor_applications(email);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_user ON vendor_applications(user_id);

ALTER TABLE vendor_applications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Service role full access" ON vendor_applications;
CREATE POLICY "Service role full access" ON vendor_applications FOR ALL USING (true) WITH CHECK (true);


-- ── FILE: homepage_settings_migration.sql ──
-- ============================================================
-- Homepage Settings Migration
-- Run in Supabase SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS homepage_settings (
  id              int PRIMARY KEY DEFAULT 1,

  -- Ticker / News Banner
  ticker_enabled  boolean  DEFAULT true,
  ticker_text     text     DEFAULT '🎉 Now Offering Research Paper Writing + Thesis Help — Get Expert Guidance Today! • Assignment Help & Handmade Projects Available • Website & App Development Starting ₹5,000',
  ticker_color    text     DEFAULT '#FF6B35',
  ticker_bg       text     DEFAULT '#0d0d0d',

  -- Hero Section Stats (4 cards) — stored as JSONB array
  hero_stats      jsonb    DEFAULT '[
    {"value": "500+", "label": "Projects Completed"},
    {"value": "2000+", "label": "Happy Clients"},
    {"value": "98%", "label": "Satisfaction Rate"},
    {"value": "5★", "label": "Average Rating"}
  ]'::jsonb,

  -- Numbers That Speak Section (4 animated counter cards)
  stats_section   jsonb    DEFAULT '[
    {"icon": "🏆", "value": 500,  "suffix": "+", "label": "Projects Completed"},
    {"icon": "⭐", "value": 98,   "suffix": "%", "label": "Client Satisfaction"},
    {"icon": "👥", "value": 2000, "suffix": "+", "label": "Happy Clients"},
    {"icon": "🎓", "value": 50,   "suffix": "+", "label": "Service Categories"}
  ]'::jsonb,

  -- Homepage Service Tiles (8 combined tiles)
  service_tiles   jsonb    DEFAULT '[
    {"title": "Website & App Development", "color": "#0099ff",  "icon": "💻", "audience": ["all", "students", "professionals", "businesses"]},
    {"title": "Research Paper & Thesis Writing", "color": "#22c55e", "icon": "📄", "audience": ["all", "students", "professionals"]},
    {"title": "Assignment Help & Handmade Projects", "color": "#f59e0b", "icon": "✍️", "audience": ["all", "students"]},
    {"title": "SEO & Digital Marketing", "color": "#ff7a3d", "icon": "📣", "audience": ["all", "businesses", "professionals"]},
    {"title": "3D Design & Video Editing", "color": "#d44df0", "icon": "🎨", "audience": ["all", "businesses", "professionals"]},
    {"title": "API Integration & Automation", "color": "#6a4cf5", "icon": "⚙️", "audience": ["all", "businesses", "professionals"]},
    {"title": "Government & Business Solutions", "color": "#FF6B35", "icon": "🏛️", "audience": ["all", "businesses", "government"]},
    {"title": "Study Abroad & Visa Consulting", "color": "#06b6d4", "icon": "🌍", "audience": ["all", "students", "professionals"]}
  ]'::jsonb,

  updated_at      timestamptz DEFAULT now(),
  updated_by      int         REFERENCES users(id) ON DELETE SET NULL
);

-- Only one row ever exists — prevent multiple rows
CREATE UNIQUE INDEX IF NOT EXISTS homepage_settings_singleton ON homepage_settings(id);

-- Insert default row if not exists
INSERT INTO homepage_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- RLS: read is public; write is super_admin only
ALTER TABLE homepage_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_homepage_settings" ON homepage_settings;
CREATE POLICY "public_read_homepage_settings"
  ON homepage_settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "super_admin_write_homepage_settings" ON homepage_settings;
CREATE POLICY "super_admin_write_homepage_settings"
  ON homepage_settings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = (current_setting('app.current_user_id', true))::int
        AND users.role = 'super_admin'
    )
  );



-- ── SEED SUPER ADMIN ──
INSERT INTO users (fullname, email, phone, password, role, is_approved, status, email_verified)
VALUES ('Super Admin', 'founder@karyasaarthi.com', '8595025753', '$2b$12$b3AsVT015QjGwss4TPYg3efS/.wUt54WJtUHjNxu6X8ozaPPopcw.', 'super_admin', true, 'active', true)
ON CONFLICT (email) DO UPDATE SET role = 'super_admin', is_approved = true, status = 'active';
