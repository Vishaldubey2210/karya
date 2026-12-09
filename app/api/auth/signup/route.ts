import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import { isLocalDevStoreEnabled, devFindUserByEmail, devCreateUser } from '@/lib/dev-local-store'
import { safeJson, sanitizeEmail, sanitizeName, sanitizePhone, validatePassword, truncate } from '@/lib/security/sanitize'
import { withApiErrorHandler } from '@/lib/api-error'
import { logger } from '@/lib/logger'

export const POST = withApiErrorHandler('api/auth/signup:POST', async (request: Request) => {
    // ── Input validation ─────────────────────────────────────────────────────
    const { data: body, error: parseError } = await safeJson(request)
    if (parseError || !body) {
      return NextResponse.json({ error: parseError || 'Invalid request' }, { status: 400 })
    }

    const fullname = sanitizeName(body.fullname)
    if (!fullname) {
      return NextResponse.json({ error: 'Please enter a valid full name' }, { status: 400 })
    }

    const email = sanitizeEmail(body.email)
    if (!email) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 })
    }

    const phone = sanitizePhone(body.phone)
    if (!phone) {
      return NextResponse.json({ error: 'Please enter a valid phone number' }, { status: 400 })
    }

    const pwCheck = validatePassword(body.password)
    if (!pwCheck.valid) {
      return NextResponse.json({ error: pwCheck.reason }, { status: 400 })
    }
    const password = body.password as string

    // ── Role sanitisation (prevent external role escalation) ──────────────────
    const requestedRole = typeof body.role === 'string' ? body.role : 'customer'
    const allowedPublicRoles = ['customer', 'vendor']
    const pillars = ['campus', 'digital', 'calling', 'government', 'market']
    const isSafeRole = allowedPublicRoles.includes(requestedRole) || pillars.includes(requestedRole)

    const user_type = truncate(body.user_type, 50) || null
    const email_verified = body.email_verified === true

    // Local development preview fallback when .env.local does not have real DB credentials
    if (isLocalDevStoreEnabled()) {
      if (devFindUserByEmail(email)) {
        return NextResponse.json({ error: 'Email is already registered' }, { status: 409 })
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      const role = isSafeRole && requestedRole === 'vendor' ? 'vendor' : 'customer'
      const isApproved = role !== 'vendor'
      const devUser = devCreateUser({
        fullname,
        email,
        phone,
        password: hashedPassword,
        role,
        user_type,
        is_approved: isApproved,
      })

      const clientNumber = `KS-CLI-${String(devUser.id).padStart(5, '0')}`
      if (role === 'customer') {
        const tokenPayload = {
          userId: devUser.id,
          email: devUser.email,
          role: devUser.role,
          department: null,
          pillarRole: null,
          isApproved: true,
        }
        const accessToken = await signAccessToken(tokenPayload)
        const refreshToken = await signRefreshToken(tokenPayload)
        const cookieStore = await cookies()
        cookieStore.set('access_token', accessToken, {
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 60 * 60,
          path: '/',
        })
        cookieStore.set('refresh_token', refreshToken, {
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 7 * 24 * 60 * 60,
          path: '/',
        })
      }

      return NextResponse.json({
        message: 'Account created! Opening your dashboard with ₹500 Welcome Wallet Bonus.',
        autoLoggedIn: role === 'customer',
        user: {
          id: devUser.id,
          fullname: devUser.fullname,
          email: devUser.email,
          role: devUser.role,
          client_number: clientNumber,
          wallet_balance: 500,
        },
      }, { status: 201 })
    }

    const supabase = getSupabaseAdmin()

    // ── Duplicate check ───────────────────────────────────────────────────────
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ error: 'Email is already registered' }, { status: 409 })
    }

    // ── Hash password (bcrypt rounds=12) ──────────────────────────────────────
    const hashedPassword = await bcrypt.hash(password, 12)

    // ── Determine final role ──────────────────────────────────────────────────
    let role = 'customer'
    let isApproved = true

    if (isSafeRole && requestedRole === 'vendor') {
      role = 'vendor'
      isApproved = false
    }
    // All other public signups → customer

    // ── Insert user ───────────────────────────────────────────────────────────
    const { data: user, error: insertErr } = await supabase
      .from('users')
      .insert({
        fullname,
        email,
        phone,
        user_type,
        password: hashedPassword,
        role,
        department: null,
        is_approved: isApproved,
        status: 'active',
        email_verified,
      })
      .select('id, fullname, email, role')
      .single()

    if (insertErr) {
      console.error('[signup] insert error:', insertErr.message)
      return NextResponse.json({ error: 'Failed to create account. Please try again.' }, { status: 500 })
    }

    if (role === 'vendor' && user) {
      await supabase.from('vendors').insert({ user_id: user.id, is_approved: false })
    }

    const clientNumber = user ? `KS-CLI-${String(user.id).padStart(5, '0')}` : null
    const walletBalance = 500

    // Auto-authenticate newly created customer accounts so they land directly in /dashboard
    if (role === 'customer' && user) {
      try {
        const tokenPayload = {
          userId: user.id,
          email: user.email,
          role: user.role,
          department: null,
          pillarRole: null,
          isApproved: true,
        }
        const accessToken = await signAccessToken(tokenPayload)
        const refreshToken = await signRefreshToken(tokenPayload)

        const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

        await supabase.from('refresh_tokens').insert({
          user_id: user.id,
          token_hash: tokenHash,
          expires_at: expiresAt.toISOString(),
        })

        const cookieStore = await cookies()
        const isProduction = process.env.NODE_ENV === 'production'

        cookieStore.set('access_token', accessToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: 'lax',
          maxAge: 60 * 60, // 1 hour
          path: '/',
        })

        cookieStore.set('refresh_token', refreshToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: 'lax',
          maxAge: 7 * 24 * 60 * 60, // 7 days
          path: '/',
        })
      } catch (sessionErr) {
        logger.warn('api/auth/signup:POST', 'Auto-login cookie notice', undefined, sessionErr)
      }
    }

    const message = role === 'vendor'
      ? 'Vendor account created! You can now login.'
      : 'Account created! Opening your dashboard with ₹500 Welcome Wallet Bonus.'

    logger.info('api/auth/signup:POST', 'Account created', { userId: user?.id, role: user?.role })
    return NextResponse.json({
      message,
      autoLoggedIn: role === 'customer',
      user: {
        id: user?.id,
        fullname: user?.fullname,
        email: user?.email,
        role: user?.role,
        client_number: clientNumber,
        wallet_balance: walletBalance,
      },
    }, { status: 201 })
})
