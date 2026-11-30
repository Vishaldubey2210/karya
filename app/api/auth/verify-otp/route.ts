import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { isLocalDevStoreEnabled, devGetLatestOtp, devMarkOtpUsed } from '@/lib/dev-local-store'
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'

const OTP_TEMP_SECRET = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET || 'karyasaarthi-access-secret-change-me')

export async function POST(request: Request) {
  try {
    const { email, otp, purpose } = await request.json()

    if (!email || !otp || !purpose) {
      return NextResponse.json({ error: 'Email, OTP, and purpose are required' }, { status: 400 })
    }

    if (!['forgot_password', 'signup_verification'].includes(purpose)) {
      return NextResponse.json({ error: 'Invalid purpose' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const cleanOtp = otp.toString().trim()

    // 1. Live Karya Saarthi cloud mailer (Supabase Auth OTP token verification)
    try {
      const SUPABASE_AUTH_URL =
        process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
          ? process.env.NEXT_PUBLIC_SUPABASE_URL
          : 'https://fgfvwtafwvwmmjyjlmqw.supabase.co'

      const SUPABASE_AUTH_ANON_KEY =
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes('placeholder')
          ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
          : 'sb_publishable_ruORXSTSuIRVnbJ8Xy2_KQ_ojkoLf3D'

      if (SUPABASE_AUTH_URL && SUPABASE_AUTH_ANON_KEY) {
        const sbVerifyRes = await fetch(`${SUPABASE_AUTH_URL}/auth/v1/verify`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_AUTH_ANON_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'email',
            email: normalizedEmail,
            token: cleanOtp,
          }),
        })

        if (sbVerifyRes.ok) {
          if (isLocalDevStoreEnabled()) {
            devMarkOtpUsed(normalizedEmail, purpose)
          }
          return NextResponse.json({ verified: true })
        }
      }
    } catch (sbErr) {
      console.error('Supabase Auth token verification error:', sbErr)
    }

    // 2. Local dev store fallback (for SMTP or local dev codes)
    if (isLocalDevStoreEnabled()) {
      const devOtpRecord = devGetLatestOtp(normalizedEmail, purpose)
      if (!devOtpRecord) {
        return NextResponse.json({ error: 'Invalid or expired OTP. Please check the code in your email and try again.' }, { status: 400 })
      }
      if (new Date(devOtpRecord.expires_at) < new Date()) {
        devMarkOtpUsed(normalizedEmail, purpose)
        return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 })
      }
      const isValid = await bcrypt.compare(cleanOtp, devOtpRecord.otp_hash)
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid OTP. Please check the code in your email and try again.' }, { status: 400 })
      }
      devMarkOtpUsed(normalizedEmail, purpose)
      return NextResponse.json({ verified: true })
    }

    const supabase = getSupabaseAdmin()

    // Find the latest unused OTP for this email+purpose
    const { data: otpRecord, error: otpError } = await supabase
      .from('email_otps')
      .select('*')
      .eq('email', normalizedEmail)
      .eq('purpose', purpose)
      .eq('used', false)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (otpError) {
      console.error('OTP lookup error:', otpError)
    }

    if (!otpRecord) {
      // Debug: check if ANY records exist for this email
      const { data: allRecords, count } = await supabase
        .from('email_otps')
        .select('id, email, purpose, used, expires_at, created_at', { count: 'exact' })
        .eq('email', normalizedEmail)
        .order('created_at', { ascending: false })
        .limit(5)
      console.error('OTP not found for:', normalizedEmail, 'purpose:', purpose)
      console.error('All records for email:', JSON.stringify(allRecords), 'count:', count)
      return NextResponse.json({ error: 'No valid OTP found. Please request a new one.' }, { status: 400 })
    }

    // Check expiry
    if (new Date(otpRecord.expires_at) < new Date()) {
      await supabase.from('email_otps').update({ used: true }).eq('id', otpRecord.id)
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 })
    }

    // Check max attempts (5)
    if (otpRecord.attempts >= 5) {
      await supabase.from('email_otps').update({ used: true }).eq('id', otpRecord.id)
      return NextResponse.json({ error: 'Too many failed attempts. Please request a new OTP.' }, { status: 429 })
    }

    // Increment attempts
    await supabase
      .from('email_otps')
      .update({ attempts: otpRecord.attempts + 1 })
      .eq('id', otpRecord.id)

    // Verify OTP
    const isValid = await bcrypt.compare(otp.toString(), otpRecord.otp_hash)
    if (!isValid) {
      const remaining = 5 - (otpRecord.attempts + 1)
      return NextResponse.json({
        error: `Invalid OTP. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`,
      }, { status: 400 })
    }

    // Mark OTP as used
    await supabase.from('email_otps').update({ used: true }).eq('id', otpRecord.id)

    // For forgot_password, generate a temp token for reset
    if (purpose === 'forgot_password') {
      const tempToken = await new SignJWT({ email: normalizedEmail, purpose: 'password_reset' })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('5m')
        .setIssuedAt()
        .sign(OTP_TEMP_SECRET)

      return NextResponse.json({ verified: true, tempToken })
    }

    // For signup_verification, just confirm
    return NextResponse.json({ verified: true })
  } catch (err) {
    console.error('Verify OTP error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
