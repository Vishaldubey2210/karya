'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { X, Gift, Sparkles, ArrowRight, Check } from 'lucide-react'
import { useCurrency } from '@/context/CurrencyContext'

const EXCLUDED_EXACT = new Set(['/signup', '/login', '/staff-login', '/forgot-password', '/saarthi-2'])
const EXCLUDED_PREFIXES = ['/admin', '/dashboard', '/vendor', '/career']

function isExcludedPath(pathname: string): boolean {
  if (!pathname) return true
  if (EXCLUDED_EXACT.has(pathname)) return true
  return EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
}

export default function OfferPopup() {
  const pathname = usePathname()
  const router = useRouter()
  const { currencyCode } = useCurrency()

  const isINR = currencyCode === 'INR'
  const rewardText = isINR ? '₹500' : '$10'
  const friendBonusText = isINR ? '₹200' : '$5'

  const [isOpen, setIsOpen] = useState(false)
  const pathnameRef = useRef(pathname)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current)
      navTimerRef.current = null
    }
  }, [])

  const openOfferForPath = useCallback((targetPath: string) => {
    if (isExcludedPath(targetPath)) return
    try {
      sessionStorage.setItem('ks_offer_last_path', targetPath)
    } catch {}
    setIsOpen(true)
  }, [])

  const handleClose = useCallback(() => {
    setIsOpen(false)
    clearTimers()
    try {
      sessionStorage.setItem('ks_offer_unlocked', '1')
      sessionStorage.setItem('ks_offer_initial_dismissed', '1')
      sessionStorage.setItem('ks_offer_last_path', pathnameRef.current)
    } catch {}
  }, [clearTimers])

  const schedulePostSignupOffer = useCallback(
    (delayMs: number) => {
      if (isExcludedPath(pathnameRef.current)) return
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        timerRef.current = null
        try {
          const alreadyDismissed = sessionStorage.getItem('ks_offer_initial_dismissed') === '1'
          if (alreadyDismissed) return
        } catch {}
        openOfferForPath(pathnameRef.current)
      }, delayMs)
    },
    [openOfferForPath]
  )

  // Listen for AutoSignupPopup dismissal or skip events
  useEffect(() => {
    if (typeof window === 'undefined') return

    const onSignupClosed = () => {
      try {
        sessionStorage.setItem('ks_offer_unlocked', '1')
        if (!sessionStorage.getItem('ks_signup_closed_at')) {
          sessionStorage.setItem('ks_signup_closed_at', String(Date.now()))
        }
        if (sessionStorage.getItem('ks_offer_initial_dismissed') === '1') return
      } catch {}
      schedulePostSignupOffer(7000)
    }

    const onSignupSkipped = () => {
      try {
        sessionStorage.setItem('ks_offer_unlocked', '1')
        if (sessionStorage.getItem('ks_offer_initial_dismissed') === '1') return
        const closedAtRaw = sessionStorage.getItem('ks_signup_closed_at')
        if (closedAtRaw) {
          const elapsed = Date.now() - Number(closedAtRaw)
          const remaining = Math.max(0, 7000 - elapsed)
          schedulePostSignupOffer(remaining)
        } else if (!timerRef.current) {
          sessionStorage.setItem('ks_signup_closed_at', String(Date.now()))
          schedulePostSignupOffer(7000)
        }
      } catch {
        if (!timerRef.current) schedulePostSignupOffer(7000)
      }
    }

    window.addEventListener('ks:signup-popup-closed', onSignupClosed)
    window.addEventListener('ks:signup-popup-skipped', onSignupSkipped)

    return () => {
      window.removeEventListener('ks:signup-popup-closed', onSignupClosed)
      window.removeEventListener('ks:signup-popup-skipped', onSignupSkipped)
    }
  }, [schedulePostSignupOffer])

  // Trigger on route navigation after user has closed the initial offer popup once,
  // or resume pending 7s countdown across hard page navigations.
  useEffect(() => {
    if (typeof window === 'undefined') return

    if (isExcludedPath(pathname)) {
      setIsOpen(false)
      clearTimers()
      return
    }

    try {
      const skipPath = sessionStorage.getItem('ks_offer_skip_path')
      if (skipPath === pathname) {
        sessionStorage.removeItem('ks_offer_skip_path')
        sessionStorage.setItem('ks_offer_last_path', pathname)
        return
      }
      if (skipPath) {
        sessionStorage.removeItem('ks_offer_skip_path')
      }

      const initialDismissed = sessionStorage.getItem('ks_offer_initial_dismissed') === '1'
      const lastPath = sessionStorage.getItem('ks_offer_last_path')

      if (initialDismissed) {
        if (lastPath !== pathname) {
          if (navTimerRef.current) clearTimeout(navTimerRef.current)
          navTimerRef.current = setTimeout(() => {
            navTimerRef.current = null
            openOfferForPath(pathname)
          }, 350)
        }
        return
      }

      // If unlocked before (e.g., hard navigation during the 7s wait), resume remaining delay
      const unlocked = sessionStorage.getItem('ks_offer_unlocked') === '1'
      if (unlocked) {
        const closedAtRaw = sessionStorage.getItem('ks_signup_closed_at')
        const elapsed = closedAtRaw ? Date.now() - Number(closedAtRaw) : 0
        const remaining = Math.max(0, 7000 - elapsed)
        schedulePostSignupOffer(remaining)
      }
    } catch {}

    return () => {
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current)
        navTimerRef.current = null
      }
    }
  }, [pathname, clearTimers, openOfferForPath, schedulePostSignupOffer])

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  // Lock body scroll and listen for Escape while open
  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleClose])

  const handleNavigateCTA = (targetPath: string) => {
    try {
      sessionStorage.setItem('ks_offer_skip_path', targetPath)
      sessionStorage.setItem('ks_offer_unlocked', '1')
      sessionStorage.setItem('ks_offer_initial_dismissed', '1')
      sessionStorage.setItem('ks_offer_last_path', targetPath)
    } catch {}
    setIsOpen(false)
    clearTimers()
    router.push(targetPath)
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ks-offer-popup-title"
      className="fixed inset-0 z-[99990] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div
        className="relative w-full max-w-lg bg-white dark:bg-[#0B2545] rounded-2xl sm:rounded-3xl shadow-[0_28px_70px_-15px_rgba(11,37,69,0.45)] border border-slate-200/90 dark:border-slate-700/80 overflow-hidden my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cut / Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close offer popup"
          title="Close (Esc)"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-95"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Primary Festive Offer Header Band */}
        <div className="relative bg-[#0B2545] px-5 pt-6 pb-6 sm:px-7 sm:pt-7 sm:pb-7 text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#159B83]/20 blur-2xl pointer-events-none"
          />

          <div className="relative z-10 pr-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Festive Offer</span>
            </div>

            <h2
              id="ks-offer-popup-title"
              className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-tight text-white mb-2 font-heading"
            >
              Flat <span className="text-amber-300">20% OFF</span>{' '}
              on All Project &amp; Software Solutions
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mb-5">
              Valid across custom web apps, AI prototypes, technical research &amp; academic methodology support.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-medium text-teal-200 mb-5">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#13C6A4] shrink-0" aria-hidden="true" />
                Fixed transparent quotes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#13C6A4] shrink-0" aria-hidden="true" />
                1-on-1 specialist walkthrough
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleNavigateCTA('/estimate')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm tracking-tight shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Claim 20% Off Offer</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Refer & Earn Program Section */}
        <div className="px-5 py-5 sm:px-7 sm:py-6 bg-slate-50 dark:bg-[#07192F] border-t border-slate-200/80 dark:border-slate-700/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/30 text-[#0D9488] dark:text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                <Gift className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#172B45] dark:text-white leading-snug">
                  Refer &amp; Earn Program — Upto {rewardText}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                  Invite friends for instant {friendBonusText} off on their project and earn {rewardText} per referral.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleNavigateCTA('/referral')}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs transition-all cursor-pointer active:scale-[0.98]"
            >
              <span>Refer &amp; Earn</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
