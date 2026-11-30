/**
 * POST /api/auth/google
 * ─────────────────────
 * Initiates Google OAuth by redirecting to Google's authorization URL.
 * Uses GOOGLE_CLIENT_ID from env.
 */
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) {
    return NextResponse.json({ error: 'Google OAuth not configured' }, { status: 503 })
  }

  const { searchParams } = new URL(request.url)
  const redirect = searchParams.get('redirect') || '/dashboard'
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origin}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'consent',
    state: encodeURIComponent(redirect),
  })

  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
}
