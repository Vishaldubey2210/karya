export const dynamic = 'force-dynamic'
export const revalidate = 0

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/middleware'

const DEFAULT_SERVICES = [
  {
    id: 1,
    title: "Master's & PhD Thesis Writing",
    slug: 'thesis-writing',
    category: 'academic',
    short_description: 'Complete research methodology, literature review, data analysis with Turnitin report (<5% plagiarism) and viva defense prep.',
    price_min: 15000,
    price_max: 25000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.9,
    total_orders: 540,
    is_featured: true,
    tags: ['student', 'academic', 'research', 'thesis'],
    expert: { id: 101, fullname: 'Dr. Mukhopadhyay (PhD, IITD)', avatar_url: null }
  },
  {
    id: 2,
    title: 'Research Paper Publication (IEEE / Scopus)',
    slug: 'research-paper-publication',
    category: 'academic',
    short_description: 'End-to-end manuscript drafting, IEEE/Scopus formatting, peer review response, and publication assistance.',
    price_min: 8000,
    price_max: 18000,
    delivery_days: 7,
    featured_image: null,
    rating: 4.95,
    total_orders: 380,
    is_featured: true,
    tags: ['student', 'professional', 'academic', 'scopus'],
    expert: { id: 102, fullname: 'Prof. Ananya Sen', avatar_url: null }
  },
  {
    id: 3,
    title: 'Full-Stack Web & SaaS Development',
    slug: 'web-development',
    category: 'technical',
    short_description: 'Production-ready Next.js, React, Node.js, and Supabase web applications with custom database architecture and payment gateways.',
    price_min: 12000,
    price_max: 35000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.92,
    total_orders: 420,
    is_featured: true,
    tags: ['student', 'business', 'technical', 'nextjs'],
    expert: { id: 103, fullname: 'Karya Tech Engineering', avatar_url: null }
  },
  {
    id: 4,
    title: 'Mobile App Development (iOS & Android)',
    slug: 'mobile-app-development',
    category: 'technical',
    short_description: 'Cross-platform Flutter & React Native apps with real-time push notifications, offline syncing, and App Store publishing.',
    price_min: 18000,
    price_max: 45000,
    delivery_days: 10,
    featured_image: null,
    rating: 4.88,
    total_orders: 210,
    is_featured: true,
    tags: ['business', 'technical', 'mobile'],
    expert: { id: 104, fullname: 'App Studio Lead', avatar_url: null }
  },
  {
    id: 5,
    title: 'SEO & Performance Digital Marketing',
    slug: 'digital-marketing-seo',
    category: 'marketing',
    short_description: 'Rank #1 on Google with high-intent keywords, technical SEO audits, Meta & Google Ads optimization, and organic lead funnels.',
    price_min: 7500,
    price_max: 20000,
    delivery_days: 4,
    featured_image: null,
    rating: 4.9,
    total_orders: 310,
    is_featured: true,
    tags: ['business', 'marketing', 'seo'],
    expert: { id: 105, fullname: 'Growth & SEO Squad', avatar_url: null }
  },
  {
    id: 6,
    title: '3D Blender Design & High-End Motion VFX',
    slug: '3d-design-video-editing',
    category: 'design',
    short_description: 'Photorealistic 3D product renders, Blender animation, 4K promotional video reels, and broadcast motion graphics.',
    price_min: 6000,
    price_max: 18000,
    delivery_days: 3,
    featured_image: null,
    rating: 4.93,
    total_orders: 280,
    is_featured: true,
    tags: ['business', 'professional', 'design', '3d'],
    expert: { id: 106, fullname: 'Creative Media Studio', avatar_url: null }
  },
  {
    id: 7,
    title: 'AI Integration & Custom LLM Automation',
    slug: 'ai-integration-automation',
    category: 'technical',
    short_description: 'Connect OpenAI, Gemini, and Claude models to your business workflows, build automated customer support bots, and Python pipelines.',
    price_min: 15000,
    price_max: 40000,
    delivery_days: 6,
    featured_image: null,
    rating: 4.96,
    total_orders: 190,
    is_featured: true,
    tags: ['business', 'professional', 'technical', 'ai'],
    expert: { id: 107, fullname: 'AI Innovations Lab', avatar_url: null }
  },
  {
    id: 8,
    title: 'Assignment Help & Handmade Projects',
    slug: 'assignment-help-handmade',
    category: 'academic',
    short_description: 'Detailed step-by-step academic assignments, engineering lab files, thesis PPT presentations, and custom handmade working models.',
    price_min: 1500,
    price_max: 6000,
    delivery_days: 2,
    featured_image: null,
    rating: 4.89,
    total_orders: 620,
    is_featured: true,
    tags: ['student', 'academic'],
    expert: { id: 108, fullname: 'Academic Mentors Group', avatar_url: null }
  },
  {
    id: 9,
    title: 'Study Abroad SOP, LOR & Visa Guidance',
    slug: 'study-abroad-consulting',
    category: 'academic',
    short_description: 'Ivy League, Russell Group & top global university applications: Statement of Purpose (SOP), Letters of Recommendation & mock visa interviews.',
    price_min: 5000,
    price_max: 15000,
    delivery_days: 3,
    featured_image: null,
    rating: 4.94,
    total_orders: 290,
    is_featured: true,
    tags: ['student', 'professional', 'academic', 'global'],
    expert: { id: 109, fullname: 'Global Admissions Council', avatar_url: null }
  },
  {
    id: 10,
    title: 'Government MSME, Startup Pitch & GeM Filing',
    slug: 'government-business-solutions',
    category: 'government',
    short_description: 'Government portal compliance, GeM tender filings, DPIIT startup recognition, and investor-ready financial pitch decks.',
    price_min: 10000,
    price_max: 30000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.91,
    total_orders: 175,
    is_featured: true,
    tags: ['business', 'government', 'compliance'],
    expert: { id: 110, fullname: 'Govt & Enterprise Legal Team', avatar_url: null }
  },
  {
    id: 11,
    title: 'Brand Identity, UI/UX & Logo Design System',
    slug: 'brand-identity-uiux',
    category: 'design',
    short_description: 'Figma interactive prototypes, design systems, modern vector logo packages, brand guidelines, and mobile UX audits.',
    price_min: 5000,
    price_max: 16000,
    delivery_days: 4,
    featured_image: null,
    rating: 4.87,
    total_orders: 340,
    is_featured: true,
    tags: ['business', 'student', 'design'],
    expert: { id: 111, fullname: 'Design Architects Lead', avatar_url: null }
  },
  {
    id: 12,
    title: 'Legal Contracts, NDAs & Commercial Agreements',
    slug: 'legal-contracts-nda',
    category: 'legal',
    short_description: 'Vetted by qualified legal advocates: vendor contracts, client service agreements, employment policies, and mutual NDAs.',
    price_min: 4000,
    price_max: 12000,
    delivery_days: 2,
    featured_image: null,
    rating: 4.95,
    total_orders: 230,
    is_featured: true,
    tags: ['business', 'professional', 'legal'],
    expert: { id: 112, fullname: 'Adv. Saloni Kumari & Associates', avatar_url: null }
  }
]

function getFallbackServices(category: string | null, search: string | null, audience: string | null) {
  let list = [...DEFAULT_SERVICES]
  if (category && category !== 'all') {
    list = list.filter(s => s.category.toLowerCase() === category.toLowerCase())
  }
  if (search) {
    const q = search.toLowerCase()
    list = list.filter(s => s.title.toLowerCase().includes(q) || s.short_description.toLowerCase().includes(q))
  }
  if (audience && audience !== 'all') {
    list = list.filter(s => s.tags.includes(audience))
  }
  return list
}

// GET /api/services
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('q')
    const sort = searchParams.get('sort') || 'featured'
    const limit = parseInt(searchParams.get('limit') || '12')
    const page = parseInt(searchParams.get('page') || '1')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const audience = searchParams.get('audience')
    const offset = (page - 1) * limit

    let sanitized: any[] = []
    let totalCount = 0

    try {
      const supabase = await createClient()
      let query = supabase
        .from('services')
        .select(`
          id, title, slug, category, short_description, price_min, price_max,
          delivery_days, featured_image, rating, total_orders, is_featured, tags,
          expert:expert_id(id, fullname, avatar_url)
        `, { count: 'exact' })
        .eq('is_active', true)
        .range(offset, offset + limit - 1)

      if (category && category !== 'all') query = query.ilike('category', category)
      if (search) query = query.ilike('title', `%${search}%`)
      if (minPrice) query = query.gte('price_min', parseFloat(minPrice))
      if (maxPrice) query = query.lte('price_max', parseFloat(maxPrice))

      if (audience === 'student') {
        query = query.contains('tags', ['student'])
      } else if (audience === 'business') {
        query = query.contains('tags', ['business'])
      }

      switch (sort) {
        case 'price_asc': query = query.order('price_min', { ascending: true }); break
        case 'price_desc': query = query.order('price_max', { ascending: false }); break
        case 'rating': query = query.order('rating', { ascending: false }); break
        case 'delivery': query = query.order('delivery_days', { ascending: true }); break
        case 'popular': query = query.order('total_orders', { ascending: false }); break
        default: query = query.order('is_featured', { ascending: false }).order('total_orders', { ascending: false })
      }

      const { data, error, count } = await query
      if (!error && data && data.length > 0) {
        const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif|bmp)(\?.*)?$/i
        const SUPABASE_STORAGE = /supabase\.(co|in).*\/storage\//i
        const GOOGLE_DRIVE = /lh3\.googleusercontent\.com/i
        sanitized = data.map(svc => ({
          ...svc,
          featured_image: (() => {
            const img = svc.featured_image
            if (!img) return null
            if (SUPABASE_STORAGE.test(img)) return img
            if (GOOGLE_DRIVE.test(img)) return img
            if (!img.startsWith('http')) return img
            if (IMAGE_EXT.test(img)) return img
            return null
          })()
        }))
        totalCount = count || sanitized.length
      }
    } catch {}

    // Fallback if DB has no services
    if (sanitized.length === 0) {
      const fallbackList = getFallbackServices(category, search, audience)
      totalCount = fallbackList.length
      sanitized = fallbackList.slice(offset, offset + limit)
    }

    return NextResponse.json({ services: sanitized, total: totalCount, page, limit })
  } catch (err) {
    const fallbackList = getFallbackServices(null, null, null)
    return NextResponse.json({ services: fallbackList.slice(0, 12), total: fallbackList.length, page: 1, limit: 12 })
  }
}

// POST /api/services (admin)
export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user || !['super_admin', 'admin'].includes(user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  try {
    const body = await request.json()
    const { title, category, description, short_description, price_min, price_max, delivery_days, tags, expert_id } = body

    if (!title || !category) {
      return NextResponse.json({ error: 'title and category required' }, { status: 400 })
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now()

    const supabase = await createClient()
    const { data, error } = await supabase
      .from('services')
      .insert({ title, slug, category, description, short_description, price_min, price_max, delivery_days: delivery_days || 3, tags: tags || [], expert_id: expert_id || null, is_active: true })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ service: data }, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to create service' }, { status: 500 })
  }
}

