import { NextRequest, NextResponse } from 'next/server'
import { getUserWalletSummary, creditReferralReward } from '@/lib/wallet/walletStore'

// GET /api/wallet - Get user's active wallet balance, 1-year reward breakdown, and expiry warnings
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId') || '1'

    const summary = await getUserWalletSummary(userId)

    return NextResponse.json({
      success: true,
      summary,
    })
  } catch (error) {
    console.error('Wallet GET API error:', error)
    return NextResponse.json({ error: 'Failed to retrieve wallet summary' }, { status: 500 })
  }
}

// POST /api/wallet - Credit a new ₹500 referral reward with 1-year validity
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      userId = '1',
      userEmail,
      referralCode,
      referredUserName,
      amount = 500,
      description,
    } = body

    if (!referredUserName) {
      return NextResponse.json({ error: 'Referred user name is required' }, { status: 400 })
    }

    const { credit, summary } = await creditReferralReward({
      userId,
      userEmail,
      referralCode,
      referredUserName,
      amount,
      description,
    })

    return NextResponse.json({
      success: true,
      message: `₹${amount} referral reward credited successfully with 1-year validity!`,
      credit,
      summary,
    })
  } catch (error) {
    console.error('Wallet credit POST API error:', error)
    return NextResponse.json({ error: 'Failed to credit wallet reward' }, { status: 500 })
  }
}
