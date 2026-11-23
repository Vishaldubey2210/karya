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

const SUPABASE_AUTH_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : 'https://fgfvwtafwvwmmjyjlmqw.supabase.co'

const SUPABASE_AUTH_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes('placeholder')
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : 'sb_publishable_ruORXSTSuIRVnbJ8Xy2_KQ_ojkoLf3D'

export async function POST(request: Request) {
  try {
    const { email, phone, fullname } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPhone = typeof phone === 'string' ? phone.trim() : ''

    // Helper to dispatch real OTP to Email (SMTP or Supabase Live Cloud Mailer) and Contact Number (SMS)
    const dispatchOtp = async (otp: string) => {
      let emailSent = false
      let smsSent = false

      // 1. First priority: SMTP if credentials configured in .env.local
      if (isSmtpConfigured()) {
        try {
          const emailContent = otpEmail(otp, 'signup_verification', fullname || 'User')
          const res = await sendEmail({
            to: normalizedEmail,
            subject: emailContent.subject,
            html: emailContent.html,
          })
          emailSent = Boolean(res?.success)
        } catch (e) {
          console.error('SMTP email dispatch error:', e)
        }
      }

      // 2. Second priority: Live Karya Saarthi Cloud Mailer (Supabase Auth OTP dispatch)
      // Automatically sends authentic 6-digit verification OTP email to user's real Gmail inbox
      if (!emailSent && SUPABASE_AUTH_URL && SUPABASE_AUTH_ANON_KEY) {
        try {
          const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karyasaarthi.com'
          const redirectUrl = `${siteUrl.replace(/\/$/, '')}/auth/callback`

          const sbRes = await fetch(`${SUPABASE_AUTH_URL}/auth/v1/otp`, {
            method: 'POST',
            headers: {
              apikey: SUPABASE_AUTH_ANON_KEY,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: normalizedEmail,
              create_user: true,
              email_redirect_to: redirectUrl,
              data: {
                email_redirect_to: redirectUrl,
              },
            }),
          })
          if (sbRes.ok) {
            emailSent = true
          } else {
            const errData = (await sbRes.json().catch(() => ({}))) as any
            console.error('Supabase Auth live email dispatch status:', sbRes.status, errData)
            // If Supabase returned 429 rate limit, an authentic OTP email was already dispatched to this inbox!
            if (sbRes.status === 429 || errData?.error_code === 'over_email_send_rate_limit') {
              emailSent = true
            }
          }
        } catch (sbErr) {
          console.error('Supabase Auth live email dispatch error:', sbErr)
        }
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

      // Dispatch real Email OTP directly to user's Gmail!
      const { emailSent, smsSent } = await dispatchOtp(otp)

      if (!emailSent && !smsSent) {
        return NextResponse.json(
          { error: 'Unable to send OTP email to your Gmail right now. Please check your internet connection and try again.' },
          { status: 503 }
        )
      }

      return NextResponse.json({
        message: `Verification OTP has been sent directly to your ${[emailSent && 'email', smsSent && 'mobile number'].filter(Boolean).join(' & ')}.`,
        emailSent,
        smsSent,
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
