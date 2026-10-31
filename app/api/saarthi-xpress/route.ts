import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const DEFAULT_EXPRESS_SERVICES = [
  {
    id: 101,
    title: 'Emergency Code Debugging & Hotfix',
    slug: 'emergency-code-debugging-hotfix',
    category: 'Technical',
    short_description: 'Fast root-cause triage and production hotfix for broken builds, database locks, or runtime errors.',
    delivery_hours: 4,
    price_min: 1499,
    price_max: 2999,
    featured_image: null,
    rating: 4.9,
    total_orders: 142,
    is_featured: true,
    tags: ['React', 'Next.js', 'Python', 'Bug Fix'],
  },
  {
    id: 102,
    title: 'Executive Pitch Deck & PPT Polishing',
    slug: 'executive-pitch-deck-ppt-polishing',
    category: 'Design',
    short_description: 'Professional visual redesign of slides, typography alignment, and executive presentation formatting.',
    delivery_hours: 6,
    price_min: 999,
    price_max: 1999,
    featured_image: null,
    rating: 4.8,
    total_orders: 98,
    is_featured: true,
    tags: ['Pitch Deck', 'Keynote', 'Presentation'],
  },
  {
    id: 103,
    title: 'Urgent Thesis Formatting & Plagiarism Check',
    slug: 'urgent-thesis-formatting-plagiarism-check',
    category: 'Academic',
    short_description: 'Strict IEEE/APA/Harvard citation compliance, LaTeX/Word formatting, and verified Turnitin similarity report.',
    delivery_hours: 12,
    price_min: 1999,
    price_max: 3999,
    featured_image: null,
    rating: 5.0,
    total_orders: 210,
    is_featured: true,
    tags: ['Thesis', 'LaTeX', 'APA', 'Plagiarism'],
  },
  {
    id: 104,
    title: 'REST / Webhook API Integration Sprint',
    slug: 'rest-webhook-api-integration-sprint',
    category: 'Technical',
    short_description: 'Connect third-party gateways (Razorpay, Stripe, Supabase, SendGrid) with end-to-end sandbox verification.',
    delivery_hours: 8,
    price_min: 1899,
    price_max: 3499,
    featured_image: null,
    rating: 4.9,
    total_orders: 87,
    is_featured: false,
    tags: ['API', 'Webhooks', 'Payment', 'Backend'],
  },
  {
    id: 105,
    title: 'Executive Resume & ATS Optimization',
    slug: 'executive-resume-ats-optimization',
    category: 'Career',
    short_description: 'Transform your technical or management resume for 90%+ ATS match score with recruiter-tested framing.',
    delivery_hours: 12,
    price_min: 799,
    price_max: 1499,
    featured_image: null,
    rating: 4.9,
    total_orders: 165,
    is_featured: false,
    tags: ['Resume', 'ATS', 'LinkedIn', 'Career'],
  },
  {
    id: 106,
    title: 'High-Impact Social Ad & Banner Creative Pack',
    slug: 'high-impact-social-ad-banner-pack',
    category: 'Design',
    short_description: 'Fast turnaround on high-conversion social assets, ad banners, and promotional graphics.',
    delivery_hours: 6,
    price_min: 899,
    price_max: 1799,
    featured_image: null,
    rating: 4.8,
    total_orders: 112,
    is_featured: false,
    tags: ['Graphics', 'Banners', 'Marketing'],
  },
]

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const deliveryHours = searchParams.get('delivery_hours')
    const category = searchParams.get('category')
    const search = searchParams.get('q')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')

    const supabase = await createClient()

    let query = supabase
      .from('saarthi_xpress_services')
      .select('*', { count: 'exact' })
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (deliveryHours && deliveryHours !== 'all') {
      query = query.eq('delivery_hours', parseInt(deliveryHours))
    }
    if (category && category !== 'all') {
      query = query.ilike('category', category)
    }
    if (search) {
      query = query.or(`title.ilike.%${search}%,short_description.ilike.%${search}%`)
    }

    const from = (page - 1) * limit
    query = query.range(from, from + limit - 1)

    const { data, error, count } = await query

    if (error || !data || data.length === 0) {
      let filtered = DEFAULT_EXPRESS_SERVICES
      if (category && category !== 'all') {
        filtered = filtered.filter(s => s.category.toLowerCase().includes(category.toLowerCase()))
      }
      if (search) {
        const q = search.toLowerCase()
        filtered = filtered.filter(s => s.title.toLowerCase().includes(q) || s.short_description.toLowerCase().includes(q))
      }
      return NextResponse.json({ services: filtered, total: filtered.length })
    }

    return NextResponse.json({ services: data, total: count || data.length })
  } catch (err) {
    console.error('Saarthi Xpress API error:', err)
    return NextResponse.json({ services: DEFAULT_EXPRESS_SERVICES, total: DEFAULT_EXPRESS_SERVICES.length }, { status: 200 })
  }
}
