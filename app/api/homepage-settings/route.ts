import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { requireRole, authErrorResponse } from '@/lib/auth/middleware'

// ── Default fallback (used if DB row not yet created) ──────────────────────
export const DEFAULT_HOMEPAGE_SETTINGS = {
  ticker_enabled: true,
  ticker_text:
    '🌐 Global Academic & Tech Companion • 25+ Countries Served (USA, UK, Canada, Australia, UAE, India) • 🎓 IEEE, Scopus & Turnitin Ready Research & Thesis • ⚡ 24/7 Worldwide Delivery & 1-on-1 Mentorship',
  ticker_color: '#FF6B35',
  ticker_bg: '#0a0a0a',
  hero_stats: [
    { value: '500+',  label: 'Projects Completed' },
    { value: '2000+', label: 'Happy Clients' },
    { value: '98%',   label: 'Satisfaction Rate' },
    { value: '5★',    label: 'Average Rating' },
  ],
  stats_section: [
    { icon: '🏆', value: 500,  suffix: '+', label: 'Projects Completed' },
    { icon: '⭐', value: 98,   suffix: '%', label: 'Client Satisfaction' },
    { icon: '👥', value: 2000, suffix: '+', label: 'Happy Clients' },
    { icon: '🎓', value: 50,   suffix: '+', label: 'Service Categories' },
  ],
  service_tiles: [
    {
      title: 'Website & App Development',
      color: '#00d2ff',
      icon: '💻',
      audience: ['all', 'students', 'professionals', 'businesses'],
      badge: 'POPULAR ⚡',
      subtitle: 'Next.js • React • Full Stack • Native iOS/Android Apps',
      cardClass: 'card-cyber-cyan',
    },
    {
      title: 'Research Paper & Thesis Writing',
      color: '#10b981',
      icon: '📄',
      audience: ['all', 'students', 'professionals'],
      badge: 'TOP RATED 🌟',
      subtitle: 'IEEE • Scopus • Turnitin <5% • Fast Publication & Viva Prep',
      cardClass: 'card-cyber-emerald',
    },
    {
      title: 'Assignment Help & Handmade Projects',
      color: '#f59e0b',
      icon: '✍️',
      audience: ['all', 'students'],
      badge: 'EXPRESS ⚡',
      subtitle: 'Handmade Models • Code Submissions • On-Time Guaranteed',
      cardClass: 'card-cyber-amber',
    },
    {
      title: 'SEO & Digital Marketing',
      color: '#ff5577',
      icon: '📣',
      audience: ['all', 'businesses', 'professionals'],
      badge: 'HIGH ROI 📈',
      subtitle: 'Google #1 Ranking • Meta Ads • Organic Lead Generation',
      cardClass: 'card-cyber-fire',
    },
    {
      title: '3D Design & Video Editing',
      color: '#d946ef',
      icon: '🎨',
      audience: ['all', 'businesses', 'professionals'],
      badge: 'TRENDING 🎬',
      subtitle: 'Blender 3D • 4K Motion Graphics • VFX • Viral Content',
      cardClass: 'card-cyber-magenta',
    },
    {
      title: 'AI Integration & Automation',
      color: '#8b5cf6',
      icon: '🤖',
      audience: ['all', 'businesses', 'professionals'],
      badge: 'NEW AI 🚀',
      subtitle: 'Custom LLM Agents • Chatbots • Python Cloud Workflows',
      cardClass: 'card-cyber-violet',
    },
    {
      title: 'Government & Business Solutions',
      color: '#f97316',
      icon: '🏛️',
      audience: ['all', 'businesses', 'government'],
      badge: 'VERIFIED 🏛️',
      subtitle: 'MSME • GeM Tenders • Startup Pitch Decks • Compliance',
      cardClass: 'card-cyber-orange',
    },
    {
      title: 'Study Abroad & Visa Consulting',
      color: '#06b6d4',
      icon: '🌍',
      audience: ['all', 'students', 'professionals'],
      badge: 'GLOBAL 🌍',
      subtitle: 'SOP • LOR • Visa Filings • Top 100 Global Universities',
      cardClass: 'card-cyber-teal',
    },
  ],
}

// ── Public GET ─────────────────────────────────────────────────────────────
export async function GET() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('homepage_settings')
      .select('*')
      .eq('id', 1)
      .single()

    if (error || !data) {
      return NextResponse.json(DEFAULT_HOMEPAGE_SETTINGS)
    }

    return NextResponse.json({
      ...DEFAULT_HOMEPAGE_SETTINGS,
      ...data,
    })
  } catch {
    return NextResponse.json(DEFAULT_HOMEPAGE_SETTINGS)
  }
}

// ── Super-admin PATCH ──────────────────────────────────────────────────────
export async function PATCH(req: NextRequest) {
  try {
    const user = await requireRole('super_admin')
    const body = await req.json()

    // Allowlist of editable fields
    const allowed = [
      'ticker_enabled', 'ticker_text', 'ticker_color', 'ticker_bg',
      'hero_stats', 'stats_section', 'service_tiles',
    ]
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString(), updated_by: user.id }
    for (const key of allowed) {
      if (key in body) updates[key] = body[key]
    }

    const supabase = await createClient()
    const { error } = await supabase
      .from('homepage_settings')
      .upsert({ id: 1, ...updates })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    const { error, status } = authErrorResponse(err)
    return NextResponse.json({ error }, { status })
  }
}
