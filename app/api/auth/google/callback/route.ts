/**
 * GET /api/auth/google/callback
 * ──────────────────────────────
 * Pure server-side Google OAuth2 callback.
 * - Origin derived from request headers (reliable in Vercel)
 * - State = simple redirect path string
 * - Uses getSupabaseAdmin() for all DB ops (bypasses RLS)
 * - Returns HTML meta-refresh page so cookies are set before navigation
 */
import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

function getSiteOrigin(request: Request): string {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const proto = request.headers.get('x-forwarded-proto') || 'https'
  if (host) {
    const origin = `${proto}://${host}`
    if (origin.includes('localhost') && process.env.NODE_ENV === 'production') {
      return 'https://www.karyasaarthi.com'
    }
    return origin
  }
  return 'https://www.karyasaarthi.com'
}

function htmlRedirectWithCookies(
  destination: string,
  cookieList: { name: string; value: string; maxAge: number; httpOnly: boolean; secure: boolean; sameSite: 'lax'; domain?: string }[]
): NextResponse {
  const escaped = destination.replace(/"/g, '&quot;')
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0;url=${escaped}" />
  <title>Signing in to Karya Saarthi…</title>
  <style>
    body{background:#0a0a1a;color:#fff;display:flex;align-items:center;
         justify-content:center;min-height:100vh;font-family:sans-serif;margin:0}
    .dot{width:8px;height:8px;border-radius:50%;background:#3B82F6;
         animation:blink 1.2s infinite ease-in-out;margin:3px;display:inline-block}
    .dot:nth-child(2){animation-delay:.2s}.dot:nth-child(3){animation-delay:.4s}
    @keyframes blink{0%,80%,100%{opacity:.2}40%{opacity:1}}
  </style>
</head>
<body>
  <div style="text-align:center">
    <div style="display:flex;gap:4px;justify-content:center;margin-bottom:16px">
      <span class="dot"></span><span class="dot"></span><span class="dot"></span>
    </div>
    <p style="color:#94a3b8;font-size:14px">Signing you in, please wait…</p>
  </div>
  <script>setTimeout(function(){window.location.replace(${JSON.stringify(destination)})},100)</script>
</body>
</html>`

  const response = new NextResponse(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })

  for (const c of cookieList) {
    response.cookies.set(c.name, c.value, {
      httpOnly: c.httpOnly,
      secure: c.secure,
      sameSite: c.sameSite,
      maxAge: c.maxAge,
      path: '/',
      ...(c.domain ? { domain: c.domain } : {}),
    })
  }

  return response
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const stateRaw = searchParams.get('state')   // simple redirect path e.g. '/dashboard'
  const errorParam = searchParams.get('error')

  const origin = getSiteOrigin(request)
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const cookieDomain = host.includes('karyasaarthi.com') ? '.karyasaarthi.com' : undefined
  const isProduction = process.env.NODE_ENV === 'production'

  const redirectAfter = stateRaw && stateRaw.startsWith('/') ? stateRaw : '/dashboard'
  const loginUrl = `${origin}/login`

  if (errorParam) {
    console.error('[Google OAuth] Error from Google:', errorParam)
    return NextResponse.redirect(`${loginUrl}?error=google_oauth_cancelled`)
  }

  if (!code) {
    return NextResponse.redirect(`${loginUrl}?error=google_oauth_no_code`)
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    console.error('[Google OAuth Callback] MISSING ENV VARS — GOOGLE_CLIENT_ID:', !!clientId, 'GOOGLE_CLIENT_SECRET:', !!clientSecret)
    return NextResponse.redirect(`${loginUrl}?error=google_not_configured`)
  }

  // redirect_uri must exactly match what was sent in the initiation request
  const redirectUri = `${origin}/api/auth/google/callback`

  try {
    // ── 1. Exchange code for Google tokens ─────────────────────────────────
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }).toString(),
    })

    if (!tokenRes.ok) {
      const err = await tokenRes.text()
      console.error('[Google OAuth] Token exchange failed:', tokenRes.status, err)
      return NextResponse.redirect(`${loginUrl}?error=google_token_failed`)
    }

    const tokenData = await tokenRes.json() as { access_token: string }

    // ── 2. Get user profile ────────────────────────────────────────────────
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    })

    if (!profileRes.ok) {
      console.error('[Google OAuth] Profile fetch failed:', profileRes.status)
      return NextResponse.redirect(`${loginUrl}?error=google_profile_failed`)
    }

    const profile = await profileRes.json() as {
      id: string; email: string; name: string; picture?: string; verified_email?: boolean
    }

    if (!profile.email) {
      return NextResponse.redirect(`${loginUrl}?error=google_no_email`)
    }

    const email = profile.email.trim().toLowerCase()
    const fullname = profile.name || email.split('@')[0]

    // ── 3. Upsert user via admin client ────────────────────────────────────
    const adminDb = getSupabaseAdmin()

    const { data: existingUser, error: lookupErr } = await adminDb
      .from('users')
      .select('id, email, fullname, role, department, pillar_role, is_approved, status')
      .eq('email', email)
      .maybeSingle()

    if (lookupErr) {
      console.error('[Google OAuth] User lookup error:', lookupErr)
      return NextResponse.redirect(`${loginUrl}?error=google_db_error`)
    }

    let user = existingUser

    if (!user) {
      const randomPw = crypto.randomBytes(32).toString('hex')
      const hashedPassword = await bcrypt.hash(randomPw, 10)

      const { data: newUser, error: createErr } = await adminDb
        .from('users')
        .insert({
          email,
          fullname,
          password: hashedPassword,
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
        return NextResponse.redirect(`${loginUrl}?error=google_user_create_failed`)
      }
      user = newUser

      // Welcome bonus (non-blocking)
      try {
        await adminDb.from('wallet_transactions').insert({
          user_id: newUser.id,
          type: 'credit',
          amount: 500,
          description: 'Welcome Bonus — Google Sign-In',
          status: 'completed',
          created_at: new Date().toISOString(),
        })
      } catch (bonusErr) {
        console.warn('[Google OAuth] Welcome bonus insert failed:', bonusErr)
      }

    } else {
      try {
        await adminDb.from('users').update({
          google_id: profile.id,
          avatar_url: profile.picture || undefined,
          email_verified: true,
          last_login: new Date().toISOString(),
        }).eq('id', user.id)
      } catch (updErr) {
        console.warn('[Google OAuth] User update failed:', updErr)
      }
    }

    if (user.status !== 'active') {
      return NextResponse.redirect(`${loginUrl}?error=account_inactive`)
    }

    // ── 4. Issue JWT tokens ────────────────────────────────────────────────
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

    const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
    try {
      await adminDb.from('refresh_tokens').insert({
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      })
    } catch (tokenErr) {
      console.warn('[Google OAuth] Refresh token store failed:', tokenErr)
    }

    // ── 5. Role-aware redirect ─────────────────────────────────────────────
    let destination = `${origin}${redirectAfter}`
    if (user.role === 'super_admin' || (user.role === 'admin' && user.is_approved)) {
      destination = `${origin}/admin`
    } else if (user.role === 'vendor') {
      destination = `${origin}/vendor`
    }

    // ── 6. HTML meta-refresh response with cookies ─────────────────────────
    const cookieBase = { httpOnly: true, secure: isProduction, sameSite: 'lax' as const, ...(cookieDomain ? { domain: cookieDomain } : {}) }
    return htmlRedirectWithCookies(destination, [
      { name: 'access_token', value: accessToken, maxAge: 60 * 60, ...cookieBase },
      { name: 'refresh_token', value: refreshToken, maxAge: 7 * 24 * 60 * 60, ...cookieBase },
    ])

  } catch (err) {
    console.error('[Google OAuth Callback] UNEXPECTED ERROR:', err)
    return NextResponse.redirect(`${loginUrl}?error=google_internal_error&detail=${encodeURIComponent(String(err))}`)
  }
}
