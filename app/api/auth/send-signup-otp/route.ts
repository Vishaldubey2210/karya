import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { sendEmail, otpEmail } from '@/lib/email'
import { sendSmsOtp, isSmsGatewayConfigured } from '@/lib/sms'
import { isLocalDevStoreEnabled, devFindUserByEmail, devSaveOtp } from '@/lib/dev-local-store'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString()
}

function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS)
}

export async function POST(request: Request) {
  try {
    const { email, phone, fullname } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPhone = typeof phone === 'string' ? phone.trim() : ''

    // Helper to dispatch real OTP to Email (SMTP) and Contact Number (SMS) whenever credentials are configured
    const dispatchOtp = async (otp: string) => {
      let emailSent = false
      let smsSent = false

      if (isSmtpConfigured()) {
        const emailContent = otpEmail(otp, 'signup_verification', fullname || 'User')
        const res = await sendEmail({
          to: normalizedEmail,
          subject: emailContent.subject,
          html: emailContent.html,
        })
        emailSent = Boolean(res?.success)
      }

      if (normalizedPhone && isSmsGatewayConfigured()) {
        const smsRes = await sendSmsOtp(normalizedPhone, otp)
        smsSent = Boolean(smsRes?.success)
      }

      return { emailSent, smsSent }
    }

    // Local development preview fallback when .env.local does not have real Supabase configured
    if (isLocalDevStoreEnabled()) {
      const existingDev = devFindUserByEmail(normalizedEmail)
      if (existingDev) {
        return NextResponse.json({ error: 'This email is already registered. Please login instead.' }, { status: 409 })
      }
      const otp = generateOTP()
      const otpHash = await bcrypt.hash(otp, 10)
      devSaveOtp(normalizedEmail, otpHash, 'signup_verification')

      // Still send real Email/SMS if SMTP or SMS keys were added to .env.local!
      const { emailSent, smsSent } = await dispatchOtp(otp)

      return NextResponse.json({
        message:
          emailSent || smsSent
            ? `Verification OTP sent to your ${[emailSent && 'email', smsSent && 'mobile number'].filter(Boolean).join(' & ')}.`
            : 'Local preview mode: SMTP/SMS keys are not configured in .env.local.',
        emailSent,
        smsSent,
        // Only expose test OTP in local non-production dev if real delivery wasn't configured
        ...(!emailSent && !smsSent ? { devOtp: otp } : {}),
      })
    }

    const supabase = await createClient()

    // Check if email already registered
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ error: 'This email is already registered. Please login instead.' }, { status: 409 })
    }

    // Rate limit: max 3 OTPs per email per 15 minutes
    const fifteenMinAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString()
    const { count } = await supabase
      .from('email_otps')
      .select('id', { count: 'exact', head: true })
      .eq('email', normalizedEmail)
      .eq('purpose', 'signup_verification')
      .gte('created_at', fifteenMinAgo)

    if (count && count >= 3) {
      return NextResponse.json({ error: 'Too many OTP requests. Please wait 15 minutes.' }, { status: 429 })
    }

    // Invalidate previous unused OTPs
    await supabase
      .from('email_otps')
      .update({ used: true })
      .eq('email', normalizedEmail)
      .eq('purpose', 'signup_verification')
      .eq('used', false)

    // Generate and store OTP
    const otp = generateOTP()
    const otpHash = await bcrypt.hash(otp, 10)

    const { error: insertError } = await supabase.from('email_otps').insert({
      email: normalizedEmail,
      otp_hash: otpHash,
      purpose: 'signup_verification',
      used: false,
      attempts: 0,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    })

    if (insertError) {
      console.error('OTP insert error:', insertError)
      return NextResponse.json({ error: 'Failed to generate OTP. Please try again.' }, { status: 500 })
    }

    // Send OTP to both Email (SMTP) and Contact Number (SMS)
    const { emailSent, smsSent } = await dispatchOtp(otp)

    if (!emailSent && !smsSent) {
      return NextResponse.json(
        { error: 'Unable to send OTP right now. Please verify SMTP email or SMS configuration on the server.' },
        { status: 503 }
      )
    }

    const channels = [emailSent && 'email', smsSent && 'mobile number'].filter(Boolean).join(' and ')
    return NextResponse.json({
      message: `Verification OTP sent to your ${channels}.`,
      emailSent,
      smsSent,
    })
  } catch (err) {
    console.error('Send signup OTP error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
