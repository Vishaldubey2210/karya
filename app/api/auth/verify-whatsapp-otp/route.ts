/**
 * POST /api/auth/verify-whatsapp-otp
 * ────────────────────────────────────
 * Manager Guideline Steps 7-8:
 * Verifies the OTP entered by the user against stored hash.
 * Checks expiry, attempt count, rate limiting.
 *
 * Returns `verified: true` on success (signup flow continues).
 * Returns tempToken for password-reset flows.
 */
import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'

const OTP_TEMP_SECRET = new TextEncoder().encode(
  process.env.JWT_ACCESS_SECRET || 'karyasaarthi-access-secret-change-me'
)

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
    const otp = typeof body.otp === 'string' ? body.otp.trim() : ''
    const purpose = typeof body.purpose === 'string' ? body.purpose : 'whatsapp_otp'

    if (!rawPhone || !otp) {
      return NextResponse.json({ error: 'Phone number and OTP are required' }, { status: 400 })
    }

    if (!/^\d{6}$/.test(otp)) {
      return NextResponse.json({ error: 'OTP must be a 6-digit number' }, { status: 400 })
    }

    const normalizedPhone = normalizeIndianPhone(rawPhone)
    const supabase = getSupabaseAdmin()

    // ── Fetch latest unused OTP ────────────────────────────────────────────
    const { data: otpRecord, error: fetchErr } = await supabase
      .from('phone_otps')
      .select('*')
      .eq('phone', normalizedPhone)
      .eq('purpose', purpose)
      .eq('used', false)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (fetchErr) {
      console.error('[verify-whatsapp-otp] DB fetch error:', fetchErr)
    }

    if (!otpRecord) {
      return NextResponse.json(
        { error: 'No valid OTP found for this number. Please request a new OTP.' },
        { status: 400 }
      )
    }

    // ── Expiry check ───────────────────────────────────────────────────────
    if (new Date(otpRecord.expires_at) < new Date()) {
      await supabase.from('phone_otps').update({ used: true }).eq('id', otpRecord.id)
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 })
    }

    // ── Attempt limit (max 5) ──────────────────────────────────────────────
    if (otpRecord.attempts >= 5) {
      await supabase.from('phone_otps').update({ used: true }).eq('id', otpRecord.id)
      return NextResponse.json(
        { error: 'Too many failed attempts. Please request a new OTP.' },
        { status: 429 }
      )
    }

    // ── Increment attempt count ────────────────────────────────────────────
    await supabase
      .from('phone_otps')
      .update({ attempts: otpRecord.attempts + 1 })
      .eq('id', otpRecord.id)

    // ── Verify OTP hash ────────────────────────────────────────────────────
    const isValid = await bcrypt.compare(otp, otpRecord.otp_hash)
    if (!isValid) {
      const remaining = 5 - (otpRecord.attempts + 1)
      return NextResponse.json(
        {
          error: `Incorrect OTP. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`,
        },
        { status: 400 }
      )
    }

    // ── Mark OTP used ──────────────────────────────────────────────────────
    await supabase.from('phone_otps').update({ used: true }).eq('id', otpRecord.id)

    // ── Issue temp token for flows that need it ────────────────────────────
    if (purpose === 'phone_forgot_password') {
      const tempToken = await new SignJWT({ phone: normalizedPhone, purpose: 'phone_password_reset' })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('5m')
        .setIssuedAt()
        .sign(OTP_TEMP_SECRET)

      return NextResponse.json({ verified: true, tempToken })
    }

    return NextResponse.json({ verified: true })
  } catch (err) {
    console.error('[verify-whatsapp-otp] Exception:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
