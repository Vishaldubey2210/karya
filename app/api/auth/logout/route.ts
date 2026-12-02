import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyRefreshToken } from '@/lib/auth/jwt'
import { getAuthCookieDomain } from '@/lib/auth/cookies'
import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

export async function POST(request: Request) {
  const cookieStore = await cookies()

  try {
    const refreshToken = cookieStore.get('refresh_token')?.value
    if (refreshToken) {
      // Invalidate refresh token in DB safely without blocking logout if DB is slow
      const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
      const payload = await verifyRefreshToken(refreshToken)

      if (payload) {
        try {
          const supabase = await createClient()
          await supabase
            .from('refresh_tokens')
            .update({ revoked: true })
            .eq('token_hash', tokenHash)
        } catch (dbErr) {
          console.warn('DB token revocation non-fatal error:', dbErr)
        }
      }
    }
  } catch (err) {
    console.warn('Refresh token check non-fatal error during logout:', err)
  }

  // Clear all auth cookies in cookieStore
  try {
    cookieStore.delete('access_token')
    cookieStore.delete('refresh_token')
    cookieStore.delete('ks_last_activity')
    cookieStore.set('access_token', '', { maxAge: 0, path: '/', expires: new Date(0) })
    cookieStore.set('refresh_token', '', { maxAge: 0, path: '/', expires: new Date(0) })
    cookieStore.set('ks_last_activity', '', { maxAge: 0, path: '/', expires: new Date(0) })
  } catch {}

  // Explicitly attach deletion Set-Cookie headers on response object
  const res = NextResponse.json({ message: 'Logged out successfully' })
  res.cookies.delete('access_token')
  res.cookies.delete('refresh_token')
  res.cookies.delete('ks_last_activity')
  res.cookies.set('access_token', '', { maxAge: 0, path: '/', expires: new Date(0) })
  res.cookies.set('refresh_token', '', { maxAge: 0, path: '/', expires: new Date(0) })
  res.cookies.set('ks_last_activity', '', { maxAge: 0, path: '/', expires: new Date(0) })
  const domain = getAuthCookieDomain(request.headers.get('x-forwarded-host') || request.headers.get('host'))
  if (domain) {
    for (const name of ['access_token', 'refresh_token', 'ks_last_activity']) {
      res.cookies.set(name, '', {
        maxAge: 0,
        path: '/',
        expires: new Date(0),
        domain,
      })
    }
  }

  return res
}
