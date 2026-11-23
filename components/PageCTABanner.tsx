import Link from 'next/link'

interface PageCTABannerProps {
  headline?:       string
  subtext?:        string
  primaryLabel?:   string
  primaryHref?:    string
  secondaryLabel?: string
  secondaryHref?:  string
  /** 'navy' | 'teal' | 'orange' | 'magenta' | 'violet' - corporate banner variant */
  variant?: 'navy' | 'teal' | 'orange' | 'magenta' | 'violet'
}

const GRADIENT_BG: Record<string, string> = {
  navy:    'linear-gradient(135deg, #172B45 0%, #1E446D 55%, #286A9B 100%)',
  teal:    'linear-gradient(135deg, #172B45 0%, #155E75 55%, #159B83 100%)',
  magenta: 'linear-gradient(135deg, #172B45 0%, #1E446D 55%, #286A9B 100%)',
  violet:  'linear-gradient(135deg, #172B45 0%, #1E446D 55%, #286A9B 100%)',
  orange:  'linear-gradient(135deg, #172B45 0%, #1E446D 55%, #286A9B 100%)',
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
    </svg>
  )
}

function CheckIcon({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  )
}

const TRUST_INDICATORS = [
  'Free Consultation',
  'Response in 30 mins',
  '100% Confidential',
  'Unlimited Revisions',
]

export default function PageCTABanner({
  headline       = 'Ready to Get Started?',
  subtext        = 'Join 500+ satisfied clients who trust Karya Saarthi. Get your free quote in minutes.',
  primaryLabel   = 'Get Free Quote',
  primaryHref    = '/contact',
  secondaryLabel = 'Chat on WhatsApp',
  secondaryHref  = 'https://wa.me/918595025753',
  variant        = 'navy',
}: PageCTABannerProps) {
  const bg = GRADIENT_BG[variant] ?? GRADIENT_BG.navy
  const isExternalSecondary = secondaryHref.startsWith('http')
  const isWhatsApp =
    secondaryHref.toLowerCase().includes('wa.me') ||
    secondaryHref.toLowerCase().includes('whatsapp') ||
    secondaryLabel.toLowerCase().includes('whatsapp')

  // Strip raw speech emoji if present so we display the clean vector WhatsApp icon
  const cleanSecondaryLabel = isWhatsApp
    ? secondaryLabel.replace(/💬\s*/g, '').trim()
    : secondaryLabel

  // Split trailing arrow from primaryLabel for smooth animated hover shift
  const hasTrailingArrow = primaryLabel.trim().endsWith('→')
  const cleanPrimaryText = hasTrailingArrow
    ? primaryLabel.trim().slice(0, -1).trim()
    : primaryLabel

  return (
    <div className="w-full bg-[#F8FAFC] dark:bg-[#07101E] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <section
        aria-label="Call to action"
        className="w-full max-w-[1280px] mx-auto rounded-3xl relative overflow-hidden border border-white/15 dark:border-slate-800 shadow-xl shadow-[#172B45]/15 px-6 py-12 sm:px-12 sm:py-16 lg:py-20 text-center"
        style={{
          background: bg,
          fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
        }}
      >
        {/* Subtle abstract corporate grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Subtle geometric ambient accents (refined, restrained, zero harsh shapes) */}
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full border border-white/[0.08] bg-[#286A9B]/20 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full border border-white/[0.06] bg-[#159B83]/15 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Main Headline */}
          <h2
            className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.16] text-white mb-4 sm:mb-5"
            style={{ color: '#FFFFFF' }}
          >
            {headline}
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 font-normal">
            {subtext}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 mb-9 sm:mb-10">
            {/* Primary CTA */}
            <Link
              href={primaryHref}
              id="page-cta-primary"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0E9E83] hover:bg-[#0B856E] text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-semibold text-sm sm:text-[15px] shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer group border border-[#159B83]/50 dark:border-white"
            >
              <span>{cleanPrimaryText}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1 font-bold"
              >
                →
              </span>
            </Link>

            {/* Secondary CTA: Authentic WhatsApp Green (#25D366) when WhatsApp */}
            {isExternalSecondary ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                id="page-cta-secondary"
                className={
                  isWhatsApp
                    ? 'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer border border-[#25D366]/60'
                    : 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white dark:bg-slate-900/80 dark:text-white dark:border-white/30 dark:hover:bg-slate-800 font-bold text-sm sm:text-[15px] border border-white/25 hover:border-white/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer backdrop-blur-sm'
                }
              >
                {isWhatsApp && <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />}
                <span>{cleanSecondaryLabel}</span>
              </a>
            ) : (
              <Link
                href={secondaryHref}
                id="page-cta-secondary"
                className={
                  isWhatsApp
                    ? 'inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer border border-[#25D366]/60'
                    : 'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white dark:bg-slate-900/80 dark:text-white dark:border-white/30 dark:hover:bg-slate-800 font-bold text-sm sm:text-[15px] border border-white/25 hover:border-white/40 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer backdrop-blur-sm'
                }
              >
                {isWhatsApp && <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />}
                <span>{cleanSecondaryLabel}</span>
              </Link>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="pt-6 border-t border-white/12 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2.5">
            {TRUST_INDICATORS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-slate-100/90"
              >
                <span className="w-4 h-4 rounded-full bg-[#159B83]/25 border border-[#5EEAD4]/35 text-[#5EEAD4] flex items-center justify-center shrink-0">
                  <CheckIcon className="w-2.5 h-2.5" />
                </span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
