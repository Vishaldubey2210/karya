/**
 * Karya Saarthi Refer & Earn Wallet System
 * Handles 1-year reward validity, FIFO redemption, and auto-expiration.
 */

export interface WalletRewardCredit {
  id: string
  userId: string | number
  userEmail?: string
  referralCode?: string
  referredUserName?: string
  amount: number // Standard referral reward: 500
  remainingAmount: number // Amount remaining to be spent
  earnedAt: string // ISO timestamp of credit
  expiresAt: string // Exact date + 1 year at 23:59:59 (ISO string)
  status: 'active' | 'used' | 'expired'
  description?: string
}

export interface WalletTransaction {
  id: string
  userId: string | number
  type: 'credit' | 'debit' | 'expired'
  amount: number
  description: string
  creditId?: string
  createdAt: string
}

export interface WalletSummary {
  activeBalance: number
  totalEarned: number
  totalRedeemed: number
  totalExpired: number
  activeCreditsCount: number
  expiringSoonCreditsCount: number // Credits expiring in <= 30 days
  credits: WalletRewardCreditView[]
  transactions: WalletTransaction[]
}

export interface WalletRewardCreditView extends WalletRewardCredit {
  daysRemaining: number
  isExpiringSoon: boolean // <= 30 days
  formattedEarnedAt: string
  formattedExpiresAt: string
}

/**
 * Calculates 1-year expiration timestamp:
 * Exactly date + 1 year at 23:59:59.999 so it expires right at 12:00:00 AM midnight next day.
 * E.g., earned on Nov 23, 2026 -> valid until Nov 23, 2027 11:59:59 PM, expires Nov 24, 2027 12:00:00 AM.
 */
export function computeOneYearExpiry(earnedDate: Date = new Date()): string {
  const d = new Date(earnedDate)
  d.setFullYear(d.getFullYear() + 1)
  d.setHours(23, 59, 59, 999)
  return d.toISOString()
}

/**
 * Calculates days remaining until expiration.
 * Negative number indicates already expired.
 */
export function calculateDaysRemaining(expiresAtIso: string, referenceDate: Date = new Date()): number {
  const target = new Date(expiresAtIso).getTime()
  const now = referenceDate.getTime()
  const diffMs = target - now
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

/**
 * Formats date into readable string: e.g. "23 Nov 2026"
 */
export function formatWalletDate(dateIso: string): string {
  try {
    const d = new Date(dateIso)
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateIso
  }
}

/**
 * Formats date and time: e.g. "23 Nov 2027, 11:59 PM"
 */
export function formatWalletDateTime(dateIso: string): string {
  try {
    const d = new Date(dateIso)
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  } catch {
    return dateIso
  }
}

/**
 * Enforces automatic expiration on a list of credits.
 * Any credit where currentDate > expiresAt and status === 'active'
 * is marked 'expired', and a corresponding expiration transaction is generated.
 */
export function enforceAutoExpiration(
  credits: WalletRewardCredit[],
  now: Date = new Date()
): {
  updatedCredits: WalletRewardCredit[]
  newExpiredTransactions: WalletTransaction[]
  hasExpiredChanges: boolean
} {
  let hasExpiredChanges = false
  const newExpiredTransactions: WalletTransaction[] = []
  const nowTime = now.getTime()

  const updatedCredits = credits.map((credit) => {
    const expiryTime = new Date(credit.expiresAt).getTime()
    if (credit.status === 'active' && nowTime > expiryTime) {
      hasExpiredChanges = true
      const expiredAmount = credit.remainingAmount

      newExpiredTransactions.push({
        id: `txn-exp-${credit.id}-${Date.now()}`,
        userId: credit.userId,
        type: 'expired',
        amount: expiredAmount,
        description: `Expired (1-Year Validity Ended) - ₹${expiredAmount} from referral reward`,
        creditId: credit.id,
        createdAt: now.toISOString(),
      })

      return {
        ...credit,
        status: 'expired' as const,
        remainingAmount: 0,
      }
    }
    return credit
  })

  return { updatedCredits, newExpiredTransactions, hasExpiredChanges }
}

/**
 * Dynamically computes user's wallet summary, active balance,
 * and view breakdown with warnings.
 */
export function buildWalletSummary(
  credits: WalletRewardCredit[],
  transactions: WalletTransaction[] = [],
  now: Date = new Date()
): WalletSummary {
  // First ensure any overdue credits are evaluated as expired
  const { updatedCredits } = enforceAutoExpiration(credits, now)

  let activeBalance = 0
  let totalEarned = 0
  let totalRedeemed = 0
  let totalExpired = 0
  let activeCreditsCount = 0
  let expiringSoonCreditsCount = 0

  const creditViews: WalletRewardCreditView[] = updatedCredits.map((c) => {
    totalEarned += c.amount

    if (c.status === 'active') {
      activeBalance += c.remainingAmount
      totalRedeemed += c.amount - c.remainingAmount
      activeCreditsCount++
    } else if (c.status === 'used') {
      totalRedeemed += c.amount
    } else if (c.status === 'expired') {
      totalExpired += c.amount - (c.amount - c.remainingAmount)
      totalRedeemed += c.amount - c.remainingAmount
    }

    const daysRemaining = calculateDaysRemaining(c.expiresAt, now)
    const isExpiringSoon = c.status === 'active' && daysRemaining <= 30 && daysRemaining >= 0

    if (isExpiringSoon) {
      expiringSoonCreditsCount++
    }

    return {
      ...c,
      daysRemaining: Math.max(0, daysRemaining),
      isExpiringSoon,
      formattedEarnedAt: formatWalletDate(c.earnedAt),
      formattedExpiresAt: formatWalletDateTime(c.expiresAt),
    }
  })

  return {
    activeBalance,
    totalEarned,
    totalRedeemed,
    totalExpired,
    activeCreditsCount,
    expiringSoonCreditsCount,
    credits: creditViews,
    transactions,
  }
}

/**
 * Checkout Redemption Logic: FIFO (First-In, First-Out)
 * Deducts funds from the oldest active reward credits first (earliest expiresAt date)
 * so rewards nearing expiration are utilized before newer ones.
 *
 * @param credits Array of current user reward credits
 * @param amountToRedeem Requested discount amount in INR
 * @param purchaseDescription Reason / Order reference
 * @param now Reference timestamp
 */
export function redeemWalletFIFO(
  credits: WalletRewardCredit[],
  amountToRedeem: number,
  purchaseDescription: string = 'Service Checkout Discount',
  now: Date = new Date()
): {
  success: boolean
  deductedAmount: number
  updatedCredits: WalletRewardCredit[]
  generatedTransactions: WalletTransaction[]
  error?: string
} {
  if (amountToRedeem <= 0) {
    return {
      success: false,
      deductedAmount: 0,
      updatedCredits: credits,
      generatedTransactions: [],
      error: 'Redemption amount must be greater than 0',
    }
  }

  // First enforce auto expiration
  const { updatedCredits: currentCredits, newExpiredTransactions } = enforceAutoExpiration(credits, now)

  // Find all active credits and sort by expiresAt ASC (earliest expiration first = FIFO)
  const activeCredits = currentCredits
    .filter((c) => c.status === 'active' && c.remainingAmount > 0)
    .sort((a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime())

  const totalAvailable = activeCredits.reduce((sum, c) => sum + c.remainingAmount, 0)

  if (totalAvailable <= 0) {
    return {
      success: false,
      deductedAmount: 0,
      updatedCredits: currentCredits,
      generatedTransactions: newExpiredTransactions,
      error: 'No active wallet balance available.',
    }
  }

  const actualDeductTarget = Math.min(amountToRedeem, totalAvailable)
  let needed = actualDeductTarget
  const generatedTransactions: WalletTransaction[] = [...newExpiredTransactions]

  const modifiedCreditsMap = new Map<string, WalletRewardCredit>()

  for (const credit of activeCredits) {
    if (needed <= 0) break

    const deductFromThis = Math.min(needed, credit.remainingAmount)
    const newRemaining = credit.remainingAmount - deductFromThis
    const newStatus = newRemaining === 0 ? ('used' as const) : ('active' as const)

    modifiedCreditsMap.set(credit.id, {
      ...credit,
      remainingAmount: newRemaining,
      status: newStatus,
    })

    generatedTransactions.push({
      id: `txn-deb-${credit.id}-${Date.now()}`,
      userId: credit.userId,
      type: 'debit',
      amount: deductFromThis,
      description: `Redeemed on purchase: ${purchaseDescription} (FIFO from reward #${credit.id.slice(-4)})`,
      creditId: credit.id,
      createdAt: now.toISOString(),
    })

    needed -= deductFromThis
  }

  // Reassemble credits list preserving order
  const finalCredits = currentCredits.map((c) => {
    if (modifiedCreditsMap.has(c.id)) {
      return modifiedCreditsMap.get(c.id)!
    }
    return c
  })

  return {
    success: true,
    deductedAmount: actualDeductTarget,
    updatedCredits: finalCredits,
    generatedTransactions,
  }
}
