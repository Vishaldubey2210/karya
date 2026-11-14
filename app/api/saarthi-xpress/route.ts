import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { DEFAULT_EXPRESS_SERVICES, matchesCategory } from '@/lib/saarthiXpressData'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const deliveryHours = searchParams.get('delivery_hours')
    const category = searchParams.get('category')
    const search = searchParams.get('q')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')

    let supabaseData: any[] | null = null
    let supabaseCount: number | null = null

    try {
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
      if (!error && data && data.length > 0) {
        supabaseData = data
        supabaseCount = count
      }
    } catch {
      // Supabase unavailable; proceed to static fallback
    }

    if (supabaseData && supabaseData.length > 0) {
      return NextResponse.json(
        { services: supabaseData, total: supabaseCount || supabaseData.length, page, limit },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
          },
        }
      )
    }

    // High performance fallback with comprehensive in-memory dataset
    let filtered = DEFAULT_EXPRESS_SERVICES

    if (deliveryHours && deliveryHours !== 'all') {
      const hrs = parseInt(deliveryHours)
      filtered = filtered.filter((s) => s.delivery_hours === hrs)
    }

    if (category && category !== 'all') {
      filtered = filtered.filter((s) => matchesCategory(s, category))
    }

    if (search) {
      const q = search.toLowerCase()
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.short_description.toLowerCase().includes(q) ||
          (s.tags && s.tags.some((t) => t.toLowerCase().includes(q)))
      )
    }

    const total = filtered.length
    // If limit is specified and less than total, paginate
    const from = (page - 1) * limit
    const paginated = limit >= total ? filtered : filtered.slice(from, from + limit)

    return NextResponse.json(
      { services: paginated, total, page, limit },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    )
  } catch (err) {
    console.error('Saarthi Xpress API error:', err)
    return NextResponse.json(
      { services: DEFAULT_EXPRESS_SERVICES.slice(0, 12), total: DEFAULT_EXPRESS_SERVICES.length, page: 1, limit: 12 },
      { status: 200 }
    )
  }
}
