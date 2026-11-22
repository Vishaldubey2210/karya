import fs from 'fs'
import os from 'os'
import path from 'path'
import {
  WalletRewardCredit,
  WalletTransaction,
  WalletSummary,
  computeOneYearExpiry,
  enforceAutoExpiration,
  buildWalletSummary,
  redeemWalletFIFO,
} from './referralWallet'
import { isDatabaseConfigured, createClient } from '@/lib/supabase/server'

interface WalletStoreData {
  credits: WalletRewardCredit[]
  transactions: WalletTransaction[]
}

const WALLET_STORE_PATH = path.join(os.tmpdir(), 'karyasaarthi-wallet-store.json')

/**
 * Generates initial demo rewards to ensure the UI immediately demonstrates:
 * 1. Active ₹500 reward (valid for 1 year)
 * 2. Expiring soon ₹500 reward (< 30 days left) with warning badge
 * 3. Expired ₹500 reward with "Expired (1-Year Validity Ended)"
 * 4. Used ₹500 reward that was redeemed on a past service
 */
function getInitialSeedData(defaultUserId: string | number = '1'): WalletStoreData {
  const now = new Date()

  // 1. Fresh active reward earned today (valid for 1 full year)
  const credit1Earned = new Date(now)
  const credit1Expires = computeOneYearExpiry(credit1Earned)

  // 2. Active reward earned 11 months ago (expires in ~22 days -> < 30 days warning!)
  const credit2Earned = new Date(now)
  credit2Earned.setMonth(credit2Earned.getMonth() - 11)
  credit2Earned.setDate(credit2Earned.getDate() - 8)
  const credit2Expires = computeOneYearExpiry(credit2Earned)

  // 3. Past reward earned 14 months ago -> Expired
  const credit3Earned = new Date(now)
  credit3Earned.setFullYear(credit3Earned.getFullYear() - 1)
  credit3Earned.setMonth(credit3Earned.getMonth() - 2)
  const credit3Expires = computeOneYearExpiry(credit3Earned)

  // 4. Used reward earned 6 months ago, already redeemed on Next.js Project
  const credit4Earned = new Date(now)
  credit4Earned.setMonth(credit4Earned.getMonth() - 6)
  const credit4Expires = computeOneYearExpiry(credit4Earned)

  const credits: WalletRewardCredit[] = [
    {
      id: 'rwd-101',
      userId: defaultUserId,
      userEmail: 'damini@karyasaarthi.com',
      referralCode: 'KS-DAMINI-500',
      referredUserName: 'Pooja Sharma',
      amount: 500,
      remainingAmount: 500,
      earnedAt: credit1Earned.toISOString(),
      expiresAt: credit1Expires,
      status: 'active',
      description: 'Referral reward for Pooja Sharma (Web Development Project)',
    },
    {
      id: 'rwd-102',
      userId: defaultUserId,
      userEmail: 'damini@karyasaarthi.com',
      referralCode: 'KS-DAMINI-500',
      referredUserName: 'Aman Verma',
      amount: 500,
      remainingAmount: 500,
      earnedAt: credit2Earned.toISOString(),
      expiresAt: credit2Expires,
      status: 'active',
      description: 'Referral reward for Aman Verma (Thesis Guidance)',
    },
    {
      id: 'rwd-103',
      userId: defaultUserId,
      userEmail: 'damini@karyasaarthi.com',
      referralCode: 'KS-DAMINI-500',
      referredUserName: 'Kunal Mehta',
      amount: 500,
      remainingAmount: 0,
      earnedAt: credit3Earned.toISOString(),
      expiresAt: credit3Expires,
      status: 'expired',
      description: 'Referral reward for Kunal Mehta (E-Commerce App)',
    },
    {
      id: 'rwd-104',
      userId: defaultUserId,
      userEmail: 'damini@karyasaarthi.com',
      referralCode: 'KS-DAMINI-500',
      referredUserName: 'Simran Kaur',
      amount: 500,
      remainingAmount: 0,
      earnedAt: credit4Earned.toISOString(),
      expiresAt: credit4Expires,
      status: 'used',
      description: 'Referral reward for Simran Kaur (IoT Cloud Dashboard)',
    },
  ]

  const transactions: WalletTransaction[] = [
    {
      id: 'txn-seed-1',
      userId: defaultUserId,
      type: 'credit',
      amount: 500,
      description: 'Referral Reward Credited: Pooja Sharma',
      creditId: 'rwd-101',
      createdAt: credit1Earned.toISOString(),
    },
    {
      id: 'txn-seed-2',
      userId: defaultUserId,
      type: 'credit',
      amount: 500,
      description: 'Referral Reward Credited: Aman Verma',
      creditId: 'rwd-102',
      createdAt: credit2Earned.toISOString(),
    },
    {
      id: 'txn-seed-3',
      userId: defaultUserId,
      type: 'credit',
      amount: 500,
      description: 'Referral Reward Credited: Kunal Mehta',
      creditId: 'rwd-103',
      createdAt: credit3Earned.toISOString(),
    },
    {
      id: 'txn-seed-4',
      userId: defaultUserId,
      type: 'expired',
      amount: 500,
      description: 'Expired (1-Year Validity Ended) - ₹500 from referral reward',
      creditId: 'rwd-103',
      createdAt: credit3Expires,
    },
    {
      id: 'txn-seed-5',
      userId: defaultUserId,
      type: 'credit',
      amount: 500,
      description: 'Referral Reward Credited: Simran Kaur',
      creditId: 'rwd-104',
      createdAt: credit4Earned.toISOString(),
    },
    {
      id: 'txn-seed-6',
      userId: defaultUserId,
      type: 'debit',
      amount: 500,
      description: 'Redeemed on purchase: Cloud Dashboard Sprint (FIFO from reward #rwd-104)',
      creditId: 'rwd-104',
      createdAt: new Date(credit4Earned.getTime() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    },
  ]

  return { credits, transactions }
}

function readLocalWalletStore(): WalletStoreData {
  try {
    if (fs.existsSync(WALLET_STORE_PATH)) {
      const data = JSON.parse(fs.readFileSync(WALLET_STORE_PATH, 'utf8'))
      if (Array.isArray(data.credits)) {
        return data
      }
    }
  } catch (err) {
    console.warn('Notice reading local wallet store:', err)
  }

  const initial = getInitialSeedData()
  writeLocalWalletStore(initial)
  return initial
}

function writeLocalWalletStore(data: WalletStoreData): void {
  try {
    fs.writeFileSync(WALLET_STORE_PATH, JSON.stringify(data, null, 2), 'utf8')
  } catch (err) {
    console.warn('Notice writing local wallet store:', err)
  }
}

/**
 * Retrieves wallet summary for a user, enforcing auto-expiration.
 */
export async function getUserWalletSummary(userId: string | number = '1'): Promise<WalletSummary> {
  const normalizedId = String(userId)
  const store = readLocalWalletStore()

  // Filter for this user
  let userCredits = store.credits.filter((c) => String(c.userId) === normalizedId)
  let userTxns = store.transactions.filter((t) => String(t.userId) === normalizedId)

  // If user has no records, give default seed under their ID
  if (userCredits.length === 0) {
    const fresh = getInitialSeedData(normalizedId)
    store.credits.push(...fresh.credits)
    store.transactions.push(...fresh.transactions)
    writeLocalWalletStore(store)
    userCredits = fresh.credits
    userTxns = fresh.transactions
  }

  // Enforce auto-expiration check
  const now = new Date()
  const { updatedCredits, newExpiredTransactions, hasExpiredChanges } = enforceAutoExpiration(userCredits, now)

  if (hasExpiredChanges) {
    // Update master store
    const otherCredits = store.credits.filter((c) => String(c.userId) !== normalizedId)
    store.credits = [...otherCredits, ...updatedCredits]
    store.transactions.push(...newExpiredTransactions)
    writeLocalWalletStore(store)

    userCredits = updatedCredits
    userTxns = [...userTxns, ...newExpiredTransactions]
  }

  return buildWalletSummary(userCredits, userTxns, now)
}

/**
 * Credits a new ₹500 referral reward with 1-year validity.
 */
export async function creditReferralReward(params: {
  userId: string | number
  userEmail?: string
  referralCode?: string
  referredUserName: string
  amount?: number
  description?: string
}): Promise<{ credit: WalletRewardCredit; summary: WalletSummary }> {
  const store = readLocalWalletStore()
  const now = new Date()
  const amount = params.amount || 500
  const earnedAt = now.toISOString()
  const expiresAt = computeOneYearExpiry(now)
  const creditId = `rwd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`

  const newCredit: WalletRewardCredit = {
    id: creditId,
    userId: String(params.userId),
    userEmail: params.userEmail,
    referralCode: params.referralCode,
    referredUserName: params.referredUserName,
    amount,
    remainingAmount: amount,
    earnedAt,
    expiresAt,
    status: 'active',
    description: params.description || `Referral reward for ${params.referredUserName}`,
  }

  const newTxn: WalletTransaction = {
    id: `txn-crd-${creditId}`,
    userId: String(params.userId),
    type: 'credit',
    amount,
    description: `Referral Reward Credited: ${params.referredUserName}`,
    creditId,
    createdAt: earnedAt,
  }

  store.credits.push(newCredit)
  store.transactions.push(newTxn)
  writeLocalWalletStore(store)

  const summary = await getUserWalletSummary(params.userId)
  return { credit: newCredit, summary }
}

/**
 * Redeems wallet credits on checkout using FIFO.
 */
export async function redeemUserWallet(params: {
  userId: string | number
  amount: number
  description: string
}): Promise<{
  success: boolean
  deductedAmount: number
  summary: WalletSummary
  error?: string
}> {
  const store = readLocalWalletStore()
  const normalizedId = String(params.userId)
  const userCredits = store.credits.filter((c) => String(c.userId) === normalizedId)

  const now = new Date()
  const result = redeemWalletFIFO(userCredits, params.amount, params.description, now)

  if (!result.success) {
    const summary = await getUserWalletSummary(params.userId)
    return {
      success: false,
      deductedAmount: 0,
      summary,
      error: result.error,
    }
  }

  // Update store with modified credits and new debit/expired transactions
  const otherCredits = store.credits.filter((c) => String(c.userId) !== normalizedId)
  store.credits = [...otherCredits, ...result.updatedCredits]
  store.transactions.push(...result.generatedTransactions)
  writeLocalWalletStore(store)

  const summary = await getUserWalletSummary(params.userId)
  return {
    success: true,
    deductedAmount: result.deductedAmount,
    summary,
  }
}

/**
 * Scans all credits across all users and expires any overdue rewards.
 * Perfect for a scheduled cron job.
 */
export async function runGlobalWalletExpirationJob(): Promise<{
  scannedCount: number
  expiredCount: number
  totalExpiredAmount: number
}> {
  const store = readLocalWalletStore()
  const now = new Date()
  const { updatedCredits, newExpiredTransactions, hasExpiredChanges } = enforceAutoExpiration(store.credits, now)

  let totalExpiredAmount = 0
  newExpiredTransactions.forEach((t) => {
    totalExpiredAmount += t.amount
  })

  if (hasExpiredChanges) {
    store.credits = updatedCredits
    store.transactions.push(...newExpiredTransactions)
    writeLocalWalletStore(store)
  }

  return {
    scannedCount: store.credits.length,
    expiredCount: newExpiredTransactions.length,
    totalExpiredAmount,
  }
}
