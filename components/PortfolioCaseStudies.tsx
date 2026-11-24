'use client'

import { useState } from 'react'
import Link from 'next/link'
import PortfolioLiveDemoModal from './PortfolioLiveDemoModal'

interface CaseStudy {
  id: string
  title: string
  category: string
  filterKey: 'flagship' | 'engineering' | 'academic' | 'digital' | 'xpress'
  type: string
  objective: string
  solution: string
  technologies: string[]
  deliverables: string[]
  link: string
  isExternal?: boolean
  isFeatured?: boolean
  badge?: string
}

const CATEGORIES = [
  { id: 'all', label: 'All Projects (5)' },
  { id: 'flagship', label: '⭐ Flagship Platform' },
  { id: 'engineering', label: '💻 Web Engineering' },
  { id: 'academic', label: '📚 Academic Research' },
  { id: 'digital', label: '📈 Digital Growth' },
  { id: 'xpress', label: '⚡ Saarthi Xpress' },
]

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'karyasaarthi-net',
    title: 'Karya Saarthi | Real Work. Real Learning. Real Growth.',
    category: 'Flagship Platform',
    filterKey: 'flagship',
    type: 'Production Web Application',
    objective:
      'Engineer and deploy a comprehensive digital ecosystem that connects students, researchers, and enterprises with structured project execution, specialized mentorship, and verified deliverables.',
    solution:
      'Architected and launched the official high-performance Next.js 16 web platform with multi-domain service catalogs, live consultation scheduling, verified legal credentials, and real-time execution tracking.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Supabase PostgreSQL',
      'Vercel Edge Network',
      'Razorpay Payments',
    ],
    deliverables: [
      'Official Public Portal',
      'Interactive Catalog Engine',
      'Automated Invoicing & Booking',
      'Global Currency & WhatsApp Sync',
    ],
    link: 'https://www.karyasaarthi.net/',
    isExternal: true,
    isFeatured: true,
    badge: 'Live Production',
  },
  {
    id: 'fullstack-portal',
    title: 'Enterprise Project Management & Client Portal',
    category: 'Full-Stack Web Engineering',
    filterKey: 'engineering',
    type: 'Core Platform Engineering',
    objective:
      'Build a unified multi-tenant platform for tracking project deliverables, client communications, milestone approvals, and role-based staff workspaces.',
    solution:
      'Engineered a modern Next.js 16 application with Supabase PostgreSQL, row-level security, real-time status updates, and a responsive design system.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    deliverables: ['Client dashboard', 'Admin portal', 'Specialist delivery pipeline', 'RBAC security'],
    link: '/services#technical',
  },
  {
    id: 'research-framework',
    title: 'Academic Research & Technical Synthesis System',
    category: 'Academic & Research Support',
    filterKey: 'academic',
    type: 'Methodology & Technical Writing',
    objective:
      'Assist postgraduate researchers with literature review synthesis, statistical data modeling, and peer-review-standard technical documentation.',
    solution:
      'Designed a structured research support workflow pairing academic specialists with researchers, delivering comprehensive analysis and 1-on-1 methodology walkthroughs.',
    technologies: ['LaTeX', 'Python (Pandas / NumPy)', 'Statistical Modeling', 'IEEE / APA Formatting'],
    deliverables: ['Literature matrix', 'Data visualization', 'Thesis chapters', 'Defense preparation'],
    link: '/services#academic',
  },
  {
    id: 'global-seo',
    title: 'International SEO & Content Architecture',
    category: 'Digital Growth',
    filterKey: 'digital',
    type: 'Technical SEO & Performance',
    objective:
      'Establish a strong organic search presence globally, driving high-quality traffic across international markets through white-hat SEO strategies.',
    solution:
      'Implemented semantic Schema.org structured data, dynamic XML sitemaps, localized hreflang tags, and optimized Core Web Vitals for maximum search visibility.',
    technologies: ['Schema.org JSON-LD', 'Hreflang', 'Next.js App Router', 'Google Search Console'],
    deliverables: ['Search audit', 'Structured data architecture', 'Content clusters', 'Core Web Vitals tuning'],
    link: '/services#marketing',
  },
  {
    id: 'xpress-delivery',
    title: 'Saarthi Xpress Rapid Turnaround Module',
    category: 'Saarthi Xpress',
    filterKey: 'xpress',
    type: 'Agile Rapid Deployment',
    objective:
      'Provide a predictable mechanism for urgent, time-sensitive technical and academic tasks with guaranteed feasibility checks before acceptance.',
    solution:
      'Created an accelerated scoping pipeline with designated sprint leads to assess, execute, and deliver verified outputs on tight deadlines.',
    technologies: ['Agile Sprints', 'Rapid QA Testing', 'Express Component Delivery'],
    deliverables: ['Feasibility assessment', 'Expedited build sprint', 'Rapid verification review'],
    link: '/saarthi-xpress',
  },
]

export default function PortfolioCaseStudies() {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [activeModal, setActiveModal] = useState<{
    study: CaseStudy
    initialTab: 'case-study' | 'demo'
  } | null>(null)

  const filteredStudies =
    activeTab === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterKey === activeTab)

  return (
    <section
      id="portfolio"
      aria-label="Portfolio and Case Studies"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50/50 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-200"
    >
      {/* Ambient background decoration */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-slate-100/70 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Centered Header ("Beech me") ───────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0B2545] dark:text-teal-300 bg-[#0B2545]/5 dark:bg-teal-950/60 border border-[#0B2545]/15 dark:border-teal-800 px-3.5 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83]" />
              Real Work &amp; Transparent Solutions
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-3.5 py-1.5 rounded-full shadow-2xs">
              💼 View Our Portfolio &amp; Live Demos
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-[#E2E8F0] tracking-tight"
          >
            Featured Work &amp; Case Studies
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 mt-3 font-normal max-w-2xl mx-auto leading-relaxed"
          >
            Inspect how we approach complex challenges across live production platforms, engineering, academic research, and international digital growth.
          </p>

          {/* Clean Subtle NDA Trust Badge */}
          <div className="mt-4 flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400 bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full font-medium shadow-2xs">
              <span className="text-xs">🔒</span>
              <span>Client anonymity protected under strict NDA</span>
            </span>
          </div>
        </div>

        {/* ── Centered Category Filter Tabs ───────────────────── */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-md shadow-slate-900/20 scale-105'
                    : 'bg-white text-slate-700 border border-slate-200 dark:bg-slate-800/70 dark:text-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:text-slate-900 dark:hover:text-white shadow-2xs'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* ── Case Studies Grid ───────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredStudies.map((study) => {
            const isFeatured = Boolean(study.isFeatured)

            return (
              <div
                key={study.id}
                className={`group relative bg-white dark:bg-[#112D4E] rounded-3xl border ${
                  isFeatured
                    ? 'md:col-span-2 border-slate-300 dark:border-slate-500/40 bg-gradient-to-br from-white via-slate-50/50 to-white dark:from-[#112D4E] dark:via-[#163864] dark:to-[#112D4E] shadow-md hover:border-[#0E9E83] dark:hover:border-teal-400 p-7 sm:p-9'
                    : 'border-slate-200/90 dark:border-slate-500/30 hover:border-[#0B2545]/40 dark:hover:border-teal-500/50 p-7 sm:p-8 shadow-xs'
                } flex flex-col justify-between hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden`}
              >
                {/* Subtle top edge shimmer */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    isFeatured
                      ? 'from-[#0E9E83] via-[#0B2545] to-[#0E9E83] opacity-90'
                      : 'from-transparent via-[#0E9E83] to-transparent opacity-0 group-hover:opacity-100'
                  } transition-opacity duration-300`}
                />

                <div>
                  {/* Category Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-bold text-[#0B2545] dark:text-teal-300 uppercase tracking-wider bg-teal-50 dark:bg-teal-950/80 border border-teal-200 dark:border-teal-800 px-3 py-1 rounded-md shadow-2xs">
                        {study.category}
                      </span>
                      {study.badge && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 px-3 py-1 rounded-full shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          {study.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {study.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-bold text-slate-900 dark:text-[#E2E8F0] group-hover:text-[#0B2545] dark:group-hover:text-teal-300 transition-colors mb-5 ${
                      isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                  >
                    {study.title}
                  </h3>

                  {/* Body Content */}
                  <div
                    className={
                      isFeatured
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6'
                        : 'space-y-3.5 mb-6'
                    }
                  >
                    {/* Objectives & Solution */}
                    <div
                      className={
                        isFeatured
                          ? 'lg:col-span-7 space-y-3.5 text-xs sm:text-sm text-gray-800 dark:text-slate-200 leading-relaxed font-normal'
                          : 'space-y-3.5 text-xs sm:text-sm text-gray-800 dark:text-slate-200 leading-relaxed font-normal'
                      }
                    >
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1E34] border border-slate-300 dark:border-slate-700/80 shadow-2xs">
                        <span className="font-bold text-slate-900 dark:text-white block mb-1.5 text-xs sm:text-sm">
                          Objective:
                        </span>
                        <p className="text-slate-700 dark:text-slate-200 font-medium text-xs sm:text-sm leading-relaxed">
                          {study.objective}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1E34] border border-slate-300 dark:border-slate-700/80 shadow-2xs">
                        <span className="font-bold text-slate-900 dark:text-white block mb-1.5 text-xs sm:text-sm">
                          Solution:
                        </span>
                        <p className="text-slate-700 dark:text-slate-200 font-medium text-xs sm:text-sm leading-relaxed">
                          {study.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tech Pills & Deliverables */}
                    <div
                      className={
                        isFeatured
                          ? 'lg:col-span-5 flex flex-col justify-between space-y-4'
                          : 'space-y-4'
                      }
                    >
                      {/* Tech Pills */}
                      <div>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block mb-2">
                          Technologies &amp; Architecture:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {study.technologies.map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#132238] text-slate-800 dark:text-teal-300 border border-slate-300/80 dark:border-slate-700/80 shadow-2xs hover:border-slate-400 dark:hover:border-teal-400 hover:bg-slate-200/80 dark:hover:bg-[#1a2e4c] transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0E1E34] border border-slate-300 dark:border-slate-700/80 shadow-2xs">
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block mb-2">
                          Verified Deliverables:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          {study.deliverables.map((d, idx) => (
                            <div key={idx} className="flex items-center gap-1.5">
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                              <span className="truncate">{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions with Explicit Dual CTAs */}
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ study, initialTab: 'case-study' })}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white font-semibold text-xs sm:text-sm shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border border-transparent"
                    >
                      <span>View Case Study</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal({ study, initialTab: 'demo' })}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-semibold text-xs sm:text-sm shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border border-transparent"
                    >
                      <span className="w-2 h-2 rounded-full bg-white dark:bg-slate-950 animate-pulse" />
                      <span>Live Demo &rarr;</span>
                    </button>
                  </div>

                  <span className="text-[11px] sm:text-xs font-bold text-[#0B2545] dark:text-teal-400">
                    {study.isExternal ? 'Live Production Deployment' : 'Verified Blueprint'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Bottom Centered Call to Action ──────────────────── */}
        <div className="mt-14 text-center px-2">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 max-w-full px-4 sm:px-6 py-3 rounded-2xl bg-white dark:bg-[#0A1628] border-2 border-[#0B2545] dark:border-teal-500 text-[#0B2545] dark:text-teal-300 font-bold text-xs sm:text-sm shadow-xs hover:shadow-md hover:bg-[#0B2545] dark:hover:bg-teal-500 hover:text-white dark:hover:text-[#060F1E] transition-all cursor-pointer text-center leading-snug"
          >
            <span>Have a specific project or thesis requirement? Request an Estimate</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* ── Interactive Case Study & Live Demo Modal for Projects ── */}
      <PortfolioLiveDemoModal
        study={activeModal?.study || null}
        initialTab={activeModal?.initialTab || 'case-study'}
        onClose={() => setActiveModal(null)}
      />
    </section>
  )
}
