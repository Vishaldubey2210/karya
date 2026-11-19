'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

interface ServiceCard {
  id: string
  title: string
  category: string
  description: string
  features: string[]
  href: string
  tag?: string
  accentColor?: string
  colSpan?: string
  icon: string
}

export default function ServicesBentoGrid() {
  const { t } = useLanguage()

  const servicesData: ServiceCard[] = [
    {
      id: 'solution',
      title: t('service.solution.title', 'Saarthi Solution (1,210+ Services)'),
      category: t('service.solution.category', 'Core Digital & Academic'),
      description: t('service.solution.desc', 'End-to-end execution across Software & AI Development, Academic Research, Dissertation, Technical Simulations, and Corporate Solutions.'),
      features: [
        'Full-stack web, mobile app & AI engineering',
        'Thesis, dissertation & research methodology',
        'Data science, machine learning & analytics',
        'Transparent milestone escrow & strict NDA',
      ],
      href: '/services?tab=solution',
      tag: '1,210+ Services',
      icon: '⚡',
      colSpan: 'lg:col-span-1',
    },
    {
      id: 'academic',
      title: t('service.academic.title', 'Academic and Research Support'),
      category: t('service.academic.category', 'Research & Methodology'),
      description: t('service.academic.desc', 'Methodologically rigorous guidance for students, researchers, and academicians across quantitative and qualitative domains.'),
      features: [
        'Research assistance & literature reviews',
        'Technical documentation & formatting',
        'Thesis & dissertation guidance',
        'Simulation, modeling & data analysis',
      ],
      href: '/services#academic',
      icon: '📚',
      colSpan: 'lg:col-span-1',
    },
    {
      id: 'software',
      title: t('service.software.title', 'Software and Web Development'),
      category: t('service.software.category', 'Engineering & Architecture'),
      description: t('service.software.desc', 'Production-ready digital products built with modern frameworks, high security, and scalable cloud architectures.'),
      features: [
        'Modern responsive website development',
        'Full-stack web applications & portals',
        'REST & GraphQL API integrations',
        'Cloud setup, database design & CI/CD',
      ],
      href: '/services#technical',
      icon: '💻',
      colSpan: 'lg:col-span-1',
    },
    {
      id: 'digital',
      title: t('service.digital.title', 'Digital Growth and Marketing'),
      category: t('service.digital.category', 'Search & Acquisition'),
      description: t('service.digital.desc', 'Data-driven visibility strategies designed to build organic international traffic and verifiable customer acquisition.'),
      features: [
        'Technical & International SEO architecture',
        'Conversion-focused content marketing',
        'Analytics setup & user flow reporting',
        'Targeted campaign management',
      ],
      href: '/services#marketing',
      icon: '📈',
      colSpan: 'lg:col-span-1',
    },
    {
      id: 'craft',
      title: t('service.craft.title', 'Saarthi Craft (500+ Items)'),
      category: t('service.craft.category', 'Physical Exhibits & TLM Aids'),
      description: t('service.craft.desc', 'Curated physical models, handcrafted teaching aids, working science kits, and academic exhibition files crafted by verified specialists.'),
      features: [
        'B.Ed TLM aids, chart sets & lesson plans',
        'Medical & nursing 3D anatomical models',
        'Robotics, IoT & Arduino working kits',
        'Science exhibition models & legal files',
      ],
      href: '/services?tab=craft',
      tag: '500+ Items',
      icon: '🎨',
      colSpan: 'lg:col-span-1',
    },
    {
      id: 'xpress',
      title: t('service.xpress.title', 'Saarthi Xpress (Fast Track)'),
      category: t('service.xpress.category', 'Accelerated Turnaround'),
      description: t('service.xpress.desc', 'Fast-track execution for time-critical needs, with feasibility verification before any work commences.'),
      features: [
        'Eligible quick-turnaround technical tasks',
        'Urgent code debugging & bug fixes',
        'Rapid deck & presentation formatting',
        'Time-sensitive requests subject to availability',
      ],
      href: '/saarthi-xpress',
      tag: 'Quick Delivery',
      icon: '⚡',
      colSpan: 'lg:col-span-1',
    },
  ]

  return (
    <section
      id="services"
      aria-label="Core Services Bento Grid"
      className="scroll-mt-44 md:scroll-mt-52 py-20 md:py-28 bg-slate-50 border-b border-slate-200"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1.5 rounded-full shadow-2xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
            {t('services.badge', 'Structured Solutions')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            {t('services.heading', 'Services Built for Real Outcomes')}
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-normal leading-relaxed"
            style={{ color: '#334155' }}
          >
            {t('services.subheading', 'From in-depth academic frameworks to scalable web infrastructure, explore our specialized service divisions.')}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <Link
              href="/services?tab=solution"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B2545] hover:text-[#0E9E83] bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200/80 px-4 py-1.5 rounded-full transition-colors shadow-2xs"
            >
              <span>⚡ Saarthi Solution (1,210+ Services)</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/services?tab=craft"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0E9E83] hover:text-white bg-white hover:bg-[#0E9E83] border border-[#0E9E83]/40 hover:border-[#0E9E83] px-4 py-1.5 rounded-full transition-all shadow-2xs hover:shadow-md"
            >
              <span>🎨 Saarthi Craft (500+ Items)</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/saarthi-xpress"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-700 hover:text-white bg-amber-50/80 hover:bg-amber-600 border border-amber-200/80 hover:border-amber-600 px-4 py-1.5 rounded-full transition-all shadow-2xs hover:shadow-md"
            >
              <span>⚡ Saarthi Xpress (Fast Track)</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bento Grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((card) => {
            const isSolution = card.id === 'solution'
            const isXpress = card.id === 'xpress'
            const isAcademic = card.id === 'academic'
            const isDigital = card.id === 'digital'
            const isCraft = card.id === 'craft'
            return (
              <div
                key={card.id}
                className={`${card.colSpan} relative rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 ${
                  isSolution
                    ? 'hover:border-[#0E9E83] bg-gradient-to-br from-white via-white to-teal-50/40 ring-1 ring-teal-500/10'
                    : isXpress
                    ? 'hover:border-amber-300 bg-gradient-to-br from-white via-white to-amber-50/20'
                    : isAcademic
                    ? 'hover:border-teal-300/90 bg-gradient-to-br from-white via-white to-teal-50/20'
                    : isDigital
                    ? 'hover:border-amber-300/80 bg-gradient-to-br from-white via-white to-amber-50/15'
                    : isCraft
                    ? 'hover:border-emerald-400 bg-gradient-to-br from-white via-white to-emerald-50/30'
                    : 'hover:border-[#0B2545]/40 bg-gradient-to-br from-white via-white to-slate-50/30'
                } transition-all duration-300 group focus-within:ring-2 focus-within:ring-[#0E9E83]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl p-3 rounded-2xl bg-slate-50 border border-slate-100/80 inline-block group-hover:scale-110 group-hover:bg-teal-50 group-hover:border-teal-200 transition-all duration-300 shadow-2xs">
                      {card.icon}
                    </span>
                    {card.tag && (
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-2xs ${
                        isSolution
                          ? 'bg-teal-50 text-teal-800 border border-teal-200'
                          : isCraft
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        <span className="relative flex h-1.5 w-1.5">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            isSolution ? 'bg-teal-400' : isCraft ? 'bg-emerald-400' : 'bg-amber-400'
                          }`} />
                          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                            isSolution ? 'bg-teal-600' : isCraft ? 'bg-emerald-500' : 'bg-amber-500'
                          }`} />
                        </span>
                        <span>{card.tag}</span>
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    {card.category}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#0B2545] transition-colors duration-200"
                    style={{ color: '#0f172a' }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-sm text-slate-700 leading-relaxed mb-6 font-normal"
                    style={{ color: '#334155' }}
                  >
                    {card.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {card.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-700">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          isSolution ? 'bg-teal-600' : isXpress || isDigital ? 'bg-amber-500' : isCraft ? 'bg-emerald-500' : isAcademic ? 'bg-teal-600' : 'bg-[#0B2545]'
                        }`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group/btn ${
                      isSolution
                        ? 'bg-teal-50/90 hover:bg-[#0E9E83] text-teal-900 hover:text-white border border-teal-200/90 hover:border-[#0E9E83]'
                        : isCraft
                        ? 'bg-emerald-50/90 hover:bg-[#0E9E83] text-emerald-900 hover:text-white border border-emerald-200/90 hover:border-[#0E9E83]'
                        : isXpress || isDigital
                        ? 'bg-amber-50/80 hover:bg-amber-500 text-amber-900 hover:text-white border border-amber-200/90 hover:border-amber-500'
                        : isAcademic
                        ? 'bg-teal-50/80 hover:bg-[#0E9E83] text-teal-900 hover:text-white border border-teal-200/90 hover:border-[#0E9E83]'
                        : 'bg-slate-50 hover:bg-[#0B2545] text-slate-800 hover:text-white border border-slate-200/90 hover:border-[#0B2545]'
                    }`}
                  >
                    <span>
                      {isSolution
                        ? 'Explore Saarthi Solutions'
                        : isCraft
                        ? 'Explore Craft Catalog'
                        : isXpress
                        ? 'Explore Saarthi Xpress'
                        : 'Explore Services'}
                    </span>
                    <span aria-hidden="true" className="font-bold group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                  </Link>

                  <span className="text-[11px] text-slate-400 font-medium">
                    Transparent Scope
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
