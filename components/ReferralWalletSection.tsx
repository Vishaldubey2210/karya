'use client'

import React, { useState, useEffect } from 'react'
import {
  Wallet,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Info,
  ShieldCheck,
  Gift,
} from 'lucide-react'
import { WalletSummary, WalletRewardCreditView } from '@/lib/wallet/referralWallet'

interface ReferralWalletSectionProps {
  userId?: string | number
  showActions?: boolean
  className?: string
}

export default function ReferralWalletSection({
  userId = '1',
  showActions = true,
  className = '',
}: ReferralWalletSectionProps) {
  const [summary, setSummary] = useState<WalletSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'active' | 'expiring' | 'used' | 'expired'>('all')
  const [actionLoading, setActionLoading] = useState(false)
  const [actionMessage, setActionMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  const fetchWallet = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/wallet?userId=${userId}`)
      const data = await res.json()
      if (data.success && data.summary) {
        setSummary(data.summary)
      }
    } catch (err) {
      console.warn('Failed to fetch wallet summary:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWallet()
  }, [userId])

  const handleSimulateCredit = async () => {
    setActionLoading(true)
    setActionMessage(null)
    try {
      const friends = ['Dr. Aarti Saxena', 'Vikramaditya Rao', 'Meera Nambiar', 'Siddharth Sen']
      const randomFriend = friends[Math.floor(Math.random() * friends.length)]

      const res = await fetch('/api/wallet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          referredUserName: randomFriend,
          amount: 500,
          description: `Referral reward for ${randomFriend}'s project booking`,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setActionMessage({
          text: `🎉 ₹500 reward credited! Valid for 1 year until next year 11:59:59 PM.`,
          type: 'success',
        })
        setSummary(data.summary)
      } else {
        setActionMessage({ text: data.error || 'Failed to credit reward', type: 'error' })
      }
    } catch {
      setActionMessage({ text: 'Error simulating credit', type: 'error' })
    } finally {
      setActionLoading(false)
    }
  }

  const handleSimulateRedeem = async (amount: number = 500) => {
    setActionLoading(true)
    setActionMessage(null)
    try {
      const res = await fetch('/api/wallet/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          amount,
          description: 'Software & Consulting Project Checkout Discount',
        }),
      })

      const data = await res.json()
      if (data.success) {
        setActionMessage({
          text: `✓ ₹${data.deductedAmount} redeemed using FIFO! Oldest expiring reward was deducted first.`,
          type: 'success',
        })
        setSummary(data.summary)
      } else {
        setActionMessage({ text: data.error || 'Failed to redeem wallet balance', type: 'error' })
      }
    } catch {
      setActionMessage({ text: 'Error simulating redemption', type: 'error' })
    } finally {
      setActionLoading(false)
    }
  }

  const filteredCredits = (summary?.credits || []).filter((credit) => {
    if (filter === 'all') return true
    if (filter === 'active') return credit.status === 'active'
    if (filter === 'expiring') return credit.status === 'active' && credit.isExpiringSoon
    if (filter === 'used') return credit.status === 'used'
    if (filter === 'expired') return credit.status === 'expired'
    return true
  })

  return (
    <div className={`space-y-6 ${className}`}>
      {/* ── Active Balance & Expiry Alert Banner ─────────────────────── */}
      <div className="bg-gradient-to-br from-[#0B2545] via-[#103058] to-[#0A1628] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-700/80">
        {/* Ambient background decoration */}
        <div
          aria-hidden="true"
          className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-[#159B83]/20 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Active Balance Details */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-extrabold text-xs uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Active Referral Wallet
              </span>
              <span className="text-xs text-slate-300 font-medium bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
                1-Year Reward Validity (FIFO Applied)
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-medium">Available Balance for Platform Redemptions</p>
            <div className="flex items-baseline gap-3 mt-1 mb-2">
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-mono">
                ₹{loading ? '...' : (summary?.activeBalance || 0).toLocaleString('en-IN')}
              </h2>
              <span className="text-xs sm:text-sm text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800">
                {summary?.activeCreditsCount || 0} Active ₹500 Credit(s)
              </span>
            </div>

            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              * Non-withdrawable service credits. Usable on any Karya Saarthi project, web development, research guidance, or craft item.
            </p>
          </div>

          {/* Right: Quick KPI Mini Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Total Earned</span>
              <span className="text-lg font-black text-white font-mono">
                ₹{(summary?.totalEarned || 0).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Redeemed</span>
              <span className="text-lg font-black text-teal-400 font-mono">
                ₹{(summary?.totalRedeemed || 0).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Expired (Past 1-Yr)</span>
              <span className="text-lg font-black text-rose-400 font-mono">
                ₹{(summary?.totalExpired || 0).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* ── Prominent 30-Day Expiry Warning Banner (If Any Credit Expiring) ── */}
        {(summary?.expiringSoonCreditsCount || 0) > 0 && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-200 flex items-start gap-3 relative z-10 backdrop-blur-xs">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs leading-relaxed">
              <strong className="text-amber-300 font-bold block text-sm mb-0.5">
                Action Recommended: {summary?.expiringSoonCreditsCount} Reward(s) Expiring Soon!
              </strong>
              <span>
                You have active referral rewards nearing their 1-year validity limit (&lt; 30 days remaining). When you book any service, our <strong>FIFO algorithm automatically uses your earliest expiring reward first</strong> so your rewards never go unused!
              </span>
            </div>
          </div>
        )}

        {/* Action message result */}
        {actionMessage && (
          <div
            className={`mt-4 p-3.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 ${
              actionMessage.type === 'success'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                : 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
            }`}
          >
            <span>{actionMessage.text}</span>
            <button
              type="button"
              onClick={() => setActionMessage(null)}
              className="text-slate-400 hover:text-white text-sm cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Interactive Simulation Controls (For Admin / Testing Demo) */}
        {showActions && (
          <div className="mt-6 pt-5 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-400 font-medium flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-teal-400" />
              <span>Simulate Referral &amp; FIFO Redemption (Instant 1-Year Validity):</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={actionLoading}
                onClick={handleSimulateCredit}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all cursor-pointer shadow-xs disabled:opacity-50 flex items-center gap-1.5"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>+ Credit ₹500 Reward</span>
              </button>

              <button
                type="button"
                disabled={actionLoading || (summary?.activeBalance || 0) <= 0}
                onClick={() => handleSimulateRedeem(500)}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold transition-all cursor-pointer shadow-xs disabled:opacity-50 flex items-center gap-1.5"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Test FIFO Redeem (₹500)</span>
              </button>

              <button
                type="button"
                onClick={fetchWallet}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                title="Refresh Wallet"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── 2. Reward Breakdown Card & FIFO Table ─────────────────────── */}
      <div className="bg-white dark:bg-[#0A1628] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        {/* Section Header & Filter Tabs */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>Individual Referral Rewards Breakdown</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {summary?.credits.length || 0} Total
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Each ₹500 referral credit carries a strict 1-year validity period expiring at midnight (12:00 AM) of the next day.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {(
              [
                { id: 'all', label: `All Rewards (${summary?.credits.length || 0} Total)` },
                { id: 'active', label: 'Active' },
                { id: 'expiring', label: 'Expiring Soon' },
                { id: 'used', label: 'Used' },
                { id: 'expired', label: 'Expired' },
              ] as const
            ).map((t) => {
              const isActive = filter === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFilter(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold border-slate-900 dark:border-emerald-500 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Table / List Breakdown ── */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 dark:bg-[#071324] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4 sm:px-6">Reward &amp; Referral Details</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Earned Date</th>
                <th className="py-3 px-4">Valid Until Date</th>
                <th className="py-3 px-4">Status &amp; Expiry Countdown</th>
                <th className="py-3 px-4 text-right">Available Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredCredits.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-400 dark:text-slate-500">
                    No rewards found in this category.
                  </td>
                </tr>
              ) : (
                filteredCredits.map((credit) => {
                  const isExpiringSoon = credit.isExpiringSoon
                  const isActive = credit.status === 'active'
                  const isUsed = credit.status === 'used'
                  const isExpired = credit.status === 'expired'

                  return (
                    <tr
                      key={credit.id}
                      className={`hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors ${
                        isExpiringSoon ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''
                      }`}
                    >
                      {/* Reward Details */}
                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                              isActive
                                ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                                : isUsed
                                ? 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300'
                                : 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300'
                            }`}
                          >
                            ₹
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 dark:text-white block text-xs sm:text-sm">
                              {credit.referredUserName || 'Referred Friend'}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {credit.description || `Referral Code: ${credit.referralCode || 'KS-REFERRAL'}`}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Reward Amount */}
                      <td className="py-4 px-4 font-mono font-bold text-slate-900 dark:text-white">
                        ₹{credit.amount}
                      </td>

                      {/* Earned Date */}
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300 font-medium">
                        {credit.formattedEarnedAt}
                      </td>

                      {/* Valid Until Date (Exact Date + 1 Year at 23:59:59) */}
                      <td className="py-4 px-4 text-slate-700 dark:text-slate-200 font-medium">
                        <span className="font-mono text-xs">{credit.formattedExpiresAt}</span>
                      </td>

                      {/* Status & Expiry Badge */}
                      <td className="py-4 px-4">
                        <div className="flex flex-col gap-1 items-start">
                          {isActive && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-[10.5px] border border-emerald-300 dark:border-emerald-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Active
                            </span>
                          )}

                          {isExpiringSoon && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold text-[10.5px] border border-amber-300 dark:border-amber-700 animate-pulse">
                              <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                              Expires in {credit.daysRemaining} days!
                            </span>
                          )}

                          {isUsed && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold text-[10.5px] border border-blue-300 dark:border-blue-800">
                              <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                              Fully Used (Redeemed)
                            </span>
                          )}

                          {isExpired && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-bold text-[10.5px] border border-rose-300 dark:border-rose-800">
                              <XCircle className="w-3 h-3 text-rose-600 dark:text-rose-400" />
                              Expired (1-Year Validity Ended)
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Remaining Amount */}
                      <td className="py-4 px-4 text-right">
                        <span
                          className={`font-mono font-bold text-sm ${
                            isActive
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-400 dark:text-slate-500 line-through'
                          }`}
                        >
                          ₹{credit.remainingAmount}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── Official Terms Note Box (As Required) ──────────────────── */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-[#071324] border-t border-slate-200 dark:border-slate-800 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            <strong>Refer &amp; Earn Terms:</strong> Each ₹500 referral reward is valid for 1 year from the date of credit and can be redeemed on any Karya Saarthi service or course. When applying wallet credits at checkout, deductions are strictly processed on a <strong>First-In, First-Out (FIFO)</strong> basis—meaning your oldest active credits are applied first so none of your rewards expire unnecessarily.
          </p>
        </div>
      </div>
    </div>
  )
}
