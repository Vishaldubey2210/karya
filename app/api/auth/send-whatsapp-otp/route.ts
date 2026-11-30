/**
 * POST /api/auth/send-whatsapp-otp
 * ─────────────────────────────────
 * Manager Guideline Steps 4-5:
 * Receives phone number, generates 6-digit OTP, stores in DB,
 * and sends via WhatsApp (MSG91) with SMS fallback.
 *
 * Rate limit: max 3 OTPs per phone per 15 minutes
 * OTP expiry: 10 minutes
 */
import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { sendWhatsAppOtp } from '@/lib/whatsapp-otp'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString()
}

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) return `+91${digits}`
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`
  return raw.startsWith('+') ? raw : `+${digits}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({})) as Record<string, unknown>
    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const purpose = typeof body.purpose === 'string' ? body.purpose : 'whatsapp_otp'

    if (!rawPhone) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 })
    }

    // Validate Indian phone number
    const digits = rawPhone.replace(/\D/g, '')
    const tenDigit = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits.slice(-10)
    if (!/^\d{10}$/.test(tenDigit)) {
      return NextResponse.json({ error: 'Please enter a valid 10-digit Indian mobile number' }, { status: 400 })
    }

    const normalizedPhone = normalizeIndianPhone(rawPhone)

    const supabase = getSupabaseAdmin()

    // ── Rate Limiting: max 3 per 15 min per phone ──────────────────────────
    const fifteenMinAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString()
    const { count } = await supabase
      .from('phone_otps')
      .select('id', { count: 'exact', head: true })
      .eq('phone', normalizedPhone)
      .eq('purpose', purpose)
      .gte('created_at', fifteenMinAgo)

    if (count && count >= 3) {
      return NextResponse.json(
        { error: 'Too many OTP requests. Please wait 15 minutes before trying again.' },
        { status: 429 }
      )
    }

    // ── Invalidate previous unused OTPs ───────────────────────────────────
    await supabase
      .from('phone_otps')
      .update({ used: true })
      .eq('phone', normalizedPhone)
      .eq('purpose', purpose)
      .eq('used', false)

    // ── Generate and store OTP ─────────────────────────────────────────────
    const otp = generateOTP()
    const otpHash = await bcrypt.hash(otp, 10)

    const { error: insertError } = await supabase.from('phone_otps').insert({
      phone: normalizedPhone,
      otp_hash: otpHash,
      purpose,
      used: false,
      attempts: 0,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    })

    if (insertError) {
      console.error('[send-whatsapp-otp] DB insert error:', insertError)
      // If table doesn't exist yet, still attempt delivery for testing
      if (!insertError.code?.includes('42P01')) {
        return NextResponse.json({ error: 'Failed to generate OTP. Please try again.' }, { status: 500 })
      }
    }

    // ── Send via WhatsApp → SMS Fallback ───────────────────────────────────
    const result = await sendWhatsAppOtp(normalizedPhone, otp)

    if (!result.success) {
      console.error('[send-whatsapp-otp] Delivery failed:', result.reason)
      return NextResponse.json(
        {
          error: `Unable to send OTP right now. ${result.reason || 'Please configure MSG91_AUTH_KEY in .env.local'}`,
        },
        { status: 503 }
      )
    }

    const channelLabel = result.channel === 'whatsapp' ? 'WhatsApp' : 'SMS'
    return NextResponse.json({
      message: `OTP sent to your ${channelLabel} (+91 ${tenDigit.slice(0, 5)}XXXXX)`,
      channel: result.channel,
      provider: result.provider,
      // In development, include hint (remove in production)
      ...(process.env.NODE_ENV !== 'production' && { _devOtp: otp }),
    })
  } catch (err) {
    console.error('[send-whatsapp-otp] Exception:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
