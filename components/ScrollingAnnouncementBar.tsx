'use client'

import React from 'react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'

interface ScrollingAnnouncementBarProps {
  onOfferClick?: () => void
}

export default function ScrollingAnnouncementBar({ onOfferClick }: ScrollingAnnouncementBarProps) {
  const { currencyCode } = useCurrency()
  const isINR = currencyCode === 'INR'
  const rewardText = isINR ? '₹500' : '$10'

  return (
    <aside
      aria-label="Karya Saarthi Festive Offer Announcement"
      className="relative z-50 w-full py-2 px-3 sm:px-6 bg-gradient-to-r from-[#040C1A] via-[#0B2545] to-[#040C1A] border-b border-teal-500/20 text-slate-100 select-none shadow-xs"
    >
      <div className="w-full max-w-[1600px] mx-auto flex items-center justify-center text-center gap-2 sm:gap-3 text-xs sm:text-[13px] tracking-tight">
        {/* Subtle Pulse Badge */}
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 text-[10px] font-bold uppercase tracking-wider shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          Festive Offer
        </span>

        {/* Clean Single-Line Announcement Copy */}
        <p className="font-medium text-slate-200 truncate">
          <span className="font-semibold text-white">Festive Offer:</span> Flat{' '}
          <span className="text-amber-300 font-extrabold">20% OFF</span> on All Services{' '}
          <span className="text-slate-400 mx-1 hidden xs:inline">|</span>{' '}
          <span className="hidden xs:inline">
            Refer &amp; Earn <span className="text-teal-300 font-bold">{rewardText}!</span>
          </span>
        </p>

        {/* Compact Clickable Claim Button */}
        {onOfferClick ? (
          <button
            type="button"
            onClick={onOfferClick}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-[10.5px] sm:text-xs uppercase tracking-wider shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
            title="Claim Flat 20% OFF"
          >
            <span>Claim</span>
            <span className="text-[10px]">→</span>
          </button>
        ) : (
          <Link
            href="/contact?type=festive-offer"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-[10.5px] sm:text-xs uppercase tracking-wider shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
            title="Claim Flat 20% OFF"
          >
            <span>Claim</span>
            <span className="text-[10px]">→</span>
          </Link>
        )}
      </div>
    </aside>
  )
}
