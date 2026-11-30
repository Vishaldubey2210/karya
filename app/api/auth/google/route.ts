/**
 * GET /api/auth/google
 * ─────────────────────
 * Initiates Google OAuth by redirecting to Google's authorization URL.
 * Derives the callback URL from request headers (works in Vercel production).
 */
import { NextResponse } from 'next/server'

function getSiteOrigin(request: Request): string {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const proto = request.headers.get('x-forwarded-proto') || 'https'
  if (host) {
    const origin = `${proto}://${host}`
    // Never use localhost in production
    if (origin.includes('localhost') && process.env.NODE_ENV === 'production') {
      return 'https://www.karyasaarthi.com'
    }
    return origin
  }
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karyasaarthi.com'
}

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) {
    return NextResponse.json({ error: 'Google OAuth not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const redirect = searchParams.get('redirect') || '/dashboard'
  const origin = getSiteOrigin(request)

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origin}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
    state: encodeURIComponent(JSON.stringify({ redirect, origin })),
  })

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}
