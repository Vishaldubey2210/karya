import { NextRequest, NextResponse } from 'next/server'
import { redeemUserWallet } from '@/lib/wallet/walletStore'

// POST /api/wallet/redeem - Redeem wallet credits using FIFO
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      userId = '1',
      amount,
      description = 'Service Checkout Discount',
    } = body

    const numAmount = Number(amount)
    if (!numAmount || numAmount <= 0) {
      return NextResponse.json({ error: 'Valid redemption amount is required' }, { status: 400 })
    }

    const result = await redeemUserWallet({
      userId,
      amount: numAmount,
      description,
    })

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Failed to redeem wallet balance',
          summary: result.summary,
        },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `Successfully redeemed ₹${result.deductedAmount} using FIFO (oldest active credits applied first).`,
      deductedAmount: result.deductedAmount,
      summary: result.summary,
    })
  } catch (error) {
    console.error('Wallet redeem API error:', error)
    return NextResponse.json({ error: 'Server error processing wallet redemption' }, { status: 500 })
  }
}
