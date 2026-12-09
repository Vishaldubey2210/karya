import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CASE_STUDIES } from '@/lib/portfolioData'
import { ArrowLeft, CheckCircle2, ExternalLink, Layers, ShieldCheck, Target, Wrench } from 'lucide-react'

export async function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const study = CASE_STUDIES.find((c) => c.id === slug)
  if (!study) return { title: 'Case Study Not Found | Karya Saarthi' }
  return {
    title: `${study.title} — Case Study | Karya Saarthi`,
    description: study.objective,
  }
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = CASE_STUDIES.find((c) => c.id === slug)
  if (!study) notFound()

  const related = CASE_STUDIES.filter((c) => c.id !== study.id).slice(0, 3)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F9D91] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
            <span className="px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-[#0F9D91] text-xs font-bold border border-teal-200 dark:border-teal-800">
              {study.category}
            </span>
          </div>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              {study.type} {study.badge ? `• ${study.badge}` : ''}
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              {study.title}
            </h1>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-2">
                  <Target className="w-4 h-4 text-[#0F9D91]" />
                  <span>Project Objective</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {study.objective}
                </p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-2">
                  <Wrench className="w-4 h-4 text-[#0F9D91]" />
                  <span>Solution Architecture</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {study.solution}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[#0F9D91]" />
                  <span>Verified Deliverables</span>
                </h2>
                <ul className="space-y-2">
                  {study.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 px-3.5 py-2.5 rounded-lg border border-slate-100 dark:border-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#0F9D91]" />
                  <span>Technology &amp; Methodology Stack</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0F9D91] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    All deployments follow Karya Saarthi&apos;s NDA confidentiality standard, structured milestone QA gates, and verified delivery review.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
              {study.isExternal ? (
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F9D91] text-white text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <span>Visit Live Deployment</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  href={study.link}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F9D91] text-white text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  <span>Explore Related Service</span>
                </Link>
              )}
              <Link
                href={`/estimate?service=${encodeURIComponent(study.title)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Request Similar Project Estimate
              </Link>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              More Case Studies
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/portfolio/${r.id}`}
                  className="block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-[#0F9D91] transition-colors"
                >
                  <span className="text-[11px] font-semibold text-[#0F9D91]">{r.category}</span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 mb-2 line-clamp-2">
                    {r.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {r.objective}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

