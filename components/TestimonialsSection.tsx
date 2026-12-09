'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, PanInfo } from 'framer-motion'

interface Testimonial {
  id: string
  name: string
  initials: string
  avatarBg: string
  role: string
  location: string
  countryFlag: string
  institutionTag: string
  institutionType: 'university' | 'company'
  service: string
  review: string
  isVerified?: boolean
  rating?: number
  projectUrl?: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dr. Priya Sharma',
    initials: 'PS',
    avatarBg: 'bg-gradient-to-br from-[#0B2545] to-[#13315C] text-white',
    role: 'Postdoctoral Researcher',
    location: 'London, UK',
    countryFlag: 'GB',
    institutionTag: 'Imperial College London',
    institutionType: 'university',
    service: 'Academic Research & Thesis Support',
    review:
      'The guidance on my deep-learning thesis methodology was exceptional. The mentor helped refine my experimental pipeline and walked me through mathematical formulation step-by-step. Passed with distinction.',
    isVerified: true,
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Marcus Vance',
    initials: 'MV',
    avatarBg: 'bg-gradient-to-br from-[#0E9E83] to-[#0A6B59] text-white',
    role: 'Technical Co-Founder',
    location: 'Austin, Texas, USA',
    countryFlag: 'US',
    institutionTag: 'B2B SaaS Startup',
    institutionType: 'company',
    service: 'Software & Web Development',
    review:
      'We engaged Karya Saarthi to rebuild our client-facing dashboard in Next.js and optimize API queries. The sprint was delivered 3 days ahead of schedule with clean, documented code and zero regressions.',
    isVerified: true,
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Aarav Mehta',
    initials: 'AM',
    avatarBg: 'bg-gradient-to-br from-[#1E293B] to-[#334155] text-white',
    role: 'Senior Undergrad Scholar',
    location: 'Bengaluru, India',
    countryFlag: 'IN',
    institutionTag: 'Indian Institute of Science (IISc)',
    institutionType: 'university',
    service: 'Academic Research Support',
    review:
      'I was struggling with LaTeX formatting and Turnitin similarity checks on my final capstone paper. Their specialist not only helped reduce similarity below 4% but also held a 1-on-1 walkthrough for my viva prep.',
    isVerified: true,
    rating: 5,
  },
  {
    id: 't-4',
    name: 'Elena Rostova',
    initials: 'ER',
    avatarBg: 'bg-gradient-to-br from-[#D97706] to-[#B45309] text-white',
    role: 'Product Lead',
    location: 'Berlin, Germany',
    countryFlag: 'DE',
    institutionTag: 'HealthTech Platform',
    institutionType: 'company',
    service: 'Digital Growth & Technical SEO',
    review:
      'Our site performance and search indexation improved significantly after implementing their schema markup and Core Web Vitals optimizations. Professional and transparent approach.',
    isVerified: true,
    rating: 5,
  },
]

// Pastel card themes cycling across deck layers (light cyan, lavender, peach, soft pink)
const PASTEL_THEMES = [
  {
    bg: 'bg-[#CFFAFE]',
    border: 'border-[#67E8F9]/80',
    pillBg: 'bg-cyan-950/10 text-cyan-950 border-cyan-950/15',
  },
  {
    bg: 'bg-[#EDE9FE]',
    border: 'border-[#C4B5FD]/80',
    pillBg: 'bg-violet-950/10 text-violet-950 border-violet-950/15',
  },
  {
    bg: 'bg-[#FFEDD5]',
    border: 'border-[#FDBA74]/80',
    pillBg: 'bg-orange-950/10 text-orange-950 border-orange-950/15',
  },
  {
    bg: 'bg-[#FCE7F3]',
    border: 'border-[#F9A8D4]/80',
    pillBg: 'bg-pink-950/10 text-pink-950 border-pink-950/15',
  },
]

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const total = TESTIMONIALS.length

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -45 || info.velocity.x < -300) {
        handleNext()
      } else if (info.offset.x > 45 || info.velocity.x > 300) {
        handlePrev()
      }
    },
    [handleNext, handlePrev]
  )

  return (
    <section
      aria-label="What our clients say"
      className="py-20 sm:py-24 lg:py-32 bg-[#07090E] text-white border-b border-slate-800/80 relative overflow-x-clip"
    >
      {/* Subtle dark ambient illumination */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* ── Left Column: Stationary Oversized Editorial Heading & Deck Controls ── */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-teal-300 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              Verified Client Outcomes
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl xl:text-[72px] font-black tracking-[-0.035em] leading-[1.02] text-white font-heading mb-5">
              What our
              <span className="block text-slate-300">clients say</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md mb-8">
              Real feedback from international researchers, scholars, and technical founders who collaborated with our specialists.
            </p>

            {/* Previous / Next Controls & Card Progress */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>

              <span className="text-xs font-mono text-slate-400 tabular-nums">
                0{activeIndex + 1} / 0{total}
              </span>

              <div className="hidden sm:flex items-center gap-1.5 ml-1" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((tItem, idx) => (
                  <button
                    key={tItem.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show testimonial by ${tItem.name}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex ? 'w-6 bg-teal-400' : 'w-1.5 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right Column: Overlapping Stacked Pastel Testimonial Cards ── */}
          <div className="lg:col-span-7 w-full">
            <div
              className="relative w-full pr-9 sm:pr-12 md:pr-14"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') handleNext()
                if (e.key === 'ArrowLeft') handlePrev()
              }}
              aria-roledescription="carousel"
              aria-label="Client testimonials card stack"
            >
              {/* Fixed-height stage so stacked layers align cleanly without layout jumps */}
              <div className="relative h-[470px] sm:h-[440px] md:h-[450px] w-full">
                {TESTIMONIALS.map((item, idx) => {
                  const offset = (idx - activeIndex + total) % total
                  const isActive = offset === 0
                  const theme = PASTEL_THEMES[idx % PASTEL_THEMES.length]
                  const stars = item.rating || 5

                  // Layered right-offset + subtle scale step for cards sitting behind active card
                  const translateX = offset * 14
                  const translateY = offset * 5
                  const scale = 1 - offset * 0.045
                  const zIndex = total - offset

                  return (
                    <motion.article
                      key={item.id}
                      aria-hidden={!isActive}
                      drag={isActive && !shouldReduceMotion ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={isActive ? handleDragEnd : undefined}
                      initial={false}
                      animate={{
                        x: translateX,
                        y: translateY,
                        scale,
                        opacity: 1,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 250, damping: 26, mass: 0.85 }
                      }
                      style={{
                        zIndex,
                        transformOrigin: 'right center',
                      }}
                      className={`absolute inset-0 ${theme.bg} ${theme.border} border text-slate-950 rounded-tl-[28px] rounded-bl-[28px] rounded-br-[28px] rounded-tr-[88px] sm:rounded-tr-[112px] lg:rounded-tr-[128px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.45)] select-none ${
                        isActive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                      }`}
                    >
                      {/* Card Top: Institution / Company Identity, Service & Verified Star Rating */}
                      <div className="pr-8 sm:pr-12">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${theme.pillBg}`}
                            >
                              {item.institutionTag}
                            </span>
                            <span className="text-xs font-semibold text-slate-700 truncate">
                              {item.service}
                            </span>
                          </div>

                          <div
                            className="flex items-center gap-0.5 text-slate-900 shrink-0"
                            aria-label={`${stars} out of 5 stars`}
                          >
                            {[...Array(stars)].map((_, sIdx) => (
                              <svg key={sIdx} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>

                        {/* Large Readable Testimonial Quote */}
                        <blockquote className="text-base sm:text-xl lg:text-[22px] font-semibold leading-[1.48] tracking-[-0.01em] text-slate-950">
                          &ldquo;{item.review}&rdquo;
                        </blockquote>
                      </div>

                      {/* Card Bottom: Profile Initials + Name + Role + Optional Real Project Link + Circular Next Arrow */}
                      <div className="pt-5 border-t border-slate-950/10 flex items-end justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm tracking-wider uppercase shadow-sm shrink-0 ${item.avatarBg}`}
                            aria-label={`${item.name} initials`}
                          >
                            {item.initials}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h3 className="text-sm sm:text-base font-extrabold text-slate-950 truncate">
                                {item.name}
                              </h3>
                              {item.isVerified && (
                                <span title="Verified Client Review" aria-label="Verified Client Review">
                                  <svg className="w-4 h-4 text-[#0D9488] shrink-0 fill-current" viewBox="0 0 20 20">
                                    <path
                                      fillRule="evenodd"
                                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                </span>
                              )}
                              <span className="text-[11px] font-mono font-bold text-slate-700 bg-slate-950/10 px-1.5 py-0.5 rounded">
                                {item.countryFlag}
                              </span>
                            </div>

                            <p className="text-xs sm:text-[13px] text-slate-700 font-medium mt-0.5 truncate">
                              {item.role} • {item.location}
                            </p>

                            {item.projectUrl && (
                              <Link
                                href={item.projectUrl}
                                className="inline-flex items-center gap-1 text-xs font-bold text-slate-950 underline underline-offset-4 hover:text-[#0D9488] mt-1.5 transition-colors"
                              >
                                <span>View Project →</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Circular Next-Arrow Button inside Bottom-Right of Active Card */}
                        {isActive && (
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next testimonial"
                            className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-slate-950 hover:bg-[#0D9488] text-white flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
