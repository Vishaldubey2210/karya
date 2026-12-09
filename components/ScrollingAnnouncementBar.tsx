'use client'

import React from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'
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
      aria-label="Karya Saarthi Top Announcement & Refer and Earn Bar"
      className="relative z-50 w-full max-w-full overflow-x-hidden py-1.5 px-3 sm:px-6 bg-[#030914] border-b border-teal-500/20 text-slate-100 select-none shadow-xs"
    >
      <div className="w-full max-w-[1720px] mx-auto flex items-center justify-between gap-2 sm:gap-4 text-xs">
        {/* Left: Prominent Clickable Refer & Earn Program Link */}
        <Link
          href="/referral"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-500/15 hover:bg-teal-500/25 border border-teal-400/40 text-teal-300 hover:text-white font-bold text-[11px] sm:text-xs tracking-tight transition-all shrink-0 group shadow-2xs"
          title="Open Karya Saarthi Refer & Earn Program"
        >
          <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
          <span className="font-extrabold uppercase tracking-wide">
            Refer &amp; Earn Program
          </span>
          <span className="hidden xs:inline text-teal-200 font-semibold">
            upto {rewardText}
          </span>
          <span className="text-[10px] group-hover:translate-x-0.5 transition-transform text-teal-300">
            &rarr;
          </span>
        </Link>

        {/* Center: Festive Offer Announcement Text */}
        <div className="hidden md:flex items-center gap-2 text-slate-200 font-medium text-xs sm:text-[13px] tracking-tight mx-auto truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span>
            <strong className="text-white font-semibold">Festive Offer:</strong> Flat{' '}
            <span className="text-amber-300 font-extrabold">20% OFF</span> on All Project &amp; Software Solutions
          </span>
        </div>

        {/* Right: Claim Button */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline md:hidden text-[11px] font-semibold text-amber-300">
            Flat 20% OFF
          </span>
          {onOfferClick ? (
            <button
              type="button"
              onClick={onOfferClick}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-[10.5px] sm:text-xs uppercase tracking-wider shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
              title="Claim Flat 20% OFF Offer"
            >
              <span>Claim Offer</span>
              <span className="text-[10px] font-bold">&rarr;</span>
            </button>
          ) : (
            <Link
              href="/contact?type=festive-offer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-[10.5px] sm:text-xs uppercase tracking-wider shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
              title="Claim Flat 20% OFF Offer"
            >
              <span>Claim Offer</span>
              <span className="text-[10px] font-bold">&rarr;</span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  )
}
