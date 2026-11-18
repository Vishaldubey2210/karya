import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { createClient } from '@/lib/supabase/server'
import { isLocalDevStoreEnabled, devFindUserById } from '@/lib/dev-local-store'

export async function GET() {
  const tokenUser = await getCurrentUser()

  if (!tokenUser) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  if (isLocalDevStoreEnabled()) {
    const devUser = devFindUserById(tokenUser.userId)
    if (!devUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    const { password: _pw, ...safeUser } = devUser
    return NextResponse.json({
      ...safeUser,
      client_number: `KS-CLI-${String(devUser.id).padStart(5, '0')}`,
      wallet_balance: 500,
    })
  }

  // Fetch fresh user data from DB
  const supabase = await createClient()
  const { data: user } = await supabase
    .from('users')
    .select('id, fullname, email, phone, role, department, pillar_role, is_approved, avatar_url, user_type, status, created_at')
    .eq('id', tokenUser.userId)
    .single()

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }

  return NextResponse.json({
    ...user,
    client_number: `KS-CLI-${String(user.id).padStart(5, '0')}`,
    wallet_balance: 500,
  })
}
