'use client'

import React from 'react'
import { useLanguage } from '@/context/LanguageContext'

interface ScrollingAnnouncementBarProps {
  onOfferClick?: () => void
}

export default function ScrollingAnnouncementBar({ onOfferClick }: ScrollingAnnouncementBarProps) {
  const { t } = useLanguage()

  return (
    <aside
      aria-label="Diwali Special Announcement"
      className="relative z-50 w-full bg-gradient-to-r from-[#0B2545] via-[#13315C] to-[#0B2545] text-slate-100 border-b border-amber-400/30 text-xs py-1.5 sm:py-2 px-3 sm:px-8 select-none shadow-xs"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto flex items-center justify-center gap-2 sm:gap-6 lg:gap-8 flex-wrap text-center">
        {/* Highlighted Festive Badge */}
        <span className="inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-[10px] sm:text-[11px] tracking-wide uppercase shadow-xs shrink-0">
          <span>DIWALI SPECIAL</span>
        </span>

        {/* Highlighted Static Diwali Offer Banner */}
        <button
          type="button"
          onClick={onOfferClick}
          className="inline-flex items-center gap-2 sm:gap-3 font-bold text-amber-300 hover:text-white transition-colors group cursor-pointer text-[11px] sm:text-xs md:text-sm tracking-tight flex-wrap sm:flex-nowrap justify-center"
          title="Click to claim flat 20% OFF Diwali Offer"
        >
          <span className="underline decoration-amber-400/60 underline-offset-4 group-hover:decoration-white">
            {t('announcement.diwali', 'Flat 20% OFF - Grand Diwali Offer on All Project & Academic Services')}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md sm:rounded-lg bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-extrabold text-[10px] sm:text-xs shadow-sm group-hover:from-amber-300 group-hover:to-yellow-300 group-hover:scale-105 active:scale-95 transition-all shrink-0">
            <span>Claim 20% Off</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </span>
        </button>

        {/* Limited Time Indicator */}
        <span className="hidden lg:inline-flex items-center gap-2 text-amber-300/90 text-xs font-semibold border-l border-amber-400/30 pl-4">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>Limited Time Festive Pricing</span>
        </span>
      </div>
    </aside>
  )
}
