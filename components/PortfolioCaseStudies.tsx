'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES, PORTFOLIO_CATEGORIES, type CaseStudy } from '@/lib/portfolioData'

gsap.registerPlugin(ScrollTrigger)

interface ProjectVisualMeta {
  shortTitle: string
  tabBadge: string
  imageSrc: string
  imageAlt: string
  stageLabel: string
}

const PROJECT_VISUALS: Record<string, ProjectVisualMeta> = {
  'karyasaarthi-net': {
    shortTitle: 'Karya Saarthi',
    tabBadge: 'Flagship Platform · Live Production',
    imageSrc: '/images/why-karya-saarthi-3d.webp',
    imageAlt: 'Karya Saarthi integrated engineering, research, and client workspace preview',
    stageLabel: 'Next.js 16 · Supabase Edge · Razorpay',
  },
  'fullstack-portal': {
    shortTitle: 'Enterprise Client Portal',
    tabBadge: 'Web Engineering',
    imageSrc: '/images/articles/modern-fullstack-architecture-v2.jpg',
    imageAlt: 'Enterprise multi-tenant project management and RBAC portal architecture',
    stageLabel: 'Multi-Tenant Portal · RBAC · Real-Time Sync',
  },
  'research-framework': {
    shortTitle: 'Academic Research System',
    tabBadge: 'Academic Research',
    imageSrc: '/images/articles/academic-research-paper-guide-v2.jpg',
    imageAlt: 'Academic research synthesis, statistical modeling, and thesis visualization',
    stageLabel: 'LaTeX · Python Data Modeling · Defense Prep',
  },
  'global-seo': {
    shortTitle: 'International SEO Architecture',
    tabBadge: 'Digital Growth',
    imageSrc: '/images/articles/international-technical-seo-v2.jpg',
    imageAlt: 'Global technical SEO, Schema.org structured data, and hreflang architecture',
    stageLabel: 'Schema.org JSON-LD · Hreflang · Core Web Vitals',
  },
  'xpress-delivery': {
    shortTitle: 'Saarthi Xpress Module',
    tabBadge: 'Saarthi Xpress',
    imageSrc: '/images/services/showcase-xpress.gif',
    imageAlt: 'Saarthi Xpress rapid feasibility and sprint turnaround delivery module',
    stageLabel: 'Feasibility Verified · Rapid Sprint QA',
  },
}

function FolderTabArrowIcon({ gradId }: { gradId: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <path
        d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SplitWord({ word, prefix }: { word: string; prefix: string }) {
  return (
    <span className="split-word inline-block overflow-hidden align-top">
      {word.split('').map((ch, idx) => (
        <span
          key={`${prefix}-${idx}`}
          className="split-char work-char inline-block will-change-transform"
        >
          {ch}
        </span>
      ))}
    </span>
  )
}

export default function PortfolioCaseStudies() {
  const [activeTab, setActiveTab] = useState<string>('all')

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const subheadingRef = useRef<HTMLSpanElement>(null)
  const descRef = useRef<HTMLSpanElement>(null)
  const loaderLineRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredStudies: CaseStudy[] =
    activeTab === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterKey === activeTab)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const triggerEl = headerRef.current || sectionRef.current
      if (!triggerEl) return

      const chars = triggerEl.querySelectorAll('.work-char')
      if (chars.length > 0) {
        gsap.fromTo(
          chars,
          { y: '115%', opacity: 0, filter: 'blur(6px)' },
          {
            y: '0%',
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.95,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 86%',
              toggleActions: 'play none none reset',
            },
          }
        )
      }

      if (subheadingRef.current) {
        gsap.fromTo(
          subheadingRef.current,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.0,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 86%',
              toggleActions: 'play none none reset',
            },
          }
        )
      }

      if (descRef.current) {
        gsap.fromTo(
          descRef.current,
          { y: '110%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 1.0,
            delay: 0.28,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 86%',
              toggleActions: 'play none none reset',
            },
          }
        )
      }

      if (loaderLineRef.current) {
        gsap.fromTo(
          loaderLineRef.current,
          { scaleX: 0, opacity: 0.4 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.1,
            delay: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 86%',
              toggleActions: 'play none none reset',
            },
          }
        )
      }

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.work-card-reveal')
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            }
          )
        }
      }
    }, sectionRef)

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(refreshId)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-label="Featured Work and Case Studies"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50/70 dark:bg-[#071526] border-b border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Ambient Emerald / Navy Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[560px] h-[360px] bg-emerald-200/20 dark:bg-emerald-500/8 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-[620px] h-[320px] bg-teal-100/30 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* ── 1. Top 50/50 Split Editorial Header ───────────────── */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-7 sm:mb-9"
        >
          {/* Left 50%: Large 2-Line Indented Uppercase Heading */}
          <div className="w-full md:w-1/2">
            <h2 className="font-heading font-black uppercase tracking-[-0.045em] text-slate-950 dark:text-white leading-[0.88] text-[clamp(3.75rem,9vw,8.25rem)] select-none">
              <span className="block">
                <SplitWord word="OUR" prefix="work-our" />
              </span>
              <span className="block md:pl-[13.5%] text-[#0D9488] dark:text-[#13C6A4]">
                <SplitWord word="WORK" prefix="work-work" />
              </span>
            </h2>
          </div>

          {/* Right 50%: Masked Subheading & Description */}
          <div className="w-full md:w-1/2 md:pb-1.5 space-y-3.5 max-w-xl md:max-w-none">
            <h3 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight text-[#0B2545] dark:text-slate-100 leading-tight font-heading">
              <span className="block overflow-hidden">
                <span ref={subheadingRef} className="work-anim-subheading block will-change-transform">
                  Featured Work &amp; Case Studies.
                </span>
              </span>
            </h3>

            <p className="text-sm sm:text-base lg:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl">
              <span className="block overflow-hidden">
                <span ref={descRef} className="work-anim-desc block will-change-transform">
                  Inspect how we approach complex challenges across live production platforms, engineering, academic research, and international digital growth.
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* Progressive Sweep Divider Line */}
        <div className="relative w-full h-px bg-slate-200/80 dark:bg-slate-800/80 mb-8 sm:mb-10 overflow-hidden">
          <div
            ref={loaderLineRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0D9488] via-emerald-400 to-transparent will-change-transform"
          />
        </div>

        {/* ── 2. Category Filter Pills ───────────────────────────── */}
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Filter case studies by category"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 sm:px-5 py-2 rounded-[2rem] text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B2545] text-white dark:bg-[#13C6A4] dark:text-[#061325] shadow-md shadow-slate-900/15'
                    : 'bg-white/95 dark:bg-[#0E223D] text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-slate-700/80 hover:border-[#0D9488] dark:hover:border-[#13C6A4] hover:text-[#0D9488] dark:hover:text-[#13C6A4] shadow-2xs'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* ── 3. 12-Column Asymmetric Folder-Tab Grid ─────────────── */}
        <div ref={gridRef} className="grid grid-cols-12 gap-6 sm:gap-[1.5625rem]">
          {filteredStudies.map((study, index) => {
            const isLeadFullWidth =
              Boolean(study.isFeatured) ||
              filteredStudies.length === 1 ||
              (filteredStudies.length % 2 === 1 && index === 0)

            const visual = PROJECT_VISUALS[study.id] || {
              shortTitle: study.title,
              tabBadge: study.category,
              imageSrc: '/images/why-karya-saarthi-3d.webp',
              imageAlt: study.title,
              stageLabel: study.type,
            }

            const gradId = `folder-arrow-${study.id}`

            return (
              <article
                key={study.id}
                className={`work-card-reveal group flex flex-col ${
                  isLeadFullWidth ? 'col-span-12' : 'col-span-12 md:col-span-6'
                }`}
              >
                {/* Part 1: Overlapping Top Folder-Tab Header Bar */}
                <div
                  className="relative z-0 flex items-center justify-between gap-3 border-t border-l border-r border-slate-200/95 dark:border-slate-700/80 rounded-t-[1.125rem] bg-white/95 dark:bg-[#0E223D]/95 transition-colors duration-200 group-hover:border-emerald-500/45 dark:group-hover:border-teal-400/50"
                  style={{
                    padding: '1.1rem 1.25rem 2.225rem',
                    marginBottom: '-1.125rem',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FolderTabArrowIcon gradId={gradId} />
                    <span className="text-xs sm:text-sm font-bold tracking-tight text-[#0B2545] dark:text-slate-100 truncate">
                      {visual.shortTitle}
                    </span>
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-1.5 text-[10.5px] sm:text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50/90 dark:bg-teal-950/75 text-emerald-800 dark:text-teal-300 border border-emerald-200/80 dark:border-teal-700/60">
                    {study.badge && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                    <span className="truncate max-w-[180px] sm:max-w-none">{visual.tabBadge}</span>
                  </span>
                </div>

                {/* Part 2: Main 16:9 Showcase Container + Desktop Hover Overlay */}
                <div className="relative z-10 aspect-video w-full rounded-[1.125rem] overflow-hidden border border-slate-200/90 dark:border-slate-700/80 bg-[#0B2545] shadow-[0_18px_45px_-18px_rgba(11,37,69,0.28)] dark:shadow-[0_22px_55px_-16px_rgba(2,8,20,0.75)] transition-all duration-300 group-hover:border-emerald-500/50 dark:group-hover:border-teal-400/55">
                  {/* Resting Visual Stage */}
                  <img
                    src={visual.imageSrc}
                    alt={visual.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />

                  {/* Subtle Architectural Scrim & Resting Stage Preview Chips */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061325]/90 via-[#061325]/25 to-transparent transition-opacity duration-300 md:group-hover:opacity-0"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 transition-opacity duration-300 md:group-hover:opacity-0">
                    <div className="min-w-0">
                      <span className="inline-block text-[10.5px] sm:text-xs font-mono font-semibold text-emerald-300 bg-[#061325]/75 border border-emerald-400/30 px-2.5 py-1 rounded-full backdrop-blur-xs mb-2">
                        {visual.stageLabel}
                      </span>
                      <p
                        className={`font-heading font-extrabold text-white leading-tight truncate ${
                          isLeadFullWidth ? 'text-lg sm:text-2xl lg:text-3xl' : 'text-base sm:text-lg lg:text-xl'
                        }`}
                      >
                        {study.title}
                      </p>
                    </div>

                    <div className="hidden sm:flex flex-wrap gap-1.5 shrink-0 max-w-md justify-end">
                      {study.deliverables.slice(0, isLeadFullWidth ? 4 : 2).map((d) => (
                        <span
                          key={d}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-100 bg-slate-900/70 border border-white/20 px-2.5 py-1 rounded-full backdrop-blur-xs"
                        >
                          <Check className="w-3 h-3 text-emerald-400 shrink-0" aria-hidden="true" />
                          <span>{d}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Desktop Hover Overlay (Opacity 0 -> 1 on hover/focus-within) */}
                  <div
                    className="hidden md:flex flex-col justify-between absolute inset-0 p-6 lg:p-8 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 ease-out text-white"
                    style={{
                      backgroundColor: 'rgba(15, 23, 42, 0.88)',
                      backdropFilter: 'blur(6px)',
                      WebkitBackdropFilter: 'blur(6px)',
                    }}
                  >
                    {/* Top: Headline, Objective/Solution & Verified Deliverables */}
                    <div className={isLeadFullWidth ? 'grid grid-cols-12 gap-6 items-start' : 'space-y-3'}>
                      <div className={isLeadFullWidth ? 'col-span-7 space-y-3' : 'space-y-2'}>
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                          <span>{study.type}</span>
                          {study.isExternal && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>Live Production Deployment</span>
                            </>
                          )}
                        </div>

                        <h4
                          className={`font-heading font-extrabold tracking-tight text-white leading-tight ${
                            isLeadFullWidth ? 'text-2xl lg:text-[2rem]' : 'text-lg lg:text-xl line-clamp-2'
                          }`}
                        >
                          {study.title}
                        </h4>

                        <p
                          className={`text-slate-200 leading-relaxed ${
                            isLeadFullWidth ? 'text-sm lg:text-[15px] max-w-2xl' : 'text-xs lg:text-[13px] line-clamp-2'
                          }`}
                        >
                          {study.objective} {study.solution}
                        </p>
                      </div>

                      {/* Deliverables Checklist */}
                      <div
                        className={
                          isLeadFullWidth
                            ? 'col-span-5 rounded-2xl bg-white/5 border border-white/15 p-4'
                            : 'pt-1'
                        }
                      >
                        {isLeadFullWidth && (
                          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-2.5">
                            Verified Deliverables
                          </p>
                        )}
                        <div
                          className={`grid gap-1.5 ${
                            isLeadFullWidth ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
                          }`}
                        >
                          {study.deliverables.map((d, dIdx) => (
                            <div
                              key={dIdx}
                              className="flex items-center gap-1.5 text-[11px] lg:text-xs text-slate-200 font-medium min-w-0"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                              <span className="truncate">{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Outline Technology Pills + Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
                      <div className="flex flex-wrap gap-1.5 max-w-[65%]">
                        {study.technologies.slice(0, isLeadFullWidth ? 7 : 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10.5px] lg:text-[11px] font-mono font-medium px-2.5 py-1 rounded-[2rem] border border-white/65 text-white/95"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <Link
                          href={`/portfolio/${study.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2rem] bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/portfolio/${study.id}?tab=demo`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[2rem] bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse" />
                          <span>Live Demo</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile & Tablet Fallback Content (Always readable & tappable <= 767px without hover) */}
                <div className="md:hidden mt-3.5 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0E223D] border border-slate-200/90 dark:border-slate-700/80 shadow-xs space-y-3.5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#0D9488] dark:text-teal-300 mb-1">
                      {study.type}
                    </p>
                    <h4 className="text-lg font-extrabold text-[#0B2545] dark:text-white leading-snug font-heading">
                      {study.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {study.objective} {study.solution}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {study.deliverables.map((d, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-200 font-medium"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                        <span className="truncate">{d}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10.5px] font-mono font-medium px-2.5 py-0.5 rounded-[2rem] border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-teal-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <Link
                      href={`/portfolio/${study.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[2rem] bg-[#0B2545] text-white dark:bg-white dark:text-slate-950 font-bold text-xs"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/portfolio/${study.id}?tab=demo`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[2rem] bg-[#0D9488] text-white dark:bg-emerald-500 dark:text-slate-950 font-bold text-xs"
                    >
                      <span>Live Demo</span>
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}

          {/* ── 4. Bottom Centered Call to Action (col-span-12) ─── */}
          <div className="col-span-12 mt-8 sm:mt-10 text-center px-2">
            <Link
              href="/estimate"
              className="inline-flex items-center justify-center gap-2.5 max-w-full px-6 sm:px-8 py-3.5 rounded-[2rem] bg-white dark:bg-[#0A1628] border-2 border-[#0B2545] dark:border-[#13C6A4] text-[#0B2545] dark:text-[#13C6A4] font-bold text-xs sm:text-sm shadow-xs hover:shadow-md hover:bg-[#0B2545] dark:hover:bg-[#13C6A4] hover:text-white dark:hover:text-[#061325] transition-all duration-200 cursor-pointer text-center leading-snug"
            >
              <span>Have a specific project or thesis requirement? Request an Estimate</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
