import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getCurrentUser } from '@/lib/auth/middleware'
import { isSessionInactive, SESSION_INACTIVITY_LIMIT_MS } from '@/lib/auth/jwt'
import { getAuthCookieDomain } from '@/lib/auth/cookies'

function activityCookieOptions(request: Request) {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  const domain = getAuthCookieDomain(host)
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    ...(domain ? { domain } : {}),
  }
}

export async function GET(request: Request) {
  const cookieStore = await cookies()
  const user = await getCurrentUser()

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const lastActivity = cookieStore.get('ks_last_activity')?.value
  const lastActivityAt = lastActivity === undefined
    ? (user.iat ?? 0) * 1000
    : Number(lastActivity)

  if (!Number.isFinite(lastActivityAt) || isSessionInactive(lastActivity, user.iat)) {
    return NextResponse.json({ error: 'Session expired' }, { status: 401 })
  }

  if (!lastActivity) {
    cookieStore.set('ks_last_activity', String(lastActivityAt), {
      maxAge: Math.max(0, Math.floor((SESSION_INACTIVITY_LIMIT_MS - (Date.now() - lastActivityAt)) / 1000)),
      ...activityCookieOptions(request),
    })
  }

  return NextResponse.json({ lastActivity: lastActivityAt })
}

export async function POST(request: Request) {
  const cookieStore = await cookies()
  const user = await getCurrentUser()

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const lastActivity = cookieStore.get('ks_last_activity')?.value
  if (isSessionInactive(lastActivity, user.iat)) {
    return NextResponse.json({ error: 'Session expired' }, { status: 401 })
  }

  const now = Date.now()
  cookieStore.set('ks_last_activity', String(now), {
    maxAge: 60 * 60,
    ...activityCookieOptions(request),
  })

  return NextResponse.json({ lastActivity: now })
}
