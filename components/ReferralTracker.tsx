'use client'

import { useEffect, useState } from 'react'
import { UiIcon } from '@/components/UiIcon'

export default function ReferralTracker() {
  const [activeRef, setActiveRef] = useState<string | null>(null)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search)
      const ref = urlParams.get('ref') || urlParams.get('referral')

      if (ref && ref.trim()) {
        const cleanRef = ref.trim().toUpperCase()
        localStorage.setItem('karya_referral_code', cleanRef)
        // Store cookie for 30 days (2592000 seconds)
        document.cookie = `karya_ref=${cleanRef}; path=/; max-age=2592000; SameSite=Lax`
        setActiveRef(cleanRef)
        setShowBanner(true)
      } else {
        const stored = localStorage.getItem('karya_referral_code')
        if (stored) {
          setActiveRef(stored)
        }
      }
    } catch {}
  }, [])

  if (!showBanner || !activeRef) return null

  return (
    <div className="fixed top-20 right-4 z-50 max-w-sm bg-gradient-to-r from-[#0B2545] to-[#13315C] text-white p-3.5 rounded-2xl shadow-xl border border-amber-400/50 text-xs flex items-center justify-between gap-3 animate-in slide-in-from-top-4 duration-300">
      <div className="flex items-center gap-2.5">
        <span className="text-xl shrink-0"><UiIcon name="sparkles" className="w-4 h-4 inline-block shrink-0" /></span>
        <div>
          <div className="font-extrabold text-amber-300">
            Referral Discount Active!
          </div>
          <div className="text-[11px] text-slate-200">
            Code <span className="font-mono font-bold text-white bg-white/20 px-1.5 py-0.5 rounded">{activeRef}</span> applied for your project.
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowBanner(false)}
        className="text-slate-300 hover:text-white p-1 text-sm cursor-pointer"
        aria-label="Dismiss banner"
      >
        <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
      </button>
    </div>
  )
}
