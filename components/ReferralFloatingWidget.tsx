'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCurrency } from '@/context/CurrencyContext'

export default function ReferralFloatingWidget() {
  const pathname = usePathname()
  const { currencyCode } = useCurrency()
  const isINR = currencyCode === 'INR'
  const rewardText = isINR ? '₹500' : '$10'
  const discountText = isINR ? '₹200' : '$5'

  // Do not show floating widget on the referral or influencer pages themselves
  if (pathname === '/referral' || pathname === '/influencer') {
    return null
  }

  const [isOpen, setIsOpen] = useState(false)
  const [userName, setUserName] = useState('')
  const [friendPhone, setFriendPhone] = useState('')
  const [copied, setCopied] = useState(false)
  const [activeCode, setActiveCode] = useState('KSFRIEND')

  useEffect(() => {
    try {
      const savedCode = localStorage.getItem('karya_my_referral_code')
      if (savedCode) {
        setActiveCode(savedCode)
      }
    } catch {}
  }, [])

  const shareLink = `https://karyasaarthi.com/?ref=${activeCode}`

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWhatsAppShare = () => {
    const from = userName.trim() ? ` from ${userName}` : ''
    const text = encodeURIComponent(
      `Hey! Check out Karya Saarthi for software development, research papers, and academic projects${from}. You get an instant ${discountText} discount using this link:\n${shareLink}`
    )
    if (friendPhone.trim()) {
      const cleanNum = friendPhone.replace(/[^0-9]/g, '')
      window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank')
    } else {
      window.open(`https://wa.me/?text=${text}`, '_blank')
    }
  }

  return (
    <>
      {/* ── Floating Referral Badge / Button (Brand Themed, No Emoji, Coordinated Placement) ── */}
      <div className="fixed bottom-[74px] left-4 sm:bottom-6 sm:left-[88px] z-40">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#0B2545] to-[#13315C] hover:from-[#13315C] hover:to-[#0B2545] text-white border border-teal-400/50 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer text-xs font-extrabold"
          title={`Invite friends and earn ${rewardText} cash reward`}
          aria-label="Refer and Earn Rewards"
        >
          {/* Theme-matching Brand Teal Circle with Clean Vector Icon */}
          <span className="w-5 h-5 rounded-full bg-[#0E9E83] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform shrink-0">
            <svg
              className="w-3 h-3 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          <span className="tracking-tight text-teal-100 group-hover:text-white">
            Refer &amp; Earn <span className="text-teal-300 font-black">{rewardText}</span>
          </span>
        </button>
      </div>

      {/* ── Referral Popup Modal ─────────────────────────────── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 text-slate-900 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-[#0B2545] via-[#102a4e] to-[#0B2545] text-white p-6 sm:p-7 border-b border-teal-500/30 text-center">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ✕
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px] uppercase tracking-wider mb-2 border border-emerald-400/30">
                <svg
                  className="w-3 h-3 text-emerald-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>Special Reward</span>
              </span>

              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Invite Friends &amp; Earn Rewards!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-xs mx-auto leading-relaxed">
                Share Karya Saarthi with your friends. When they complete their first project, you both get rewarded!
              </p>

              <div className="mt-4 flex items-center justify-center gap-4 text-xs font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-300">
                  You Get: {rewardText} Cash
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/10 text-teal-300">
                  Friend Gets: {discountText} OFF
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g. Damini"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Friend&apos;s WhatsApp Number (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={friendPhone}
                    onChange={(e) => setFriendPhone(e.target.value)}
                    placeholder="e.g. +91 9876543210"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Send
                  </button>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
                >
                  <span>Share via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-300/80 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{copied ? '✓ Link Copied to Clipboard!' : 'Copy Referral Link'}</span>
                </button>
              </div>

              {/* Footer Links */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <Link
                  href="/referral"
                  onClick={() => setIsOpen(false)}
                  className="text-teal-600 hover:underline font-bold"
                >
                  Get Personal Code &amp; Payout Setup →
                </Link>
                <Link
                  href="/influencer"
                  onClick={() => setIsOpen(false)}
                  className="text-teal-600 hover:underline font-bold"
                >
                  Influencer (10-20%) →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
