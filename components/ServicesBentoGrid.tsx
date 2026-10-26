import Link from 'next/link'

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

const SERVICES_DATA: ServiceCard[] = [
  {
    id: 'academic',
    title: 'Academic and Research Support',
    category: 'Research & Methodology',
    description: 'Methodologically rigorous guidance for students, researchers, and academicians across quantitative and qualitative domains.',
    features: [
      'Research assistance & literature reviews',
      'Technical documentation & formatting',
      'Thesis & dissertation guidance',
      'Simulation, modeling & data analysis',
    ],
    href: '/services#academic',
    icon: '📚',
    colSpan: 'md:col-span-2',
  },
  {
    id: 'software',
    title: 'Software and Web Development',
    category: 'Engineering & Architecture',
    description: 'Production-ready digital products built with modern frameworks, high security, and scalable cloud architectures.',
    features: [
      'Modern responsive website development',
      'Full-stack web applications & portals',
      'REST & GraphQL API integrations',
      'Cloud setup, database design & CI/CD',
    ],
    href: '/services#technical',
    icon: '💻',
    colSpan: 'md:col-span-1',
  },
  {
    id: 'digital',
    title: 'Digital Growth and Marketing',
    category: 'Search & Acquisition',
    description: 'Data-driven visibility strategies designed to build organic international traffic and verifiable customer acquisition.',
    features: [
      'Technical & International SEO architecture',
      'Conversion-focused content marketing',
      'Analytics setup & user flow reporting',
      'Targeted campaign management',
    ],
    href: '/services#marketing',
    icon: '📈',
    colSpan: 'md:col-span-1',
  },
  {
    id: 'xpress',
    title: 'Saarthi Xpress (Fast Track)',
    category: 'Accelerated Turnaround',
    description: 'Fast-track execution for time-critical needs, with feasibility verification before any work commences.',
    features: [
      'Eligible quick-turnaround technical tasks',
      'Urgent code debugging & bug fixes',
      'Rapid deck & presentation formatting',
      'Time-sensitive requests subject to availability',
    ],
    href: '/saarthi-xpress',
    tag: 'Quick Delivery',
    icon: '⚡',
    colSpan: 'md:col-span-2',
  },
]

export default function ServicesBentoGrid() {
  return (
    <section
      id="services"
      aria-label="Core Services Bento Grid"
      className="py-20 md:py-28 bg-slate-50 border-b border-slate-200"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full shadow-2xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Structured Solutions
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            Services Built for Real Outcomes
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 mt-3 max-w-2xl mx-auto font-normal leading-relaxed"
            style={{ color: '#334155' }}
          >
            From in-depth academic frameworks to scalable web infrastructure, explore our specialized service divisions.
          </p>

          <div className="mt-4 flex items-center justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50/70 hover:bg-indigo-100/70 px-4 py-1.5 rounded-full transition-colors"
            >
              <span>View All Service Categories</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES_DATA.map((card) => {
            const isXpress = card.id === 'xpress'
            return (
              <div
                key={card.id}
                className={`${card.colSpan} relative rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-xl hover:-translate-y-1.5 ${
                  isXpress
                    ? 'hover:border-amber-300 bg-gradient-to-br from-white via-white to-amber-50/20'
                    : 'hover:border-indigo-300/80 bg-gradient-to-br from-white via-white to-slate-50/30'
                } transition-all duration-300 group focus-within:ring-2 focus-within:ring-indigo-600`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl p-3 rounded-2xl bg-slate-50 border border-slate-100/80 inline-block group-hover:scale-110 group-hover:bg-indigo-50/60 group-hover:border-indigo-100 transition-all duration-300 shadow-2xs">
                      {card.icon}
                    </span>
                    {card.tag && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 shadow-2xs">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500" />
                        </span>
                        <span>{card.tag}</span>
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    {card.category}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200"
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
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isXpress ? 'bg-amber-500' : 'bg-indigo-600'}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={card.href}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold focus:outline-none transition-colors ${
                      isXpress
                        ? 'text-amber-600 hover:text-amber-700'
                        : 'text-indigo-600 hover:text-indigo-700'
                    }`}
                  >
                    <span>Explore Service</span>
                    <span aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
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
