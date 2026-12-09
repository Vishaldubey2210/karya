export const dynamic = 'force-dynamic'
export const revalidate = 0

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { ApiError, withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// GET /api/services
export const GET = withApiErrorHandler('api/services:GET', async (request: Request) => {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('q')
  const sort = searchParams.get('sort') || 'featured'
  const limit = parseInt(searchParams.get('limit') || '12')
  const page = parseInt(searchParams.get('page') || '1')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')
  const audience = searchParams.get('audience') // 'student' | 'business' | null
  const offset = (page - 1) * limit

  try {
    const supabase = await createClient()
    if (!supabase || typeof supabase.from !== 'function') {
      return NextResponse.json({ services: [], total: 0, page, limit })
    }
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

  // Audience filter via tags - services tagged 'student' appear in Student view,
  // 'business' in Business view. Untagged services appear in ALL views.
  if (audience === 'student') {
    query = query.contains('tags', ['student'])
  } else if (audience === 'business') {
    query = query.contains('tags', ['business'])
  }

  // Sorting
  switch (sort) {
    case 'price_asc': query = query.order('price_min', { ascending: true }); break
    case 'price_desc': query = query.order('price_max', { ascending: false }); break
    case 'rating': query = query.order('rating', { ascending: false }); break
    case 'delivery': query = query.order('delivery_days', { ascending: true }); break
    case 'popular': query = query.order('total_orders', { ascending: false }); break
    default: query = query.order('is_featured', { ascending: false }).order('total_orders', { ascending: false })
  }

  const { data, error, count } = await query
  if (error) {
    logger.error('api/services:GET', 'Supabase services query failed', error)
    throw new ApiError(error.message, 500, 'SERVICES_QUERY_FAILED')
  }

  // Sanitize featured_image
  const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg|avif|bmp)(\?.*)?$/i
  const SUPABASE_STORAGE = /supabase\.(co|in).*\/storage\//i
  const GOOGLE_DRIVE = /lh3\.googleusercontent\.com/i
  const sanitized = (data || []).map(svc => {
    const cleanImg = (() => {
      const img = svc.featured_image
      if (!img) return null
      if (SUPABASE_STORAGE.test(img)) return img
      if (GOOGLE_DRIVE.test(img)) return img
      if (!img.startsWith('http')) return img
      if (IMAGE_EXT.test(img)) return img
      return null
    })()

    return {
      ...svc,
      featured_image: cleanImg,
      imageUrl: cleanImg,
      thumbnail: cleanImg,
    }
  })

  return NextResponse.json({ services: sanitized, total: count || 0, page, limit })
  } catch (err) {
    logger.warn('api/services:GET', 'Falling back to empty DB services list', undefined, err)
    return NextResponse.json({ services: [], total: 0, page, limit })
  }
})

// POST /api/services (admin)
export const POST = withApiErrorHandler('api/services:POST', async (request: Request) => {
  const user = await getCurrentUser()
  if (!user || !['super_admin', 'admin'].includes(user.role)) {
    throw new ApiError('Unauthorized', 403, 'FORBIDDEN')
  }

  const body = await request.json()
  const { title, category, description, short_description, price_min, price_max, delivery_days, tags, expert_id } = body

  if (!title || !category) {
    throw new ApiError('title and category required', 400, 'VALIDATION_ERROR')
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('services')
    .insert({ title, slug, category, description, short_description, price_min, price_max, delivery_days: delivery_days || 3, tags: tags || [], expert_id: expert_id || null, is_active: true })
    .select()
    .single()

  if (error) throw new ApiError(error.message, 500, 'SERVICE_CREATE_FAILED')
  logger.info('api/services:POST', 'Created service', { serviceId: data?.id, slug })
  return NextResponse.json({ service: data }, { status: 201 })
})

