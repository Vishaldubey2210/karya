'use client'

import { useEffect, useState, use, useMemo } from 'react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ALL_MARKETPLACE_SERVICES } from '@/lib/servicesData'
import { ALL_SAARTHI_CRAFT_ITEMS } from '@/lib/saarthiCraftData'
import { useCurrency } from '@/context/CurrencyContext'
import { logger } from '@/lib/logger'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  RefreshCw,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react'

interface ServiceDetail {
  id: string | number
  title: string
  slug: string
  category: string
  categoryLabel?: string
  description: string | null
  short_description: string
  price_min: number | null
  price_max: number | null
  priceRange?: string | null
  priceUSD?: number | null
  delivery_days: number
  deliveryDaysLabel?: string
  featured_image: string | null
  rating: number
  total_orders: number
  tags: string[]
  deliverables?: string[]
  audiences?: string[]
  coverTag?: string
  expert: { id: number; fullname: string; avatar_url: string | null; email?: string } | null
}

const CAT_COLORS: Record<string, string> = {
  ai: '#0F9D91',
  datascience: '#2563EB',
  cybersecurity: '#DC2626',
  quantum: '#7C3AED',
  web3: '#4F46E5',
  software: '#0284C7',
  academic: '#3B82F6',
  technical: '#8B5CF6',
  business: '#10B981',
  marketing: '#06B6D4',
  legal: '#64748B',
  design: '#EC4899',
  government: '#D97706',
  other: '#0D9488',
}

function getLocalServiceBySlug(slug: string): ServiceDetail | null {
  const m = ALL_MARKETPLACE_SERVICES.find((s) => s.slug === slug || s.id === slug)
  if (m) {
    return {
      id: m.id,
      title: m.title,
      slug: m.slug,
      category: m.category,
      categoryLabel: m.categoryLabel,
      short_description: m.shortDescription,
      description: `<p>${m.shortDescription}</p>`,
      price_min: m.priceINR_Min ?? null,
      price_max: m.priceINR_Max ?? null,
      priceRange: m.priceRange ?? m.priceStarting ?? null,
      priceUSD: m.priceUSD,
      delivery_days: m.deliveryDaysNum || 5,
      deliveryDaysLabel: m.deliveryDays,
      featured_image: m.featuredImage ?? m.imageUrl ?? null,
      rating: m.rating,
      total_orders: m.totalOrders,
      tags: [m.categoryLabel, ...(m.audiences || []).filter((a) => a !== 'all')],
      deliverables: m.deliverables || [],
      audiences: m.audiences || ['all'],
      coverTag: m.coverTag,
      expert: null,
    }
  }
  const c = ALL_SAARTHI_CRAFT_ITEMS.find(
    (x) => `craft-${x.id}` === slug || String(x.id) === slug
  )
  if (c) {
    const parsedDays = parseInt(c.deliveryDays, 10)
    return {
      id: c.id,
      title: c.title,
      slug: `craft-${c.id}`,
      category: c.category,
      categoryLabel: c.categoryLabel,
      short_description: c.description,
      description: `<p>${c.description}</p>`,
      price_min: c.minPrice ?? null,
      price_max: c.maxPrice ?? null,
      priceRange: `₹${c.minPrice.toLocaleString('en-IN')} - ₹${c.maxPrice.toLocaleString('en-IN')}`,
      priceUSD: Math.round((c.minPrice || 500) / 83),
      delivery_days: Number.isNaN(parsedDays) ? 5 : parsedDays,
      deliveryDaysLabel: c.deliveryDays,
      featured_image: c.image ?? null,
      rating: 4.9,
      total_orders: 120,
      tags: [c.categoryLabel, 'Saarthi Craft'],
      deliverables: [
        'Handcrafted, syllabus-aligned educational or display model',
        'Protective transit packaging and custom institutional labeling',
        'Assembly instructions and viva walkthrough notes',
      ],
      audiences: ['students', 'professionals', 'all'],
      coverTag: c.categoryLabel.toUpperCase(),
      expert: null,
    }
  }
  return null
}

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter()
  const { slug } = use(params)
  const { currencyCode, formatPrice } = useCurrency()

  const initialLocal = useMemo(() => getLocalServiceBySlug(slug), [slug])
  const [service, setService] = useState<ServiceDetail | null>(initialLocal)
  const [loading, setLoading] = useState(!initialLocal)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', budget: '', deadline: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    fetch(`/api/services/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active) return
        if (d?.service) {
          setService(d.service)
        } else if (!initialLocal) {
          router.push('/services')
        }
      })
      .catch((err) => {
        logger.warn('ServiceDetailPage', 'API fetch fallback to local service catalog', { slug }, err)
        if (!initialLocal && active) router.push('/services')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug, router, initialLocal])

  const relatedServices = useMemo(() => {
    if (!service) return []
    return ALL_MARKETPLACE_SERVICES.filter(
      (s) => s.category === service.category && s.slug !== service.slug
    ).slice(0, 3)
  }, [service])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setSubmitError(null)
    try {
      const res = await fetch('/api/services/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: service?.id, service_title: service?.title, ...form }),
      })
      if (!res.ok) {
        throw new Error(`Enquiry failed with status ${res.status}`)
      }
      setSent(true)
    } catch (err) {
      logger.error('ServiceDetailPage:handleSubmit', 'Failed to submit service enquiry', err, { slug })
      setSubmitError('Unable to submit right now. Please contact support@karyasaarthi.com or WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-[#0F9D91] border-t-transparent animate-spin rounded-full" />
        </div>
        <Footer />
      </div>
    )
  }

  if (!service) return null

  const catColor = CAT_COLORS[service.category] || '#1B3A6B'
  const deliverables = service.deliverables?.length
    ? service.deliverables
    : [
        'Complete requirement scoping & architecture blueprint',
        'Production-grade source code / research documentation',
        'Quality assurance testing & revision cycles',
        '1-on-1 live walkthrough & handover support',
      ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans">
      <Navbar />

      {/* Hero Header Banner */}
      <div className="bg-[#0B2545] pt-36 sm:pt-40 md:pt-44 pb-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Link href="/services" className="text-white/75 text-sm hover:text-white mb-6 inline-flex items-center gap-2 font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold capitalize"
                  style={{ background: catColor, color: 'white' }}
                >
                  {service.categoryLabel || service.category}
                </span>
                <span className="text-amber-300 text-sm font-bold inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span>{Number(service.rating || 4.9).toFixed(1)}</span>
                  <span className="text-white/65 font-normal">({service.total_orders || 120} orders)</span>
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-white/85 text-base sm:text-lg leading-relaxed">
                {service.short_description}
              </p>

              <div className="flex gap-2 flex-wrap mt-6">
                {(service.tags || []).map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full border border-white/20 text-white/85 text-xs capitalize">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing & Turnaround Summary Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-xl w-full lg:w-84 flex-shrink-0 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">
                Estimated Investment
              </p>
              <p className="text-2xl font-extrabold mb-4 text-[#0F9D91]">
                {currencyCode === 'INR'
                  ? service.priceRange || (service.price_min ? `₹${service.price_min.toLocaleString('en-IN')}+` : 'Custom Quote')
                  : service.priceUSD
                  ? `Starts ${formatPrice(service.priceUSD)}`
                  : 'Custom Quote'}
              </p>

              <div className="space-y-3.5 mb-6 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0F9D91] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {service.deliveryDaysLabel || `${service.delivery_days} Days`} Delivery
                    </p>
                    <p className="text-xs">Standard milestone turnaround</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-[#0F9D91] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Structured Revisions</p>
                    <p className="text-xs">Refined until specification match</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0F9D91] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">100% Confidential NDA</p>
                    <p className="text-xs">Full IP ownership on completion</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-3.5 bg-[#0F9D91] text-white font-bold rounded-xl hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Request Direct Proposal
                </button>
                <Link
                  href={`/estimate?service=${encodeURIComponent(service.title)}`}
                  className="w-full py-3 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Open Full Estimate Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-10">
          {/* Left Column: Detailed View */}
          <div className="flex-1 space-y-8">
            {service.featured_image && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
                <img
                  src={service.featured_image}
                  alt={service.title}
                  className="w-full max-h-[380px] object-cover"
                />
              </div>
            )}

            {/* Overview */}
            <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#0F9D91]" />
                <span>Comprehensive Service Overview</span>
              </h2>
              <div
                className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: service.description || `<p>${service.short_description}</p>`,
                }}
              />
            </section>

            {/* Key Deliverables */}
            <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-[#0F9D91]" />
                <span>What You Receive (Deliverables)</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Execution Workflow */}
            <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#0F9D91]" />
                <span>Milestone Execution Workflow</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    step: 'Phase 01',
                    title: 'Requirement & Feasibility Audit',
                    desc: 'We review your inputs, technical stack, academic/enterprise constraints, and lock clear acceptance criteria.',
                  },
                  {
                    step: 'Phase 02',
                    title: 'Architecture & Core Execution',
                    desc: 'Assigned domain specialists build the codebase, models, or research documentation in structured milestones.',
                  },
                  {
                    step: 'Phase 03',
                    title: 'Testing, Review & Revisions',
                    desc: 'Comprehensive QA checks, plagiarism/accuracy verification, and revision iterations with live progress demos.',
                  },
                  {
                    step: 'Phase 04',
                    title: 'Final Handover & Walkthrough',
                    desc: 'Complete source/document handover, deployment support, and 1-on-1 explanation session.',
                  },
                ].map((m) => (
                  <div
                    key={m.step}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40"
                  >
                    <span className="text-xs font-bold text-[#0F9D91]">{m.step}</span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 mb-1.5">{m.title}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{m.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Target Audience */}
            {service.audiences && service.audiences.length > 0 && (
              <section className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-[#0F9D91]" />
                  <span>Ideal For</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.audiences
                    .filter((a) => a !== 'all')
                    .map((aud) => (
                      <span
                        key={aud}
                        className="px-3.5 py-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-[#0F9D91] text-xs font-bold capitalize border border-teal-200 dark:border-teal-800"
                      >
                        {aud}
                      </span>
                    ))}
                </div>
              </section>
            )}

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Related Services in {service.categoryLabel || service.category}
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/services/${rel.slug}`}
                      className="block bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800 hover:border-[#0F9D91] transition-colors"
                    >
                      <span className="text-[11px] font-semibold text-[#0F9D91]">{rel.categoryLabel}</span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 mb-1.5 line-clamp-2">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{rel.shortDescription}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="w-full lg:w-96" id="enquiry-form">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-800 sticky top-28">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Project Enquiry</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Fill out the details below and our team will share a milestone proposal.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 p-6 rounded-xl text-center border border-emerald-200 dark:border-emerald-800"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <p className="font-bold text-lg mb-1">Enquiry Sent</p>
                  <p className="text-sm opacity-90">
                    We have received your requirements for {service.title}. Our team will contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200">
                      {submitError}
                    </div>
                  )}
                  <div>
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">Full Name</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">Email</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                        placeholder="you@email.com"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">WhatsApp / Phone</label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                        placeholder="+91..."
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">Estimated Budget</label>
                      <input
                        type="text"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                        placeholder="e.g. ₹15,000"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">Deadline</label>
                      <input
                        type="date"
                        value={form.deadline}
                        onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">Project Requirements</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm h-28 resize-none"
                      placeholder="Describe your project goals..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3.5 bg-[#0B2545] text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity flex justify-center items-center gap-2 cursor-pointer"
                  >
                    {sending ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white animate-spin rounded-full" />
                    ) : (
                      'Submit Enquiry'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
