import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { ApiError, withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

export const POST = withApiErrorHandler('api/newsletter:POST', async (request: Request) => {
  const { email, name } = await request.json()
  if (!email || !email.includes('@')) {
    throw new ApiError('Valid email is required', 400, 'VALIDATION_ERROR')
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('newsletter_subscribers')
    .upsert({ email: email.toLowerCase().trim(), name: name || null }, { onConflict: 'email' })

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ message: 'Already subscribed!' })
    }
    throw new ApiError(error.message, 500, 'NEWSLETTER_SUBSCRIBE_FAILED')
  }

  logger.info('api/newsletter:POST', 'Newsletter subscription saved')
  return NextResponse.json({ message: 'Subscribed successfully!' })
})
