import { createClient } from '@/lib/supabase/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { signAccessToken, signRefreshToken } from '@/lib/auth/jwt'
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const token_hash = searchParams.get('token_hash')
  const type = searchParams.get('type')
  const next = searchParams.get('next') ?? '/dashboard'

  // Resolve base URL safely from request headers
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const proto = request.headers.get('x-forwarded-proto') || 'https'
  let siteUrl = host ? `${proto}://${host}` : origin

  // In production, fallback to karyasaarthi.com if localhost detected
  if (!siteUrl || (siteUrl.includes('localhost') && process.env.NODE_ENV === 'production')) {
    siteUrl = 'https://karyasaarthi.com'
  }

  // Cross-subdomain cookie domain so auth works on both karyasaarthi.com and www.karyasaarthi.com
  const cookieDomain = host.includes('karyasaarthi.com') ? '.karyasaarthi.com' : undefined
  const isProduction = process.env.NODE_ENV === 'production'

  const supabase = await createClient()

  // 1. Handle OAuth code exchange
  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error) {
      console.error('[auth/callback] exchangeCodeForSession failed:', error)
      return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(error.message)}`, siteUrl))
    }

    if (data?.user) {
      const authUser = data.user
      const email = authUser.email?.trim().toLowerCase()

      if (email) {
        try {
          const adminDb = getSupabaseAdmin()

          // Check if user already exists in public.users table
          const { data: existingUser } = await adminDb
            .from('users')
            .select('id, email, fullname, role, department, pillar_role, is_approved, status')
            .eq('email', email)
            .maybeSingle()

          let dbUser = existingUser

          if (!dbUser) {
            // Create user record in public.users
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

              // Grant welcome bonus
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
                .catch(() => null)
            } else if (createErr) {
              console.error('[auth/callback] User creation error in public.users:', createErr)
            }
          } else {
            // Update last login & google_id if missing
            await adminDb
              .from('users')
              .update({
                google_id: authUser.id,
                email_verified: true,
                last_login: new Date().toISOString(),
              })
              .eq('id', dbUser.id)
              .catch(() => null)
          }

          if (dbUser && dbUser.status === 'active') {
            // Issue JWT session tokens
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

            // Save refresh token
            const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
            await adminDb
              .from('refresh_tokens')
              .insert({
                user_id: dbUser.id,
                token_hash: tokenHash,
                expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
              })
              .catch(() => null)

            const destination = next.startsWith('/') ? next : `/${next}`
            const response = NextResponse.redirect(new URL(destination, siteUrl))

            response.cookies.set('access_token', accessToken, {
              httpOnly: true,
              secure: isProduction,
              sameSite: 'lax',
              domain: cookieDomain,
              maxAge: 60 * 60, // 1 hour
              path: '/',
            })

            response.cookies.set('refresh_token', refreshToken, {
              httpOnly: true,
              secure: isProduction,
              sameSite: 'lax',
              domain: cookieDomain,
              maxAge: 7 * 24 * 60 * 60, // 7 days
              path: '/',
            })

            return response
          }
        } catch (dbError) {
          console.error('[auth/callback] Error syncing Google user with DB:', dbError)
        }
      }

      const destination = next.startsWith('/') ? next : `/${next}`
      return NextResponse.redirect(new URL(destination, siteUrl))
    }
  }

  // 2. Handle OTP email verification tokens
  if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type: type as any,
      token_hash,
    })
    if (!error) {
      const destination = next.startsWith('/') ? next : `/${next}`
      return NextResponse.redirect(new URL(destination, siteUrl))
    }
  }

  return NextResponse.redirect(new URL('/login?verified=true', siteUrl))
}
