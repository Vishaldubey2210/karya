import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { ALL_MARKETPLACE_SERVICES } from '@/lib/servicesData'
import { ALL_SAARTHI_CRAFT_ITEMS } from '@/lib/saarthiCraftData'
import { withApiErrorHandler, ApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'

function findStaticService(idOrSlug: string) {
  const m = ALL_MARKETPLACE_SERVICES.find(
    (s) => s.slug === idOrSlug || s.id === idOrSlug
  )
  if (m) {
    return {
      id: m.id,
      title: m.title,
      slug: m.slug,
      category: m.category,
      categoryLabel: m.categoryLabel,
      short_description: m.shortDescription,
      description: `<p>${m.shortDescription}</p>`,
      price_min: m.priceINR_Min ?? null,
      price_max: m.priceINR_Max ?? null,
      priceRange: m.priceRange ?? m.priceStarting ?? null,
      priceUSD: m.priceUSD,
      delivery_days: m.deliveryDaysNum || 5,
      deliveryDaysLabel: m.deliveryDays,
      featured_image: m.featuredImage ?? m.imageUrl ?? null,
      rating: m.rating,
      total_orders: m.totalOrders,
      tags: [m.categoryLabel, ...(m.audiences || []).filter((a) => a !== 'all')],
      deliverables: m.deliverables || [],
      audiences: m.audiences || ['all'],
      coverTag: m.coverTag,
      expert: null,
    }
  }

  const craft = ALL_SAARTHI_CRAFT_ITEMS.find(
    (c) => `craft-${c.id}` === idOrSlug || String(c.id) === idOrSlug
  )
  if (craft) {
    const parsedDays = parseInt(craft.deliveryDays, 10)
    return {
      id: craft.id,
      title: craft.title,
      slug: `craft-${craft.id}`,
      category: craft.category,
      categoryLabel: craft.categoryLabel,
      short_description: craft.description,
      description: `<p>${craft.description}</p>`,
      price_min: craft.minPrice ?? null,
      price_max: craft.maxPrice ?? null,
      priceRange: `₹${craft.minPrice.toLocaleString('en-IN')} - ₹${craft.maxPrice.toLocaleString('en-IN')}`,
      priceUSD: Math.round((craft.minPrice || 500) / 83),
      delivery_days: Number.isNaN(parsedDays) ? 5 : parsedDays,
      deliveryDaysLabel: craft.deliveryDays,
      featured_image: craft.image ?? null,
      rating: 4.9,
      total_orders: 120,
      tags: [craft.categoryLabel, 'Saarthi Craft'],
      deliverables: [
        'Handcrafted, syllabus-aligned educational or display model',
        'Protective transit packaging and custom institutional labeling',
        'Assembly instructions and viva walkthrough notes',
      ],
      audiences: ['students', 'professionals', 'all'],
      coverTag: craft.categoryLabel.toUpperCase(),
      expert: null,
    }
  }

  return null
}

// GET /api/services/[id]
export const GET = withApiErrorHandler(
  'api/services/[id]:GET',
  async (_: Request, { params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params

    try {
      const supabase = await createClient()
      const { data: service, error } = await supabase
        .from('services')
        .select(`
          *,
          expert:expert_id(id, fullname, avatar_url, email)
        `)
        .or(`id.eq.${id},slug.eq.${id}`)
        .eq('is_active', true)
        .single()

      if (!error && service) {
        return NextResponse.json({ service })
      }
    } catch (dbErr) {
      logger.warn('api/services/[id]:GET', 'Supabase query failed; falling back to static catalog', { id }, dbErr)
    }

    const fallback = findStaticService(id)
    if (!fallback) {
      throw new ApiError('Service not found', 404, 'SERVICE_NOT_FOUND')
    }

    return NextResponse.json({ service: fallback })
  }
)

// PATCH /api/services/[id] (admin)
export const PATCH = withApiErrorHandler(
  'api/services/[id]:PATCH',
  async (request: Request, { params }: { params: Promise<{ id: string }> }) => {
    const user = await getCurrentUser()
    if (!user || !['super_admin', 'admin'].includes(user.role)) {
      throw new ApiError('Unauthorized', 403, 'FORBIDDEN')
    }
    const { id } = await params
    const body = await request.json()
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('services')
      .update({ ...body, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) {
      throw new ApiError(error.message, 500, 'DB_UPDATE_ERROR')
    }
    logger.info('api/services/[id]:PATCH', 'Service updated', { id, adminId: user.id })
    return NextResponse.json({ service: data })
  }
)
