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
