import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PortfolioCaseStudies from '@/components/PortfolioCaseStudies'
import { UiIcon } from '@/components/UiIcon'

export const metadata: Metadata = {
  title: 'Portfolio & Verified Case Studies | Karya Saarthi',
  description:
    'Explore verified case studies and interactive live demos across enterprise web platforms, academic research synthesis, international SEO, and rapid turnaround services.',
  openGraph: {
    title: 'Portfolio & Verified Case Studies | Karya Saarthi',
    description:
      'Inspect our technical solutions across production platforms, engineering, academic research, and digital growth with live interactive demos.',
    url: 'https://karyasaarthi.com/portfolio',
  },
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-[#0B2545] pt-24 sm:pt-28 md:pt-32">
        {/* ── Portfolio Hero Header ── */}
        <section className="relative overflow-hidden pt-10 sm:pt-14 pb-14 sm:pb-18 border-b border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B2545]">
          {/* Signature Home Dot-Dot Background Pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
              backgroundSize: '24px 24px',
              opacity: 0.16,
            }}
          />
          {/* Soft decorative background accents */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-gradient-to-b from-teal-100/40 via-sky-50/20 to-transparent dark:from-teal-950/20 dark:via-transparent dark:to-transparent blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-teal-100/25 dark:bg-teal-950/20 rounded-full blur-3xl pointer-events-none"
          />

          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 text-xs sm:text-sm font-bold mb-5 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#0E9E83] dark:bg-emerald-400 animate-pulse" />
              <span>VERIFIED CASE STUDIES &amp; PRODUCTION SYSTEMS</span>
            </div>

            {/* Headline */}
            <h1
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
            >
              Our Portfolio &amp; <span className="text-[#0E9E83] dark:text-emerald-400">Case Studies</span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal"
            >
              Inspect how we approach complex challenges across live production platforms, enterprise engineering, academic research synthesis, and international digital growth.
            </p>

            {/* Big Bold "View Portfolio" Button */}
            <div className="mt-8 mb-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.karyasaarthi.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-4.5 rounded-2xl bg-[#0E9E83] hover:bg-[#0B856E] text-white text-base sm:text-xl font-extrabold shadow-lg hover:shadow-2xl hover:shadow-[#0E9E83]/25 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer group"
                title="View Official Live Portfolio (https://www.karyasaarthi.net/)"
              >
                <span className="text-xl sm:text-2xl"><UiIcon name="briefcase" className="w-4 h-4 inline-block shrink-0" /></span>
                <span>View Portfolio</span>
                <span aria-hidden="true" className="text-xl sm:text-2xl font-bold group-hover:translate-x-2 transition-transform duration-200">→</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
              <span className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-full shadow-2xs">
                <UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /> Strict NDA Confidentiality
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-full shadow-2xs">
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Interactive Live Demos Available
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-full shadow-2xs">
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> 100% Verified Production Blueprints
              </span>
            </div>
          </div>
        </section>

        {/* ── Core Portfolio Case Studies with Interactive Live Demos ── */}
        <PortfolioCaseStudies />
      </main>
      <Footer />
    </>
  )
}
