'use client'

import type { PaymentProviderId } from './types'

interface ProviderLogoProps {
  provider: PaymentProviderId
  size?: 'sm' | 'md' | 'lg'
}

export default function ProviderLogo({ provider, size = 'md' }: ProviderLogoProps) {
  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-10 h-10 rounded-xl'

  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'

  if (provider === 'razorpay') {
    return (
      <div
        className={`${dims} bg-[#172B45] text-white flex items-center justify-center shrink-0 shadow-xs border border-[#286A9B]/40`}
        aria-hidden="true"
      >
        <svg className={iconSize} viewBox="0 0 24 24" fill="none">
          <path d="M14.5 3L9.8 14.2L15.4 12.1L12.1 21L18.9 9.2L13.4 11.1L17.2 3H14.5Z" fill="#38BDF8" />
          <path d="M9.6 7.5L5.2 21H9.1L12.4 11.8L9.6 7.5Z" fill="#FFFFFF" />
        </svg>
      </div>
    )
  }

  if (provider === 'stripe') {
    return (
      <div
        className={`${dims} bg-[#286A9B] text-white flex items-center justify-center shrink-0 shadow-xs border border-[#172B45]/20`}
        aria-hidden="true"
      >
        <svg className={iconSize} viewBox="0 0 24 24" fill="none">
          <path
            d="M15.4 9.1c0-1.1-.9-1.5-2.3-1.5-1.5 0-3 .5-4.1 1.2V5.5C10.3 4.9 11.8 4.5 13.5 4.5c3.4 0 5.6 1.7 5.6 4.7 0 4.6-6.2 4.1-6.2 6.2 0 .9.8 1.4 2.1 1.4 1.6 0 3.3-.6 4.5-1.4v3.3c-1.4.7-3.1 1.1-4.8 1.1-3.5 0-5.8-1.6-5.8-4.7 0-4.7 6.5-4.3 6.5-6z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    )
  }

  if (provider === 'payu') {
    return (
      <div
        className={`${dims} bg-[#159B83] text-white flex items-center justify-center shrink-0 shadow-xs border border-[#117F6B]/30`}
        aria-hidden="true"
      >
        <svg className={iconSize} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 17V7h4.2c2.2 0 3.6 1.2 3.6 3.1 0 2-1.4 3.2-3.6 3.2H7.6V17H5zm2.6-5.8h1.4c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1H7.6v2.2zM14.2 7h2.5v5.8c0 1.2.6 1.8 1.6 1.8s1.6-.6 1.6-1.8V7h2.4v5.9c0 2.6-1.5 4.2-4 4.2s-4.1-1.6-4.1-4.2V7z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    )
  }

  if (provider === 'cashfree') {
    return (
      <div
        className={`${dims} bg-[#0F766E] text-white flex items-center justify-center shrink-0 shadow-xs border border-[#159B83]/40`}
        aria-hidden="true"
      >
        <svg className={iconSize} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3a9 9 0 1 0 6.36 15.36l-2.12-2.12A6 6 0 1 1 16.24 7.76L18.36 5.64A8.96 8.96 0 0 0 12 3z"
            fill="#FFFFFF"
          />
          <circle cx="15.5" cy="12" r="2.2" fill="#F2A900" />
        </svg>
      </div>
    )
  }

  // PhonePe — styled cleanly in Karya Saarthi Deep Navy + Teal monogram (zero purple/indigo!)
  return (
    <div
      className={`${dims} bg-[#1E3A5F] text-white flex items-center justify-center shrink-0 shadow-xs border border-[#286A9B]/40`}
      aria-hidden="true"
    >
      <svg className={iconSize} viewBox="0 0 24 24" fill="none">
        <rect x="6" y="3" width="12" height="18" rx="2.5" stroke="#FFFFFF" strokeWidth="1.9" />
        <path d="M10 17h4" stroke="#159B83" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M10 8.5h3.2a1.6 1.6 0 0 1 0 3.2H10v2.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
