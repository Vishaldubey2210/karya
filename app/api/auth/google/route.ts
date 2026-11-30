/**
 * GET /api/auth/google
 * ─────────────────────
 * Initiates Google OAuth — pure server-side, no Supabase PKCE needed.
 * State = just the redirect path (simple string, no JSON encoding issues).
 */
import { NextResponse } from 'next/server'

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

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) {
    console.error('[Google OAuth] GOOGLE_CLIENT_ID env var is missing!')
    return NextResponse.json({ error: 'Google OAuth not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const redirect = searchParams.get('redirect') || '/dashboard'
  const origin = getSiteOrigin(request)

  // Simple state = just the redirect path, URL-encoded once by URLSearchParams
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origin}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
    state: redirect,
  })

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}
