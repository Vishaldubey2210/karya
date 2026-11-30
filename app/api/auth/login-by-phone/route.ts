/**
 * POST /api/auth/login-by-phone
 * ───────────────────────────────
 * Called ONLY after WhatsApp OTP has been verified.
 * Looks up user by phone number and issues JWT session cookies.
 *
 * Security: This endpoint is NOT authenticated by itself —
 * the caller must have already verified the OTP via /api/auth/verify-whatsapp-otp.
 * The OTP verification is the security gate.
 */
import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import { cookies } from 'next/headers'
import crypto from 'crypto'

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

    if (!rawPhone) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 })
    }

    const normalizedPhone = normalizeIndianPhone(rawPhone)
    const supabase = getSupabaseAdmin()

    // Look up user by phone
    const { data: user, error: dbErr } = await supabase
      .from('users')
      .select('id, email, fullname, role, department, pillar_role, is_approved, status, phone')
      .or(`phone.eq.${normalizedPhone},phone.eq.${rawPhone}`)
      .maybeSingle()

    if (dbErr) {
      console.error('[login-by-phone] DB error:', dbErr)
    }

    if (!user) {
      return NextResponse.json(
        { error: 'No account found with this phone number. Please register first.' },
        { status: 404 }
      )
    }

    if (user.status !== 'active') {
      return NextResponse.json({ error: 'Your account is inactive or blocked.' }, { status: 403 })
    }

    // Role gate: only customers can use this portal
    const staffRoles = ['super_admin', 'board_member', 'admin', 'pillar_member', 'vendor']
    if (staffRoles.includes(user.role)) {
      return NextResponse.json(
        { error: 'This portal is for customers only. Internal staff must use the Staff Portal.' },
        { status: 403 }
      )
    }

    // Issue JWT tokens
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      department: user.department || null,
      pillarRole: user.pillar_role || null,
      isApproved: user.is_approved || false,
    }

    const accessToken = await signAccessToken(tokenPayload)
    const refreshToken = await signRefreshToken(tokenPayload)

    // Store hashed refresh token
    const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
    try {
      await supabase.from('refresh_tokens').insert({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      })
    } catch {
      // non-critical
    }

    // Update last login
    try {
      await supabase.from('users').update({ last_login: new Date().toISOString() }).eq('id', user.id)
    } catch {
      // non-critical
    }

    const cookieStore = await cookies()
    const isProduction = process.env.NODE_ENV === 'production'

    cookieStore.set('access_token', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 60 * 60,
      path: '/',
    })

    cookieStore.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })

    return NextResponse.json({
      message: 'Login successful via WhatsApp OTP',
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
    })
  } catch (err) {
    console.error('[login-by-phone] Exception:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
