import { NextResponse } from 'next/server'
import { runGlobalWalletExpirationJob } from '@/lib/wallet/walletStore'

// GET /api/cron/wallet-expiry - Triggered periodically to auto-expire rewards past 1-year validity
export async function GET() {
  try {
    const result = await runGlobalWalletExpirationJob()

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      ...result,
      message: `Global wallet expiration check complete. Expired ${result.expiredCount} reward(s) totalling ₹${result.totalExpiredAmount}.`,
    })
  } catch (error) {
    console.error('Wallet expiry cron error:', error)
    return NextResponse.json({ error: 'Failed to run wallet expiration job' }, { status: 500 })
  }
}
