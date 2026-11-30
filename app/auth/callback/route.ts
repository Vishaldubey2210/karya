import { createClient } from '@/lib/supabase/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

function buildSiteUrl(request: Request): string {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const proto = request.headers.get('x-forwarded-proto') || 'https'
  const { origin } = new URL(request.url)
  let siteUrl = host ? `${proto}://${host}` : origin
  // In production, never use localhost
  if (siteUrl.includes('localhost') && process.env.NODE_ENV === 'production') {
    siteUrl = 'https://www.karyasaarthi.com'
  }
  return siteUrl
}

/** 
 * Returns an HTML page that:
 * 1. Sets cookies in the response headers (reliable across all browsers)
 * 2. Meta-refreshes to the destination so cookies are flushed before navigation
 */
function htmlRedirectWithCookies(
  destination: string,
  cookies: { name: string; value: string; options: Record<string, unknown> }[],
  cookieStrings: string[]
): NextResponse {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0;url=${destination}" />
  <title>Signing in...</title>
  <style>
    body { background: #0a0a0a; color: #fff; display: flex; align-items: center;
           justify-content: center; min-height: 100vh; font-family: sans-serif; }
  </style>
</head>
<body>
  <p>Signing you in, please wait…</p>
  <script>window.location.replace(${JSON.stringify(destination)})</script>
</body>
</html>`

  const response = new NextResponse(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  })

  for (const c of cookies) {
    response.cookies.set(c.name, c.value, c.options as any)
  }

  return response
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const next = searchParams.get('next') ?? '/dashboard'

  const siteUrl = buildSiteUrl(request)
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const cookieDomain = host.includes('karyasaarthi.com') ? '.karyasaarthi.com' : undefined
  const isProduction = process.env.NODE_ENV === 'production'

  const destination = next.startsWith('/') ? `${siteUrl}${next}` : `${siteUrl}/${next}`
  const loginUrl = `${siteUrl}/login`

  // ── 1. Handle OAuth code exchange ──────────────────────────────────────────
  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error) {
      console.error('[auth/callback] exchangeCodeForSession failed:', error.message)
      return NextResponse.redirect(`${loginUrl}?error=${encodeURIComponent(error.message)}`)
    }

    if (data?.user) {
      const authUser = data.user
      const email = authUser.email?.trim().toLowerCase()

      if (email) {
        try {
          const adminDb = getSupabaseAdmin()

          // Upsert user in public.users
          const { data: existingUser } = await adminDb
            .from('users')
            .select('id, email, fullname, role, department, pillar_role, is_approved, status')
            .eq('email', email)
            .maybeSingle()

          let dbUser = existingUser

          if (!dbUser) {
            const fullName =
              authUser.user_metadata?.full_name ||
              authUser.user_metadata?.name ||
              authUser.user_metadata?.user_name ||
              email.split('@')[0]
            const avatarUrl = authUser.user_metadata?.avatar_url || authUser.user_metadata?.picture || null
            const randomPw = crypto.randomBytes(32).toString('hex')
            const hashedPassword = await bcrypt.hash(randomPw, 10)

            const { data: newUser, error: createErr } = await adminDb
              .from('users')
              .insert({
                email,
                fullname: fullName,
                password: hashedPassword,
                role: 'customer',
                status: 'active',
                is_approved: true,
                email_verified: true,
                google_id: authUser.id,
                avatar_url: avatarUrl,
                registration_type: 'google_oauth',
                created_at: new Date().toISOString(),
              })
              .select('id, email, fullname, role, department, pillar_role, is_approved, status')
              .single()

            if (!createErr && newUser) {
              dbUser = newUser
              // Welcome bonus
              try {
                await adminDb
                  .from('wallet_transactions')
                  .insert({
                    user_id: newUser.id,
                    type: 'credit',
                    amount: 500,
                    description: 'Welcome Bonus — Google Sign-In',
                    status: 'completed',
                    created_at: new Date().toISOString(),
                  })
              } catch (bonusErr) {
                console.warn('[auth/callback] Bonus error:', bonusErr)
              }
            } else if (createErr) {
              console.error('[auth/callback] User insert error:', createErr)
            }
          } else {
            // Update google_id and last login
            try {
              await adminDb
                .from('users')
                .update({
                  google_id: authUser.id,
                  email_verified: true,
                  last_login: new Date().toISOString(),
                })
                .eq('id', dbUser.id)
            } catch (updErr) {
              console.warn('[auth/callback] User update error:', updErr)
            }
          }

          if (dbUser && dbUser.status === 'active') {
            const tokenPayload = {
              userId: dbUser.id,
              email: dbUser.email,
              role: dbUser.role,
              department: dbUser.department || null,
              pillarRole: dbUser.pillar_role || null,
              isApproved: dbUser.is_approved || false,
            }

            const accessToken = await signAccessToken(tokenPayload)
            const refreshToken = await signRefreshToken(tokenPayload)

            // Store hashed refresh token
            const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
            try {
              await adminDb
                .from('refresh_tokens')
                .insert({
                  user_id: dbUser.id,
                  token_hash: tokenHash,
                  expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                })
            } catch (tokenErr) {
              console.warn('[auth/callback] Refresh token error:', tokenErr)
            }

            const cookieOpts = {
              httpOnly: true,
              secure: isProduction,
              sameSite: 'lax' as const,
              ...(cookieDomain ? { domain: cookieDomain } : {}),
              path: '/',
            }

            // Determine redirect target based on role
            let redirectDest = destination
            if (dbUser.role === 'super_admin' || (dbUser.role === 'admin' && dbUser.is_approved)) {
              redirectDest = `${siteUrl}/admin`
            } else if (dbUser.role === 'vendor') {
              redirectDest = `${siteUrl}/vendor`
            }

            // Use HTML meta-refresh so cookies are guaranteed to be set before browser navigates
            return htmlRedirectWithCookies(redirectDest, [
              {
                name: 'access_token',
                value: accessToken,
                options: { ...cookieOpts, maxAge: 60 * 60 },
              },
              {
                name: 'refresh_token',
                value: refreshToken,
                options: { ...cookieOpts, maxAge: 7 * 24 * 60 * 60 },
              },
            ], [])
          }
        } catch (dbError) {
          console.error('[auth/callback] DB sync error:', dbError)
        }
      }

      // If dbUser not found or status not active, still redirect to dashboard
      return NextResponse.redirect(destination)
    }
  }

  // ── 2. Handle magic-link / email OTP verification ──────────────────────────
  if (token_hash && type) {
    const supabase = await createClient()
    const { error } = await supabase.auth.verifyOtp({
      type: type as any,
      token_hash,
    })
    if (!error) {
      return NextResponse.redirect(destination)
    }
  }

  return NextResponse.redirect(`${loginUrl}?verified=true`)
}
