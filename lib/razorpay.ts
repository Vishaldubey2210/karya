import Razorpay from 'razorpay'
import crypto from 'crypto'

export interface CreateOrderParams {
  amount: number // in INR (Rupees)
  currency?: string
  receipt?: string
  notes?: Record<string, string>
}

/**
 * Returns an initialized Razorpay instance if credentials are configured.
 */
export function getRazorpayClient(): Razorpay | null {
  const key_id = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
  const key_secret = process.env.RAZORPAY_KEY_SECRET

  if (!key_id || !key_secret) {
    return null
  }

  return new Razorpay({
    key_id,
    key_secret,
  })
}

/**
 * Step 11: HMAC-SHA256 signature verification.
 * Body is `${razorpay_order_id}|${razorpay_payment_id}`.
 */
export function verifyRazorpaySignature(params: {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
  key_secret?: string
}): boolean {
  const secret = params.key_secret || process.env.RAZORPAY_KEY_SECRET
  if (!secret) {
    console.error('[Razorpay] Verification failed: RAZORPAY_KEY_SECRET is not configured.')
    return false
  }

  const payload = `${params.razorpay_order_id}|${params.razorpay_payment_id}`
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')

  return expectedSignature === params.razorpay_signature
}

/**
 * Step 12: Webhook signature verification.
 */
export function verifyRazorpayWebhookSignature(params: {
  body: string
  signature: string
  webhookSecret?: string
}): boolean {
  const secret = params.webhookSecret || process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret) return false

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(params.body)
    .digest('hex')

  return expectedSignature === params.signature
}
