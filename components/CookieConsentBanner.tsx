'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { UiIcon } from '@/components/UiIcon'

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const consent = localStorage.getItem('ks_cookie_consent')
      if (!consent) {
        // Show banner after brief delay
        const timer = setTimeout(() => setVisible(true), 1500)
        return () => clearTimeout(timer)
      }
    } catch {
      // localStorage may fail in private mode
    }
  }, [])

  const acceptAll = () => {
    try {
      localStorage.setItem('ks_cookie_consent', 'accepted')
    } catch {}
    setVisible(false)
  }

  const decline = () => {
    try {
      localStorage.setItem('ks_cookie_consent', 'essential_only')
    } catch {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="region"
      aria-label="Cookie Preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-40 p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-[#0A1120]/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-2xl text-slate-800 dark:text-slate-100 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-base shrink-0">
          <UiIcon name="cookie" className="w-4 h-4 inline-block shrink-0" />
        </div>
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-bold text-slate-900 dark:text-white mb-1">
            We value your privacy
          </p>
          {/* GDPR / Digital Personal Data Protection (DPDP) Advisory text linking directly to canonical /privacypolicy */}
          <p className="text-slate-600 dark:text-slate-300">
            Karya Saarthi uses cookies to improve security, deliver personalized learning experiences, and analyze traffic under strict GDPR compliance. Read our{' '}
            <Link href="/privacypolicy" className="text-teal-600 dark:text-teal-400 font-semibold underline hover:text-teal-700">
              Privacy Policy
            </Link>.
          </p>
        </div>
        <button
          onClick={decline}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 text-sm font-bold"
          aria-label="Dismiss cookie notice"
        >
          <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
        </button>
      </div>

      <div className="mt-3.5 flex items-center justify-end gap-2 text-xs">
        <button
          type="button"
          onClick={decline}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={acceptAll}
          className="px-4 py-1.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold shadow-xs transition-colors"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}
