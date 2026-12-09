import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createCrmLead } from '@/lib/crm-bridge'
import { ApiError, withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// POST /api/contact - public, saves contact form submission and syncs to CRM
export const POST = withApiErrorHandler('api/contact:POST', async (req: NextRequest) => {
  const body = await req.json()
  const { name, email, phone, service, message } = body

  if (!name || !email || !message) {
    throw new ApiError('Name, email and message are required.', 400, 'VALIDATION_ERROR')
  }

  // 1. Sync directly into Karya Saarthi Unified CRM backend
  createCrmLead({
    name: String(name).slice(0, 120),
    email: String(email).slice(0, 200),
    phone: phone ? String(phone).slice(0, 20) : undefined,
    source: 'website',
    service_interest: service ? String(service).slice(0, 100) : undefined,
    notes: String(message).slice(0, 2000),
    stage: 'new',
    priority: 'medium',
  }).catch((err) => logger.warn('api/contact:POST', 'CRM lead sync failed', undefined, err))

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('contact_submissions')
    .insert({
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 200),
      phone: phone ? String(phone).slice(0, 20) : null,
      service: service ? String(service).slice(0, 100) : null,
      message: String(message).slice(0, 2000),
      status: 'new',
    })
    .select()
    .single()

  if (error) {
    logger.warn('api/contact:POST', 'Contact table fallback', { code: error.code }, error)
    return NextResponse.json({ success: true, fallback: true })
  }

  logger.info('api/contact:POST', 'Contact submission stored', { id: data?.id })
  return NextResponse.json({ success: true, id: data?.id })
})

// GET /api/contact - admin only, returns all submissions
export const GET = withApiErrorHandler('api/contact:GET', async (req: NextRequest) => {
  const url = new URL(req.url)
  const status = url.searchParams.get('status')
  const limit = parseInt(url.searchParams.get('limit') || '100')

  const supabase = await createClient()

  let query = supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }

  const { data, error } = await query
  if (error) {
    logger.error('api/contact:GET', 'Contact query error', error)
    return NextResponse.json({ submissions: [], error: error.message })
  }

  return NextResponse.json({ submissions: data || [] })
})

// PATCH /api/contact - update status
export const PATCH = withApiErrorHandler('api/contact:PATCH', async (req: NextRequest) => {
  const { id, status, notes } = await req.json()
  if (!id) throw new ApiError('id is required', 400, 'VALIDATION_ERROR')

  const supabase = await createClient()
  const { error } = await supabase
    .from('contact_submissions')
    .update({ status, notes: notes || null, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) throw new ApiError(error.message, 400, 'CONTACT_UPDATE_FAILED')
  logger.info('api/contact:PATCH', 'Contact submission updated', { id, status })
  return NextResponse.json({ success: true })
})
