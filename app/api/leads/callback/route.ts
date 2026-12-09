import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createCrmLead } from '@/lib/crm-bridge'
import { ApiError, withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// POST /api/leads/callback - request a callback
export const POST = withApiErrorHandler('api/leads/callback:POST', async (request: Request) => {
  const { name, phone, preferred_time, message } = await request.json()

  if (!name || !phone) {
    throw new ApiError('Name and phone required', 400, 'VALIDATION_ERROR')
  }

  // 1. Sync directly into Karya Saarthi Unified CRM backend
  createCrmLead({
    name,
    phone,
    source: 'calling',
    service_interest: message || 'Callback request',
    stage: 'new',
    priority: 'high',
    notes: `Callback requested for: ${preferred_time || 'Immediate'}`,
  }).catch((err) => logger.warn('api/leads/callback:POST', 'CRM callback sync failed', undefined, err))

  const supabase = await createClient()
  const { error } = await supabase.from('leads').insert({
    name, phone,
    source: 'call',
    stage: 'new',
    priority: 'high',
    type: 'callback',
    preferred_time,
    budget: null,
    service_interest: message || 'Callback request',
  })

  if (error) throw new ApiError(error.message, 500, 'CALLBACK_CREATE_FAILED')
  logger.info('api/leads/callback:POST', 'Callback requested', { preferred_time })
  return NextResponse.json({ success: true }, { status: 201 })
})

// GET /api/leads/callback - admin: list callback requests
export const GET = withApiErrorHandler('api/leads/callback:GET', async () => {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .eq('type', 'callback')
    .order('created_at', { ascending: false })
    .limit(50)

  if (error) throw new ApiError(error.message, 500, 'CALLBACK_QUERY_FAILED')
  return NextResponse.json({ callbacks: data || [] })
})
