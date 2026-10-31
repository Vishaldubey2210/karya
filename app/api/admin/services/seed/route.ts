import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { ALL_MARKETPLACE_SERVICES } from '@/lib/servicesData'

// POST /api/admin/services/seed - seed all 1,209 official services into Supabase
export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user || !['super_admin', 'admin', 'board_member'].includes(user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  }

  try {
    const supabase = await createClient()

    const formatted = ALL_MARKETPLACE_SERVICES.map(s => ({
      title: s.title,
      slug: s.slug,
      category: s.categoryLabel || 'AI & Machine Learning',
      short_description: s.shortDescription,
      description: s.shortDescription,
      price_min: s.priceINR_Min || 10000,
      price_max: s.priceINR_Max || 100000,
      delivery_days: s.deliveryDaysNum || 5,
      is_featured: s.isFeatured || false,
      is_active: true,
      tags: ['student', 'business', s.category],
      featured_image: s.featuredImage || null,
      rating: s.rating,
      total_orders: s.totalOrders,
      created_at: new Date().toISOString(),
    }))

    // Upsert or insert into services table
    const { data, error } = await supabase
      .from('services')
      .upsert(formatted, { onConflict: 'slug' })
      .select('id, title, slug')

    if (error) {
      // Fallback insert if onConflict doesn't have unique slug constraint
      const { data: inserted, error: insertErr } = await supabase
        .from('services')
        .insert(formatted)
        .select('id, title, slug')

      if (insertErr) {
        return NextResponse.json({ error: insertErr.message }, { status: 500 })
      }
      return NextResponse.json({ count: inserted?.length || 0, seeded: inserted })
    }

    return NextResponse.json({ count: data?.length || 0, seeded: data })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Failed to seed services'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
