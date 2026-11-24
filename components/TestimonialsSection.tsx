'use client'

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
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dr. Priya Sharma',
    initials: 'PS',
    avatarBg: 'bg-gradient-to-br from-[#0B2545] to-[#13315C] text-white ring-2 ring-[#0B2545]/20',
    role: 'Postdoctoral Researcher',
    location: 'London, UK',
    countryFlag: '🇬🇧',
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
    avatarBg: 'bg-gradient-to-br from-[#0E9E83] to-[#0A6B59] text-white ring-2 ring-[#0E9E83]/20',
    role: 'Technical Co-Founder',
    location: 'Austin, Texas, USA',
    countryFlag: '🇺🇸',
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
    avatarBg: 'bg-gradient-to-br from-[#1E293B] to-[#334155] text-white ring-2 ring-slate-400/20',
    role: 'Senior Undergrad Scholar',
    location: 'Bengaluru, India',
    countryFlag: '🇮🇳',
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
    avatarBg: 'bg-gradient-to-br from-[#D97706] to-[#B45309] text-white ring-2 ring-amber-500/20',
    role: 'Product Lead',
    location: 'Berlin, Germany',
    countryFlag: '🇩🇪',
    institutionTag: 'HealthTech Platform',
    institutionType: 'company',
    service: 'Digital Growth & Technical SEO',
    review:
      'Our site performance and search indexation improved significantly after implementing their schema markup and Core Web Vitals optimizations. Professional and transparent approach.',
    isVerified: true,
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section
      aria-label="Client Feedback and Reviews"
      className="py-20 md:py-28 bg-slate-50 dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-200"
    >
      {/* Ambient background decoration */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] bg-teal-500/5 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-3.5 py-1.5 rounded-full shadow-xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse" />
            Verified Client Outcomes
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-[#E2E8F0] mt-2 tracking-tight"
          >
            Feedback from Those We’ve Guided
          </h2>
          <p
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed"
          >
            Real feedback from international researchers, scholars, and technical founders who collaborated with our specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 xl:gap-12">
          {TESTIMONIALS.map((item) => {
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-[#112D4E] rounded-2xl border border-slate-200/90 dark:border-slate-500/30 hover:border-[#0E9E83]/60 dark:hover:border-teal-400 p-6 sm:p-8 flex flex-col justify-between shadow-2xs hover:shadow-xl dark:shadow-teal-950/20 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Subtle elegant typographic double quote watermark */}
                <div
                  aria-hidden="true"
                  className="absolute top-4 right-5 text-6xl font-serif font-black text-slate-100 dark:text-slate-800/60 group-hover:text-teal-500/10 transition-colors pointer-events-none select-none leading-none -z-0"
                >
                  &ldquo;
                </div>

                <div className="relative z-10">
                  {/* Header: Service pill + Consistent 5-star rating in Brand Gold */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold text-teal-950 dark:text-teal-300 bg-teal-100/90 dark:bg-teal-950/70 border border-teal-300 dark:border-teal-800 px-3 py-1 rounded-full shadow-2xs">
                      {item.service}
                    </span>
                    <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current text-amber-400" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Quote */}
                  <p
                    className="text-sm sm:text-[14.5px] leading-relaxed font-medium mb-6 text-slate-700 dark:text-slate-100"
                  >
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                {/* Bottom: Modern Initials Avatar + Verified Name + Institution Tag */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3.5 relative z-10">
                  {/* Clean Modern Initials Avatar Badge */}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xs shrink-0 select-none group-hover:scale-105 transition-transform duration-200 ${item.avatarBg}`}
                    aria-label={`${item.name} initials`}
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4
                        className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#E2E8F0] group-hover:text-[#0E9E83] dark:group-hover:text-teal-400 transition-colors"
                      >
                        {item.name}
                      </h4>

                      {/* Verified Brand Teal Checkmark Badge */}
                      {item.isVerified && (
                        <span title="Verified Client Review" aria-label="Verified Client Review">
                          <svg
                            className="w-3.5 h-3.5 text-[#0E9E83] shrink-0 fill-current"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                      )}

                      <span className="text-xs">{item.countryFlag}</span>
                    </div>

                    <p
                      className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5"
                    >
                      {item.role} • {item.location}
                    </p>

                    {/* Institution / Company Tag */}
                    <div className="mt-1.5 flex items-center">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-slate-600 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 px-2.5 py-0.5 rounded-md shadow-2xs">
                        <span>{item.institutionType === 'university' ? '🏛️' : '💼'}</span>
                        <span className="truncate">{item.institutionTag}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
