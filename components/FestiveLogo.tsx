'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { getActiveFestival, FestivalConfig } from '@/lib/festivalTheme'
import { UiIcon } from '@/components/UiIcon'

interface FestiveLogoProps {
  size?: number
  showBadge?: boolean
  className?: string
}

export default function FestiveLogo({
  size = 32,
  showBadge = true,
  className = '',
}: FestiveLogoProps) {
  const [activeFestival, setActiveFestival] = useState<FestivalConfig | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check URL search params for debug/preview override (e.g. ?festival=christmas, ?festival=diwali)
    let override: string | null = null
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search)
        override = params.get('festival')
      }
    } catch {
      // Ignore if window is not accessible
    }

    const fest = getActiveFestival(new Date(), override)
    setActiveFestival(fest)
  }, [])

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* ── Logo Box with Dynamic Festival Accessory ── */}
      <div className="relative inline-flex items-center justify-center shrink-0">
        {/* Core Karya Saarthi Logo Box */}
        <div
          className={`relative rounded-full overflow-hidden border border-teal-500/30 dark:border-teal-400/50 ring-1 ring-amber-400/30 dark:ring-amber-400/60 bg-white flex items-center justify-center p-0.5 shadow-2xs group-hover:scale-105 transition-transform ${
            activeFestival ? 'ring-2 ring-amber-400/60' : ''
          }`}
          style={{ width: size, height: size }}
        >
          <Image
            src="/images/karyasaarthi.png"
            alt="Karya Saarthi Logo"
            width={size}
            height={size}
            className="object-contain rounded-full"
            priority
          />
        </div>

        {/* ── Dynamic 2-Day Festival Accessory Overlays (Only visible during festival window) ── */}
        {mounted && activeFestival && (
          <>
            {/* 1. Christmas: Santa Hat perched on logo */}
            {activeFestival.decorType === 'christmas' && (
              <span
                className="absolute -top-3 -left-2 text-[18px] select-none pointer-events-none drop-shadow-md z-10"
                style={{
                  transform: 'rotate(-18deg)',
                  animation: 'sxFestivePulse 2s infinite ease-in-out',
                }}
                title="Merry Christmas from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}

            {/* 2. New Year: Golden Celebration Hat / Confetti */}
            {activeFestival.decorType === 'newyear' && (
              <span
                className="absolute -top-3 -right-2 text-[17px] select-none pointer-events-none drop-shadow-md z-10"
                style={{
                  transform: 'rotate(14deg)',
                  animation: 'sxFestivePulse 2s infinite ease-in-out',
                }}
                title="Happy New Year from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="sparkles" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}

            {/* 3. Diwali: Glowing Traditional Diya Lamp at Logo Base */}
            {activeFestival.decorType === 'diwali' && (
              <span
                className="absolute -bottom-2 -right-2 text-[17px] select-none pointer-events-none drop-shadow-lg z-10"
                style={{
                  filter: 'drop-shadow(0 0 6px #f59e0b)',
                  animation: 'sxDiyaFlicker 1.8s infinite ease-in-out',
                }}
                title="Happy Diwali from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}

            {/* 4. Holi: Vibrant Gulal Color Splash */}
            {activeFestival.decorType === 'holi' && (
              <span
                className="absolute -top-2.5 -right-2 text-[17px] select-none pointer-events-none drop-shadow-md z-10"
                style={{
                  animation: 'sxFestivePulse 2s infinite ease-in-out',
                }}
                title="Happy Holi from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="palette" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}

            {/* 5. Dussehra: Golden Bow & Arrow of Triumph */}
            {activeFestival.decorType === 'dussehra' && (
              <span
                className="absolute -top-2.5 -right-2 text-[17px] select-none pointer-events-none drop-shadow-md z-10"
                style={{
                  animation: 'sxFestivePulse 2s infinite ease-in-out',
                }}
                title="Happy Dussehra from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}

            {/* 6. Raksha Bandhan: Auspicious Rakhi Thread Motif */}
            {activeFestival.decorType === 'raksha-bandhan' && (
              <span
                className="absolute -bottom-2 -left-2 text-[17px] select-none pointer-events-none drop-shadow-md z-10"
                style={{
                  animation: 'sxFestivePulse 2s infinite ease-in-out',
                }}
                title="Happy Raksha Bandhan from Karya Saarthi!"
                aria-hidden="true"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </span>
            )}
          </>
        )}
      </div>

      {/* ── Brand Typography with Optional Festive Subtitle Pill ── */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className="font-bold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white leading-tight"
          >
            Karya Saarthi
          </span>

          {/* Tiny Festive Greeting Pill (Only visible for 2 days during festival) */}
          {mounted && showBadge && activeFestival && (
            <span
              className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold tracking-tight select-none"
              style={{
                backgroundColor: activeFestival.pillBg,
                color: activeFestival.accentColor,
                border: `1px solid ${activeFestival.pillBorder}`,
              }}
              title={activeFestival.greeting}
            >
              {activeFestival.badgeText}
            </span>
          )}
        </div>

        <span
          className="text-[9px] sm:text-[10px] text-slate-500 dark:text-teal-400 font-medium tracking-wide hidden sm:inline-block leading-none"
        >
          Global Project Solutions
        </span>
      </div>

      {/* Global CSS keyframes for festive animations */}
      <style jsx global>{`
        @keyframes sxFestivePulse {
          0%, 100% {
            transform: scale(1) translateY(0);
          }
          50% {
            transform: scale(1.1) translateY(-1.5px);
          }
        }
        @keyframes sxDiyaFlicker {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 6px #f59e0b) drop-shadow(0 0 10px rgba(245, 158, 11, 0.5));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 0 9px #f59e0b) drop-shadow(0 0 16px rgba(255, 122, 61, 0.7));
          }
        }
      `}</style>
    </div>
  )
}
