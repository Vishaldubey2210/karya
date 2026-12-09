import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { createCrmLead } from '@/lib/crm-bridge'
import { ApiError, withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// POST /api/leads/consultation - book a free consultation slot
export const POST = withApiErrorHandler('api/leads/consultation:POST', async (request: Request) => {
  const body = await request.json()
  const { name, email, phone, service_interest, preferred_date, preferred_time, message } = body

  if (!name || !email) {
    throw new ApiError('Name and email are required', 400, 'VALIDATION_ERROR')
  }

  // 1. Sync directly into Karya Saarthi Unified CRM backend
  createCrmLead({
    name,
    email,
    phone,
    source: 'website',
    service_interest,
    stage: 'new',
    priority: 'high',
    notes: `Consultation Booked for ${preferred_date || 'TBD'} at ${preferred_time || 'TBD'}. ${message || ''}`,
    next_followup: preferred_date ? new Date(`${preferred_date}T10:00:00Z`).toISOString() : undefined,
  }).catch((err) => logger.warn('api/leads/consultation:POST', 'CRM sync failed', undefined, err))

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('consultation_bookings')
    .insert({
      name, email, phone, service_interest,
      preferred_date, preferred_time, message,
      status: 'pending',
    })
    .select('id')
    .single()

  if (error) throw new ApiError(error.message, 500, 'CONSULTATION_CREATE_FAILED')

  // Also create a CRM lead record
  await supabase.from('leads').insert({
    name, email, phone,
    source: 'website',
    service_interest,
    stage: 'new',
    priority: 'medium',
    type: 'consultation',
    preferred_date,
    preferred_time,
  })

  logger.info('api/leads/consultation:POST', 'Consultation booked', { id: data.id })
  return NextResponse.json({ success: true, id: data.id }, { status: 201 })
})

// GET /api/leads/consultation - admin: list all bookings
export const GET = withApiErrorHandler('api/leads/consultation:GET', async (request: Request) => {
  const user = await getCurrentUser()
  if (!user) throw new ApiError('Unauthorized', 401, 'UNAUTHORIZED')

  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const supabase = await createClient()
  let query = supabase
    .from('consultation_bookings')
    .select('*')
    .order('preferred_date', { ascending: true })

  if (status) query = query.eq('status', status)

  const { data, error } = await query
  if (error) throw new ApiError(error.message, 500, 'CONSULTATION_QUERY_FAILED')
  return NextResponse.json({ bookings: data || [] })
})

// PATCH /api/leads/consultation - update booking status
export const PATCH = withApiErrorHandler('api/leads/consultation:PATCH', async (request: Request) => {
  const user = await getCurrentUser()
  if (!user) throw new ApiError('Unauthorized', 401, 'UNAUTHORIZED')

  const { id, status, zoom_link, notes, assigned_to } = await request.json()
  if (!id) throw new ApiError('id required', 400, 'VALIDATION_ERROR')

  const supabase = await createClient()
  const { error } = await supabase
    .from('consultation_bookings')
    .update({ status, zoom_link, notes, assigned_to })
    .eq('id', id)

  if (error) throw new ApiError(error.message, 500, 'CONSULTATION_UPDATE_FAILED')
  logger.info('api/leads/consultation:PATCH', 'Consultation updated', { id, status })
  return NextResponse.json({ success: true })
})
