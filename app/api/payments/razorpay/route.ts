import { NextResponse } from 'next/server'
import { getRazorpayClient } from '@/lib/razorpay'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { getCurrentUser } from '@/lib/auth/middleware'
import { withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// POST /api/payments/razorpay - create Razorpay order
export const POST = withApiErrorHandler('api/payments/razorpay:POST', async (request: Request) => {
    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId) {
      return NextResponse.json(
        { error: 'Razorpay Key ID is missing. Please set RAZORPAY_KEY_ID in .env' },
        { status: 503 }
      )
    }

    if (!keySecret) {
      return NextResponse.json(
        {
          error: 'Razorpay Key Secret is pending configuration. Please set RAZORPAY_KEY_SECRET in .env.local to enable real order creation.',
          code: 'RAZORPAY_SECRET_REQUIRED',
          keyId,
        },
        { status: 503 }
      )
    }

    const razorpay = getRazorpayClient()
    if (!razorpay) {
      return NextResponse.json(
        { error: 'Payment gateway configuration pending.' },
        { status: 503 }
      )
    }

    const body = await request.json().catch(() => ({}))
    const {
      amount,
      currency = 'INR',
      invoice_id,
      service_id,
      description,
      customer_name,
      customer_email,
      customer_phone,
    } = body

    if (!amount || Number(amount) < 1) {
      return NextResponse.json({ error: 'Valid payment amount is required (min ₹1).' }, { status: 400 })
    }

    let user: any = null
    try {
      user = await getCurrentUser()
    } catch {
      // Guest or public checkout context without auth cookies
      user = null
    }

    // Amount must be in paise (smallest currency unit, 1 INR = 100 paise)
    const amountInPaise = Math.round(Number(amount) * 100)
    const receiptId = `rcpt_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`.slice(0, 40)

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: currency.toUpperCase(),
      receipt: receiptId,
      notes: {
        user_id: user?.userId ? String(user.userId) : '',
        user_email: user?.email || customer_email || '',
        invoice_id: invoice_id ? String(invoice_id) : '',
        service_id: service_id ? String(service_id) : '',
        description: description || 'Karya Saarthi Platform Payment',
      },
    })

    // Store payment record in DB
    try {
      const supabase = getSupabaseAdmin()
      if (supabase && typeof supabase.from === 'function') {
        await supabase.from('payments').insert({
          user_id: user?.userId || null,
          razorpay_order_id: order.id,
          amount: Number(amount),
          currency: currency.toUpperCase(),
          status: 'created',
          invoice_id: invoice_id ? Number(invoice_id) : null,
          service_id: service_id ? Number(service_id) : null,
          description: description || 'Karya Saarthi Payment',
        })
      }
    } catch (dbErr: any) {
      logger.warn('api/payments/razorpay:POST', 'DB payment record logging error', undefined, dbErr)
    }

    logger.info('api/payments/razorpay:POST', 'Razorpay order created', { orderId: order.id, amountInPaise })
    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: amountInPaise,
      currency: currency.toUpperCase(),
      keyId,
      prefill: {
        name: customer_name || (user as any)?.fullname || user?.email || '',
        email: customer_email || user?.email || '',
        contact: customer_phone || (user as any)?.phone || '',
      },
    })
})
