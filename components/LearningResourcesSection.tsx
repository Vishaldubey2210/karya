import Link from 'next/link'

interface ResourceItem {
  id: string
  title: string
  category: string
  type: string
  summary: string
  href: string
  date: string
  badge: string
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'res-1',
    title: 'Research Methodology: Structuring Quantitative & Qualitative Studies',
    category: 'Academic Guide',
    type: 'Guide',
    summary: 'A step-by-step breakdown on formulating research hypotheses, data sampling protocols, and defending literature citations.',
    href: '/blogs',
    date: 'Updated Monthly',
    badge: 'Guide',
  },
  {
    id: 'res-2',
    title: 'Modern Full-Stack Architecture with Next.js 16 and PostgreSQL',
    category: 'Engineering',
    type: 'Technical Article',
    summary: 'Best practices for server components, schema design, authentication state management, and edge performance optimization.',
    href: '/blogs',
    date: 'Engineering Series',
    badge: 'Code',
  },
  {
    id: 'res-3',
    title: 'Karya Saarthi Audio Podcast: Tech Careers & Founder Insights',
    category: 'Podcast',
    type: 'Audio Series',
    summary: 'Conversations with practitioners discussing technical interview preparation, freelance systems, and emerging AI tooling.',
    href: '/podcasts',
    date: 'Bi-Weekly',
    badge: 'Audio',
  },
  {
    id: 'res-4',
    title: 'Workshops & Community Technical Sessions',
    category: 'Events',
    type: 'Workshops',
    summary: 'Interactive technical webinars covering academic writing tools, full-stack deployment, and digital marketing foundations.',
    href: '/events',
    date: 'Upcoming Sessions',
    badge: 'Live',
  },
]

export default function LearningResourcesSection() {
  return (
    <section
      aria-label="Learning and Resources"
      className="py-20 md:py-28 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      {/* Ambient background decoration */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-10 w-[500px] h-[350px] bg-indigo-50/40 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
              Knowledge Hub
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 tracking-tight"
              style={{ color: '#0f172a' }}
            >
              Learning & Resources
            </h2>
            <p
              className="text-base sm:text-lg text-slate-700 mt-3 max-w-xl font-normal"
              style={{ color: '#334155' }}
            >
              Practical guides, engineering write-ups, and audio podcasts curated by our practitioners to support your ongoing growth.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50/80 hover:bg-indigo-100/80 border border-indigo-100 px-4 py-2 rounded-xl transition-all"
            >
              <span>Browse All Resources</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESOURCES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative bg-slate-50/60 hover:bg-white rounded-2xl border border-slate-200/90 hover:border-indigo-300 p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1.5 transition-all duration-300 ease-out text-left overflow-hidden"
            >
              {/* Subtle top edge glow */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100/60">
                    {item.badge}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {item.date}
                  </span>
                </div>

                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">
                  {item.category}
                </span>
                <h3
                  className="text-base font-bold text-slate-900 mb-2.5 leading-snug group-hover:text-indigo-600 transition-colors"
                  style={{ color: '#0f172a' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal"
                  style={{ color: '#334155' }}
                >
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-indigo-600">
                <span>Explore Resource</span>
                <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
