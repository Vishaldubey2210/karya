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
  const rewardAmount = isINR ? '₹500' : '$10'

  return (
    <aside
      aria-label="Karya Saarthi Announcements and Offers"
      className="relative z-50 w-full text-slate-100 text-xs py-1 sm:py-1.5 md:py-2 px-2.5 sm:px-6 select-none shadow-xs bg-gradient-to-r from-[#07192f] via-[#0B2545] to-[#07192f] border-b border-teal-500/30 transition-colors"
    >
      <div className="w-full max-w-[1720px] mx-auto flex flex-col md:flex-row items-center justify-between gap-1 md:gap-4 text-center md:text-left">
        {/* Left Side: REFER & EARN PROGRAM UPTO ₹500 (Clickable Link with Underline) */}
        <div className="flex items-center justify-center md:justify-start shrink-0">
          <Link
            href="/referral"
            className="inline-flex items-center gap-1.5 sm:gap-2 group cursor-pointer py-0.5 tracking-wide transition-all"
            title="Click to visit Referral Code Portal"
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-teal-400 animate-pulse shrink-0" />
            <span className="font-extrabold uppercase text-[10.5px] sm:text-xs md:text-sm text-slate-100 group-hover:text-white transition-colors underline underline-offset-4 decoration-teal-400 decoration-2 group-hover:decoration-white">
              REFER &amp; EARN PROGRAM UPTO{' '}
              <span className="text-teal-300 font-black">{rewardAmount}</span>
            </span>
            <span className="text-teal-300 font-black text-xs sm:text-sm group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* Middle / Center: Temporary Special Offer Banner */}
        <div className="flex items-center justify-center flex-1 mx-auto min-w-0">
          <button
            type="button"
            onClick={onOfferClick}
            className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 font-bold text-amber-300 hover:text-white transition-colors group cursor-pointer text-[10.5px] sm:text-xs md:text-sm tracking-tight text-center"
            title="Click to claim flat 20% OFF Special Offer"
          >
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-[9px] sm:text-[10px] tracking-wider uppercase shadow-xs shrink-0">
              SPECIAL OFFER
            </span>
            <span className="underline decoration-amber-400/60 underline-offset-4 group-hover:decoration-white">
              Flat 20% OFF on All Project &amp; Software Solutions
            </span>
            <span
              className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-gradient-to-r from-amber-400 to-yellow-400 border border-amber-500/60 font-black text-[10px] uppercase shadow-2xs group-hover:from-amber-300 group-hover:to-yellow-300 transition-colors"
              style={{ color: '#00163d' }}
            >
              CLAIM 20% OFF →
            </span>
          </button>
        </div>
      </div>
    </aside>
  )
}
