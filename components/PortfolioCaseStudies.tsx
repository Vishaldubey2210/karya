'use client'

import { useState } from 'react'
import Link from 'next/link'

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
    deliverables: ['Client dashboard', 'Admin portal', 'Vendor onboarding pipeline', 'RBAC security'],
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
      'Establish organic search presence across target international markets including the US, UK, Canada, and India without low-quality doorway pages.',
    solution:
      'Implemented semantic Schema.org structured data, dynamic XML sitemaps, localized hreflang tags, and Core Web Vitals performance tuning.',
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

  const filteredStudies =
    activeTab === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterKey === activeTab)

  return (
    <section
      id="portfolio"
      aria-label="Portfolio and Case Studies"
      className="py-20 md:py-28 bg-slate-50/50 border-b border-slate-200 relative overflow-hidden"
    >
      {/* Ambient background decoration */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Centered Header ("Beech me") ───────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full shadow-2xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Real Work &amp; Transparent Solutions
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            Featured Work &amp; Case Studies
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 font-normal max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#334155' }}
          >
            Inspect how we approach complex challenges across live production platforms, engineering, academic research, and international digital growth.
          </p>

          {/* Centered Legal NDA Badge */}
          <div className="mt-4 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200/90 px-4 py-1.5 rounded-full shadow-2xs">
              <span>🔒</span>
              <span className="font-medium">Client anonymity protected under strict NDA</span>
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
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-slate-900 shadow-2xs'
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
                className={`group relative bg-white rounded-3xl border ${
                  isFeatured
                    ? 'md:col-span-2 border-indigo-200/90 bg-linear-to-br from-white via-indigo-50/25 to-white shadow-md hover:border-indigo-400 p-7 sm:p-9'
                    : 'border-slate-200/90 hover:border-indigo-300 p-7 sm:p-8 shadow-xs'
                } flex flex-col justify-between hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden`}
              >
                {/* Subtle top edge shimmer */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${
                    isFeatured
                      ? 'from-emerald-400 via-indigo-500 to-emerald-400 opacity-90'
                      : 'from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100'
                  } transition-opacity duration-300`}
                />

                <div>
                  {/* Category Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-xs font-semibold text-indigo-700 uppercase tracking-wider bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-md">
                        {study.category}
                      </span>
                      {study.badge && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {study.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {study.type}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-bold text-slate-900 group-hover:text-indigo-950 transition-colors mb-5 ${
                      isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                    style={{ color: '#0f172a' }}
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
                          ? 'lg:col-span-7 space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal'
                          : 'space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal'
                      }
                    >
                      <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                        <span className="font-bold text-slate-900 block mb-1">
                          Objective:
                        </span>
                        <p className="text-slate-600 font-normal">
                          {study.objective}
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                        <span className="font-bold text-slate-900 block mb-1">
                          Solution:
                        </span>
                        <p className="text-slate-600 font-normal">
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
                        <span className="text-xs font-semibold text-slate-700 block mb-2">
                          Technologies &amp; Architecture:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {study.technologies.map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100/90 text-slate-700 border border-slate-200/80 group-hover:bg-indigo-50/60 group-hover:border-indigo-200 transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Deliverables Checklist */}
                      <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80">
                        <span className="text-xs font-semibold text-slate-700 block mb-2">
                          Verified Deliverables:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 font-medium">
                          {study.deliverables.map((d, idx) => (
                            <div key={idx} className="flex items-center gap-1.5">
                              <span className="text-emerald-600 font-bold">✓</span>
                              <span className="truncate">{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  {study.isExternal ? (
                    <a
                      href={study.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-xs hover:shadow-md transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <span>🌐 Visit Live Platform (karyasaarthi.net)</span>
                      <span
                        aria-hidden="true"
                        className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={study.link}
                      className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1.5 group-hover:text-indigo-700"
                    >
                      <span>Explore Relevant Capabilities</span>
                      <span
                        aria-hidden="true"
                        className="group-hover:translate-x-1.5 transition-transform duration-200"
                      >
                        →
                      </span>
                    </Link>
                  )}

                  <span className="text-[11px] text-slate-500 font-medium">
                    {study.isExternal
                      ? 'Live Production Deployment'
                      : 'Verified Blueprint'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Bottom Centered Call to Action ──────────────────── */}
        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-indigo-200 text-indigo-700 font-bold text-sm shadow-xs hover:shadow-md hover:border-indigo-400 hover:bg-indigo-50/50 transition-all"
          >
            <span>Have a specific project or thesis requirement? Request an Estimate</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
