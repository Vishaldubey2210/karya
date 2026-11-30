/**
 * GET /api/auth/google/callback
 * ──────────────────────────────
 * Google OAuth2 callback handler.
 * Exchanges `code` for user profile, upserts user in DB, sets JWT cookies.
 *
 * Required env:
 *   GOOGLE_CLIENT_ID
 *   GOOGLE_CLIENT_SECRET
 *   NEXT_PUBLIC_SITE_URL
 */
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import crypto from 'crypto'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const errorParam = searchParams.get('error')

  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const redirectAfter = state ? decodeURIComponent(state) : '/dashboard'

  if (errorParam) {
    return NextResponse.redirect(`${origin}/login?error=google_oauth_cancelled`)
  }

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=google_oauth_no_code`)
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/login?error=google_not_configured`)
  }

  try {
    // ── 1. Exchange code for tokens ───────────────────────────────────────
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }).toString(),
    })

    if (!tokenRes.ok) {
      const err = await tokenRes.json().catch(() => ({})) as Record<string, unknown>
      console.error('[Google OAuth] Token exchange failed:', err)
      return NextResponse.redirect(`${origin}/login?error=google_token_failed`)
    }

    const tokenData = await tokenRes.json() as { access_token: string; id_token?: string }

    // ── 2. Fetch Google user profile ──────────────────────────────────────
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })

    if (!profileRes.ok) {
      return NextResponse.redirect(`${origin}/login?error=google_profile_failed`)
    }

    const profile = await profileRes.json() as {
      id: string
      email: string
      name: string
      picture?: string
      verified_email?: boolean
    }

    if (!profile.email) {
      return NextResponse.redirect(`${origin}/login?error=google_no_email`)
    }

    const email = profile.email.trim().toLowerCase()
    const fullname = profile.name || email.split('@')[0]

    // ── 3. Upsert user in Supabase ────────────────────────────────────────
    const supabase = await createClient()

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id, email, fullname, role, department, pillar_role, is_approved, status')
      .eq('email', email)
      .maybeSingle()

    let user = existingUser

    if (!user) {
      // Create new user via Google Sign-In
      const { data: newUser, error: createErr } = await supabase
        .from('users')
        .insert({
          email,
          fullname,
          password: await generateRandomPassword(), // random unusable password
          role: 'customer',
          status: 'active',
          is_approved: true,
          email_verified: true,
          phone: null,
          google_id: profile.id,
          avatar_url: profile.picture || null,
          registration_type: 'google_oauth',
          created_at: new Date().toISOString(),
        })
        .select('id, email, fullname, role, department, pillar_role, is_approved, status')
        .single()

      if (createErr || !newUser) {
        console.error('[Google OAuth] User creation failed:', createErr)
        return NextResponse.redirect(`${origin}/login?error=google_user_create_failed`)
      }
      user = newUser

      // Grant welcome wallet bonus for new Google sign-ups
      await supabase.from('wallet_transactions').insert({
        user_id: newUser.id,
        type: 'credit',
        amount: 500,
        description: 'Welcome Bonus — Google Sign-In',
        status: 'completed',
        created_at: new Date().toISOString(),
      }).catch(() => null) // non-blocking
    } else {
      // Update google_id and avatar on existing user if not set
      await supabase
        .from('users')
        .update({
          google_id: profile.id,
          avatar_url: profile.picture || undefined,
          email_verified: true,
          last_login: new Date().toISOString(),
        })
        .eq('id', user.id)
        .catch(() => null) // non-blocking
    }

    if (user.status !== 'active') {
      return NextResponse.redirect(`${origin}/login?error=account_inactive`)
    }

    // ── 4. Issue JWT tokens ───────────────────────────────────────────────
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
    await supabase.from('refresh_tokens').insert({
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    }).catch(() => null)

    // ── 5. Set secure cookies and redirect ───────────────────────────────
    const isProduction = process.env.NODE_ENV === 'production'
    const response = NextResponse.redirect(`${origin}${redirectAfter}`)

    response.cookies.set('access_token', accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 60 * 60, // 1 hour
      path: '/',
    })

    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    })

    return response
  } catch (err) {
    console.error('[Google OAuth Callback] Error:', err)
    return NextResponse.redirect(`${origin}/login?error=google_internal_error`)
  }
}

async function generateRandomPassword(): Promise<string> {
  // Generate a bcrypt-compatible random password that is never shown to user
  const bcrypt = await import('bcryptjs')
  const random = crypto.randomBytes(32).toString('hex')
  return bcrypt.hash(random, 12)
}
