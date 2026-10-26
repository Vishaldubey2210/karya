'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

interface ServiceItem {
  id: string
  title: string
  slug: string
  category: 'academic' | 'technical' | 'marketing' | 'xpress' | 'enterprise'
  categoryLabel: string
  shortDescription: string
  deliverables: string[]
  technologies: string[]
  deliveryDays: string
  badge?: string
  icon: string
}

const VERIFIED_SERVICES: ServiceItem[] = [
  // ── Academic & Research Support ──
  {
    id: 'acad-thesis',
    title: 'Master’s & Doctoral Thesis Guidance',
    slug: 'thesis-guidance',
    category: 'academic',
    categoryLabel: 'Academic & Research',
    shortDescription: 'Comprehensive chapter structuring, theoretical framing, hypothesis formulation, and defense preparation with qualified domain academics.',
    deliverables: ['Thesis chapter roadmap', 'Methodological framing', 'Literature synthesis', '1-on-1 walkthrough session'],
    technologies: ['LaTeX', 'IEEE / APA Formatting', 'Zotero', 'Mendeley'],
    deliveryDays: '10–25 days',
    badge: 'Popular',
    icon: '🎓',
  },
  {
    id: 'acad-research',
    title: 'Research Paper Methodology & Systematic Review',
    slug: 'research-methodology',
    category: 'academic',
    categoryLabel: 'Academic & Research',
    shortDescription: 'Formulate robust quantitative or qualitative research protocols, peer-review citation matrices, and statistical validation models.',
    deliverables: ['Literature search matrix', 'PRISMA review protocol', 'Statistical methodology review', 'Citation audit'],
    technologies: ['Python (Pandas / SciPy)', 'R Studio', 'SPSS', 'LaTeX'],
    deliveryDays: '7–15 days',
    icon: '🔬',
  },
  {
    id: 'acad-stats',
    title: 'Statistical Data Modeling & Simulation',
    slug: 'data-modeling-simulation',
    category: 'academic',
    categoryLabel: 'Academic & Research',
    shortDescription: 'Dataset cleaning, exploratory data analysis, hypothesis testing (ANOVA, regression, chi-square), and reproducible computational notebooks.',
    deliverables: ['Documented Jupyter notebook', 'Data visualizations', 'Summary statistical tables', 'Interpretation report'],
    technologies: ['Python', 'R', 'MATLAB', 'NumPy / Seaborn'],
    deliveryDays: '5–12 days',
    icon: '📊',
  },

  // ── Software & Web Development ──
  {
    id: 'tech-web',
    title: 'Full-Stack Web Application Engineering',
    slug: 'fullstack-web-app',
    category: 'technical',
    categoryLabel: 'Software & Web',
    shortDescription: 'Architect and deploy high-performance web applications with server components, relational databases, authentication, and responsive design.',
    deliverables: ['Clean Next.js source code', 'PostgreSQL schema & RLS', 'Responsive UI components', 'Vercel / Cloud deployment'],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    deliveryDays: '14–30 days',
    badge: 'Core Service',
    icon: '💻',
  },
  {
    id: 'tech-api',
    title: 'Custom API & Backend Architecture',
    slug: 'custom-api-backend',
    category: 'technical',
    categoryLabel: 'Software & Web',
    shortDescription: 'Build scalable RESTful and GraphQL APIs, third-party webhook integrations, payment gateways, and role-based access control (RBAC).',
    deliverables: ['REST API endpoints', 'Swagger / Postman collection', 'Authentication middleware', 'Webhook listeners'],
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    deliveryDays: '7–20 days',
    icon: '⚡',
  },
  {
    id: 'tech-uiux',
    title: 'Modern UI/UX Design & Interactive Prototypes',
    slug: 'ui-ux-design-prototyping',
    category: 'technical',
    categoryLabel: 'Software & Web',
    shortDescription: 'Content-first digital interface design with design tokens, accessible components, micro-interactions, and Figma design system handoffs.',
    deliverables: ['Figma design system', 'Interactive click prototype', 'Responsive mobile layouts', 'Developer token specs'],
    technologies: ['Figma', 'Design Systems', 'WCAG 2.1 AA', 'Tailwind Tokens'],
    deliveryDays: '5–14 days',
    icon: '🎨',
  },

  // ── Digital Growth & SEO ──
  {
    id: 'mkt-seo',
    title: 'International Technical SEO & Architecture',
    slug: 'international-technical-seo',
    category: 'marketing',
    categoryLabel: 'Digital Growth',
    shortDescription: 'Establish search presence across international markets (US, UK, CA, AU, IN) using semantic Schema.org, hreflang, and speed tuning.',
    deliverables: ['Technical audit report', 'Schema.org JSON-LD scripts', 'XML sitemap optimization', 'Core Web Vitals remediation'],
    technologies: ['Google Search Console', 'Schema.org', 'Hreflang', 'Lighthouse'],
    deliveryDays: '7–14 days',
    badge: 'High Impact',
    icon: '📈',
  },
  {
    id: 'mkt-content',
    title: 'Technical Content & Domain Authority Strategy',
    slug: 'content-authority-strategy',
    category: 'marketing',
    categoryLabel: 'Digital Growth',
    shortDescription: 'Authoritative engineering whitepapers, in-depth documentation guides, and topical authority clusters designed for organic discoverability.',
    deliverables: ['Content cluster roadmap', '4–8 authoritative articles', 'Internal linking graph', 'Meta tag architecture'],
    technologies: ['Content Clusters', 'Semantic Search', 'Markdown / MDX', 'Ahrefs'],
    deliveryDays: '10–21 days',
    icon: '📝',
  },

  // ── Saarthi Xpress ──
  {
    id: 'xpress-bugfix',
    title: 'Saarthi Xpress Critical Bug & Build Resolution',
    slug: 'xpress-bug-resolution',
    category: 'xpress',
    categoryLabel: 'Saarthi Xpress ⚡',
    shortDescription: 'Fast-track emergency technical intervention for compilation errors, database lockups, deployment failures, or urgent thesis formatting.',
    deliverables: ['Root-cause analysis', 'Verified git patch / commit', 'Pre-flight compilation check', 'Live deployment test'],
    technologies: ['Next.js / React', 'Node.js', 'SQL / Supabase', 'TypeScript'],
    deliveryDays: '24–48 hours',
    badge: 'Urgent Sprints',
    icon: '⚡',
  },
  {
    id: 'xpress-review',
    title: 'Saarthi Xpress Rapid Milestone Verification',
    slug: 'xpress-milestone-verification',
    category: 'xpress',
    categoryLabel: 'Saarthi Xpress ⚡',
    shortDescription: 'Accelerated verification sprint to evaluate code quality, security posture, and academic formatting before submission deadlines.',
    deliverables: ['Code audit checklist', 'Performance assessment', 'Actionable remediation plan', 'Direct 1-on-1 debrief'],
    technologies: ['Static Analysis', 'ESLint / Prettier', 'Turnitin / Similarity', 'Git'],
    deliveryDays: '24–72 hours',
    icon: '🚀',
  },

  // ── Enterprise & Institutional ──
  {
    id: 'ent-retainer',
    title: 'Enterprise Dedicated Technical Retainer',
    slug: 'enterprise-technical-retainer',
    category: 'enterprise',
    categoryLabel: 'Enterprise',
    shortDescription: 'Dedicated specialist squad for startups and institutional departments requiring continuous development, code reviews, and technical SLAs.',
    deliverables: ['Designated tech lead', 'Bi-weekly sprint roadmaps', 'Priority turnaround SLAs', 'Weekly progress review'],
    technologies: ['Full-Stack', 'Enterprise Architecture', 'NDA Protected', 'Dedicated Slack / Teams'],
    deliveryDays: 'Monthly Retainer',
    badge: 'Enterprise SLA',
    icon: '🏢',
  },
]

const CATEGORY_TABS = [
  { key: 'all', label: 'All Services', icon: '🌐' },
  { key: 'academic', label: 'Academic & Research', icon: '🎓' },
  { key: 'technical', label: 'Software & Web Development', icon: '💻' },
  { key: 'marketing', label: 'Digital Growth & SEO', icon: '📈' },
  { key: 'xpress', label: 'Saarthi Xpress (Fast Track)', icon: '⚡' },
  { key: 'enterprise', label: 'Enterprise Retainers', icon: '🏢' },
]

function ServicesPageContent() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [search, setSearch] = useState<string>('')
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null)
  const [estimateModalOpen, setEstimateModalOpen] = useState(false)

  // Auto-detect URL hash or hash change (e.g. /services#academic, /services#technical)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase().replace(/#/g, '')
      if (hash.includes('academic') || hash.includes('research')) {
        setActiveCategory('academic')
      } else if (hash.includes('technical') || hash.includes('software') || hash.includes('web')) {
        setActiveCategory('technical')
      } else if (hash.includes('marketing') || hash.includes('seo') || hash.includes('growth')) {
        setActiveCategory('marketing')
      } else if (hash.includes('xpress') || hash.includes('urgent') || hash.includes('fast')) {
        setActiveCategory('xpress')
      } else if (hash.includes('enterprise')) {
        setActiveCategory('enterprise')
      }
    }

    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const filteredServices = useMemo(() => {
    return VERIFIED_SERVICES.filter((svc) => {
      const matchesCat = activeCategory === 'all' || svc.category === activeCategory
      const matchesSearch =
        !search.trim() ||
        svc.title.toLowerCase().includes(search.toLowerCase()) ||
        svc.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
        svc.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      return matchesCat && matchesSearch
    })
  }, [activeCategory, search])

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-28 md:pt-36 pb-24 relative overflow-hidden">
      {/* ── Ambient Radial Atmosphere (Apple / Linear style) ─────────────── */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-indigo-50/70 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1280px] xl:max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header Banner (Centered) ─────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700 shadow-xs mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600" />
            </span>
            Karya Saarthi Solutions Catalog
          </div>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-4"
            style={{ color: '#0f172a' }}
          >
            Professional Project Solutions &amp; Engineering
          </h1>

          <p
            className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto"
            style={{ color: '#475569' }}
          >
            From postgraduate academic research synthesis to production-grade software development and international SEO — inspected, verified, and delivered by domain specialists.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-md mx-auto relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search services (e.g. Next.js, Thesis, SEO, Python)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all shadow-xs"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 pt-2">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveCategory(tab.key)
                    if (tab.key !== 'all') {
                      window.location.hash = tab.key
                    } else {
                      history.replaceState(null, '', window.location.pathname)
                    }
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/25 scale-[1.02]'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Services Grid ────────────────────────────────────────────── */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200 p-8 max-w-xl mx-auto">
            <span className="text-4xl block mb-3">🔍</span>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No services matched &quot;{search}&quot;</h3>
            <p className="text-xs text-slate-600 mb-4">
              We frequently handle custom and cross-disciplinary requirements. Share your brief directly with our specialists.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearch('')
                  setActiveCategory('all')
                }}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Clear Filters
              </button>
              <Link
                href="/contact?type=custom"
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
              >
                Request Custom Service →
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((svc) => (
              <div
                key={svc.id}
                className="group relative bg-white rounded-3xl border border-slate-200/90 hover:border-indigo-300 p-7 sm:p-8 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1.5 transition-all duration-300 ease-out overflow-hidden text-left"
              >
                {/* Subtle top edge glow on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  {/* Category + Timeline */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-2.5 py-1 rounded-md">
                      <span>{svc.icon}</span>
                      <span>{svc.categoryLabel}</span>
                    </span>

                    <span className="text-[11px] text-slate-500 font-mono font-medium">
                      ⏱ {svc.deliveryDays}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-indigo-950 transition-colors leading-snug mb-3"
                    style={{ color: '#0f172a' }}
                  >
                    {svc.title}
                  </h3>

                  {/* Short Description */}
                  <p
                    className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6"
                    style={{ color: '#475569' }}
                  >
                    {svc.shortDescription}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="mb-6 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-700 block mb-2">
                      Verified Deliverables:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {svc.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-500 font-bold flex-shrink-0">✓</span>
                          <span className="leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies / Methods */}
                  <div className="mb-6">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-2">
                      Tools &amp; Frameworks:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {svc.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80 group-hover:bg-indigo-50/60 group-hover:border-indigo-200/60 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/contact?type=${svc.category}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs text-center shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Request Estimate</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <a
                    href={`https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20am%20interested%20in%20${encodeURIComponent(svc.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-xs font-semibold transition-colors flex items-center justify-center"
                    title="Direct WhatsApp Chat"
                  >
                    <span>💬</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Bottom Custom Scope Banner ───────────────────────────────── */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-300 bg-white/10 px-3 py-1 rounded-full inline-block mb-2">
              Cross-Disciplinary Requirements
            </span>
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Don’t see your exact project listed?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-normal leading-relaxed">
              We routinely craft custom solutions across computer science, engineering, business data, and academic research. Tell our technical leads what you need.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/contact?type=custom"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-105 whitespace-nowrap text-center"
            >
              Consult with an Expert →
            </Link>
            <a
              href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20have%20a%20custom%20project%20requirement."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition-all whitespace-nowrap text-center"
            >
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-white pt-36 text-center text-slate-500 text-sm">Loading Services Catalog...</div>}>
        <ServicesPageContent />
      </Suspense>
      <Footer />
    </>
  )
}
