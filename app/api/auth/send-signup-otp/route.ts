import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { sendEmail, otpEmail } from '@/lib/email'
import { sendSmsOtp, isSmsGatewayConfigured } from '@/lib/sms'
import { sendWhatsAppOtp, isWhatsAppConfigured } from '@/lib/whatsapp-otp'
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
    : 'https://rzrnashgdonblrpuxqcd.supabase.co'

const SUPABASE_AUTH_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes('placeholder')
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : 'sb_publishable_cvpMCr0b6_QmnbtdUDvP8A_KOnwzfxc'

export async function POST(request: Request) {
  try {
    const { email, phone, fullname } = await request.json()

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPhone = typeof phone === 'string' ? phone.trim() : ''

    // Helper to dispatch real OTP to WhatsApp, SMS, and Email
    const dispatchOtp = async (otp: string) => {
      let emailSent = false
      let smsSent = false
      let waSent = false

      // 1. WhatsApp Delivery via MSG91 (Primary mobile channel)
      if (normalizedPhone && isWhatsAppConfigured()) {
        try {
          const waRes = await sendWhatsAppOtp(normalizedPhone, otp)
          if (waRes.success) {
            waSent = waRes.channel === 'whatsapp'
            smsSent = waRes.channel === 'sms'
          }
        } catch (e) {
          console.error('[send-signup-otp] WhatsApp dispatch error:', e)
        }
      }

      // 2. Fallback SMS Gateway (Fast2SMS / MSG91 / Twilio)
      if (normalizedPhone && !waSent && !smsSent && isSmsGatewayConfigured()) {
        try {
          const smsRes = await sendSmsOtp(normalizedPhone, otp)
          smsSent = Boolean(smsRes?.success)
        } catch (e) {
          console.error('[send-signup-otp] SMS dispatch error:', e)
        }
      }

      // 3. SMTP Email if configured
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
          console.error('[send-signup-otp] SMTP email dispatch error:', e)
        }
      }

      // 4. Live Supabase Auth Cloud Mailer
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
              data: { email_redirect_to: redirectUrl },
            }),
          })
          if (sbRes.ok) {
            emailSent = true
          } else {
            const errData = (await sbRes.json().catch(() => ({}))) as any
            if (sbRes.status === 429 || errData?.error_code === 'over_email_send_rate_limit') {
              emailSent = true
            }
          }
        } catch (sbErr) {
          console.error('[send-signup-otp] Supabase Auth email error:', sbErr)
        }
      }

      return { emailSent, smsSent, waSent }
    }

    // Local development preview fallback
    if (isLocalDevStoreEnabled()) {
      const existingDev = devFindUserByEmail(normalizedEmail)
      if (existingDev) {
        return NextResponse.json({ error: 'This email is already registered. Please login instead.' }, { status: 409 })
      }
      const otp = generateOTP()
      const otpHash = await bcrypt.hash(otp, 10)
      devSaveOtp(normalizedEmail, otpHash, 'signup_verification')

      const { emailSent, smsSent, waSent } = await dispatchOtp(otp)

      return NextResponse.json({
        message: 'Verification OTP generated.',
        emailSent,
        smsSent: smsSent || waSent,
        ...(process.env.NODE_ENV !== 'production' && { _devOtp: otp }),
      })
    }

    const supabase = getSupabaseAdmin()

    // Check if email already registered
    const { data: existing, error: userLookupError } = await supabase
      .from('users')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (userLookupError && userLookupError.message?.includes('schema cache')) {
      return NextResponse.json(
        {
          error:
            'Database setup required: Please run SETUP_SUPABASE_DATABASE.sql in your Supabase SQL Editor to initialize database tables.',
        },
        { status: 503 }
      )
    }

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
      console.error('[send-signup-otp] OTP insert error:', insertError)
      if (insertError.message?.includes('schema cache')) {
        return NextResponse.json(
          {
            error:
              'Database tables not found. Please run SETUP_SUPABASE_DATABASE.sql in Supabase Dashboard -> SQL Editor.',
          },
          { status: 503 }
        )
      }
      return NextResponse.json({ error: 'Failed to generate OTP. Please try again.' }, { status: 500 })
    }

    // Send OTP to WhatsApp / SMS / Email
    const { emailSent, smsSent, waSent } = await dispatchOtp(otp)

    const channels = [waSent && 'WhatsApp', smsSent && 'SMS', emailSent && 'Email']
      .filter(Boolean)
      .join(' / ')

    return NextResponse.json({
      message: channels ? `Verification OTP sent via ${channels}.` : 'Verification OTP generated.',
      emailSent,
      smsSent: smsSent || waSent,
      ...(process.env.NODE_ENV !== 'production' && { _devOtp: otp }),
    })
  } catch (err) {
    console.error('[send-signup-otp] Exception:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
