import { NextResponse } from 'next/server'
import { verifyRazorpaySignature } from '@/lib/razorpay'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { logWebsiteActivity } from '@/lib/crm-bridge'

// POST /api/payments/verify - Server-side HMAC-SHA256 signature verification
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}))
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      invoice_id,
      service_id,
    } = body

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          isAuthentic: false,
          error: 'Missing required Razorpay parameters: order_id, payment_id, or signature.',
        },
        { status: 400 }
      )
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keySecret) {
      console.warn('[Razorpay Verify] RAZORPAY_KEY_SECRET is not configured in environment.')
      return NextResponse.json(
        {
          success: false,
          isAuthentic: false,
          error: 'Payment verification secret is not configured on the server.',
        },
        { status: 503 }
      )
    }

    // Step 11: Cryptographic HMAC-SHA256 verification
    const isAuthentic = verifyRazorpaySignature({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    })

    if (!isAuthentic) {
      console.error(
        `[Razorpay Security Alert] Signature mismatch for Order: ${razorpay_order_id}, Payment: ${razorpay_payment_id}`
      )

      // Mark payment failed in database
      try {
        const supabase = getSupabaseAdmin()
        if (supabase && typeof supabase.from === 'function') {
          await supabase
            .from('payments')
            .update({
              status: 'failed',
              failed_at: new Date().toISOString(),
            })
            .eq('razorpay_order_id', razorpay_order_id)
        }
      } catch (err: any) {
        console.warn('[Razorpay Verify] DB update error on failed payment:', err?.message)
      }

      return NextResponse.json(
        {
          success: false,
          isAuthentic: false,
          status: 'failed',
          error: 'Invalid payment signature. Transaction could not be verified.',
        },
        { status: 400 }
      )
    }

    // Signature is 100% authentic! Mark payment as captured/paid
    const supabase = getSupabaseAdmin()

    try {
      await supabase
        .from('payments')
        .update({
          razorpay_payment_id,
          status: 'captured',
          captured_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', razorpay_order_id)

      // Retrieve linked invoice if not explicitly provided
      let targetInvoiceId = invoice_id ? Number(invoice_id) : null
      if (!targetInvoiceId) {
        const { data: pRec } = await supabase
          .from('payments')
          .select('invoice_id')
          .eq('razorpay_order_id', razorpay_order_id)
          .single()
        targetInvoiceId = pRec?.invoice_id || null
      }

      // If an invoice is linked, mark it as paid
      if (targetInvoiceId) {
        await supabase
          .from('invoices')
          .update({
            status: 'paid',
            paid_at: new Date().toISOString(),
            razorpay_payment_id,
          })
          .eq('id', targetInvoiceId)
      }

      // Step 15: Post-payment automation: Sync to Unified CRM Bridge
      logWebsiteActivity({
        page: '/checkout/success',
        action: 'payment_verified',
        metadata: {
          order_id: razorpay_order_id,
          payment_id: razorpay_payment_id,
          invoice_id: targetInvoiceId,
          service_id: service_id || null,
        },
      }).catch((crmErr: any) =>
        console.warn('[CRM Bridge] Payment activity sync error:', crmErr?.message)
      )
    } catch (dbErr: any) {
      console.warn('[Razorpay Verify] Database update warning:', dbErr?.message || dbErr)
    }

    return NextResponse.json({
      success: true,
      isAuthentic: true,
      status: 'success',
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      message: 'Payment verified successfully.',
    })
  } catch (err: any) {
    console.error('[Razorpay Verification Exception]:', err)
    return NextResponse.json(
      {
        success: false,
        isAuthentic: false,
        error: err?.message || 'Payment verification failed',
      },
      { status: 500 }
    )
  }
}
