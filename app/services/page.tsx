'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageCTABanner from '@/components/PageCTABanner'


interface Service {
  id: number
  title: string
  slug: string
  category: string
  short_description: string
  price_min: number | null
  price_max: number | null
  delivery_days: number
  featured_image: string | null
  rating: number
  total_orders: number
  is_featured: boolean
  tags: string[]
  expert: { id: number; fullname: string; avatar_url: string | null } | null
}

const CATEGORIES = [
  { key: 'all',        label: 'All Services',   icon: '🏷️' },
  { key: 'academic',   label: 'Academic',       icon: '🎓' },
  { key: 'technical',  label: 'Technical',      icon: '💻' },
  { key: 'business',   label: 'Business',       icon: '💼' },
  { key: 'government', label: 'Government',     icon: '🏛️' },
  { key: 'design',     label: 'Design',         icon: '🎨' },
  { key: 'marketing',  label: 'Marketing',      icon: '📣' },
  { key: 'legal',      label: 'Legal',          icon: '⚖️' },
  { key: 'other',      label: 'Other',          icon: '📁' },
]

// Audience filter labels
const AUDIENCE_TABS = [
  { key: 'all',           label: 'All Services',      icon: '🌐' },
  { key: 'student',       label: 'For Students',      icon: '🎓' },
  { key: 'professional',  label: 'For Professionals', icon: '👨‍💼' },
  { key: 'business',      label: 'For Businesses',    icon: '🏢' },
  { key: 'government',    label: 'For Government',    icon: '🏛️' },
] as const

const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured' },
  { key: 'popular', label: 'Most Popular' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'delivery', label: 'Fastest Delivery' },
]

const CAT_COLORS: Record<string, string> = {
  academic: '#3B82F6',
  technical: '#8B5CF6',
  business: '#10B981',
  government: '#F59E0B',
  design: '#EC4899',
  marketing: '#EF4444',
  legal: '#6B7280',
  other: '#64748B',
}

// Normalize category for comparison (handles both 'Academic' and 'academic')
function normCat(cat: string) { return cat.toLowerCase() }

function StarRating({ value }: { value: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} style={{ fontSize: 11, color: s <= Math.round(value) ? '#f59e0b' : 'var(--color-hairline)' }}>★</span>
      ))}
      <span style={{ fontSize: 11, color: 'var(--color-ink-muted)', marginLeft: 4 }}>({value > 0 ? value.toFixed(1) : 'New'})</span>
    </div>
  )
}

function ServiceCard({ service, wishlisted, onWishlist, onEnquire }: {
  service: Service
  wishlisted: boolean
  onWishlist: (id: number) => void
  onEnquire: (s: Service) => void
}) {
  const catColor = CAT_COLORS[normCat(service.category)] || CAT_COLORS.other

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, rgba(20, 22, 32, 0.85) 0%, rgba(10, 11, 16, 0.95) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        backdropFilter: 'blur(10px)',
      }}
      className="svc-card glass-card hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:-translate-y-1.5"
    >
      {/* Image / Placeholder — portrait aspect for poster-style images */}
      <div className="relative overflow-hidden flex items-center justify-center"
        style={{
          aspectRatio: '3/4',
          background: `linear-gradient(135deg, ${catColor}20, rgba(10,11,16,0.8))`
        }}>
        {service.featured_image ? (
          <Image src={service.featured_image} alt={service.title} fill sizes="(max-width: 768px) 100vw, 400px" className="object-contain transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <span className="text-6xl opacity-30 drop-shadow-md">
            {CATEGORIES.find(c => c.key === normCat(service.category))?.icon || '📁'}
          </span>
        )}

        {service.is_featured && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #f59e0b)', boxShadow: '0 0 12px rgba(255, 107, 53, 0.6)' }}>
            ⭐ Featured
          </div>
        )}

        {/* Wishlist btn */}
        <button
          onClick={() => onWishlist(service.id)}
          style={{
            position: 'absolute', top: 10, right: 10,
            width: 34, height: 34, borderRadius: '50%',
            backgroundColor: 'rgba(10, 11, 16, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, cursor: 'pointer',
            transition: 'transform 0.15s, border-color 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          aria-label="Wishlist toggle"
        >
          {wishlisted ? '❤️' : '🤍'}
        </button>
      </div>

      <div style={{ padding: '20px 20px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Category + delivery */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'capitalize', padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: `${catColor}25`, color: catColor, border: `1px solid ${catColor}50` }}>
            {service.category}
          </span>
          <span style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.65)', fontWeight: 600 }}>🕐 {service.delivery_days}d delivery</span>
        </div>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-display)', marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4 }}>
          {service.title}
        </h3>
        <p style={{ fontSize: 12.5, color: 'rgba(255, 255, 255, 0.65)', flex: 1, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.55 }}>
          {service.short_description}
        </p>
        {service.expert && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, paddingTop: 12, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#ffffff', flexShrink: 0 }}>
              {service.expert.fullname.charAt(0)}
            </div>
            <span style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.7)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>
              {service.expert.fullname}
            </span>
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <button
            onClick={() => onEnquire(service)}
            className="btn-neon-glow"
            style={{ width: '100%', padding: '10px 16px', borderRadius: 'var(--radius-md)', fontSize: 13, fontWeight: 700, cursor: 'pointer', textAlign: 'center' }}
          >
            Enquire Now →
          </button>
        </div>
      </div>
    </div>
  )
}


function EnquiryModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', budget: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      await fetch('/api/services/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: service.id, ...form }),
      })
      setSent(true)
    } catch {} finally { setSending(false) }
  }

  const mInp: React.CSSProperties = {
    display: 'block', width: '100%', boxSizing: 'border-box',
    padding: '11px 14px', borderRadius: 'var(--radius-md)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: '#ffffff', fontSize: 13, outline: 'none',
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="card-colorful-border" style={{ padding: '32px 28px', width: '100%', maxWidth: 460, maxHeight: '90vh', overflowY: 'auto', borderRadius: 'var(--radius-xl)' }}>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-display)', marginBottom: 8 }}>Enquiry Sent!</h3>
            <p style={{ fontSize: 13.5, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 24 }}>We&apos;ll get back to you with custom milestones within 24 hours.</p>
            <button onClick={onClose} className="btn-neon-glow" style={{ padding: '10px 28px', fontSize: 13 }}>Close Window</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#ffffff', fontFamily: 'var(--font-display)' }}>📩 Send Enquiry</h3>
              <button onClick={onClose} style={{ fontSize: 18, color: 'rgba(255, 255, 255, 0.5)', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
            </div>
            <p style={{ fontSize: 12.5, color: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.25)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 18, fontWeight: 600 }}>
              ⚡ {service.title}
            </p>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', required: true },
                { key: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', required: true },
                { key: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: false },
                { key: 'budget', label: 'Budget Estimate (₹)', type: 'text', placeholder: 'e.g. 5000 – 10000', required: false },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} required={f.required} value={form[f.key as keyof typeof form]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} style={mInp} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Project Description</label>
                <textarea rows={3} placeholder="Describe your timeline, scope, or requirements…" value={form.message} onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))} style={{ ...mInp, resize: 'none' }} />
              </div>
              <button type="submit" disabled={sending} className="btn-neon-glow" style={{ padding: '13px', width: '100%', fontSize: 14, fontWeight: 700, cursor: 'pointer', opacity: sending ? 0.6 : 1, textAlign: 'center' }}>
                {sending ? '⏳ Submitting…' : '🚀 Submit Enquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

const FALLBACK_SERVICES: Service[] = [
  {
    id: 1,
    title: "Master's & PhD Thesis Writing",
    slug: 'thesis-writing',
    category: 'academic',
    short_description: 'Complete research methodology, literature review, data analysis with Turnitin report (<5% plagiarism) and viva defense prep.',
    price_min: 15000,
    price_max: 25000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.9,
    total_orders: 540,
    is_featured: true,
    tags: ['student', 'academic', 'research', 'thesis'],
    expert: { id: 101, fullname: 'Dr. Mukhopadhyay (PhD, IITD)', avatar_url: null }
  },
  {
    id: 2,
    title: 'Research Paper Publication (IEEE / Scopus)',
    slug: 'research-paper-publication',
    category: 'academic',
    short_description: 'End-to-end manuscript drafting, IEEE/Scopus formatting, peer review response, and publication assistance.',
    price_min: 8000,
    price_max: 18000,
    delivery_days: 7,
    featured_image: null,
    rating: 4.95,
    total_orders: 380,
    is_featured: true,
    tags: ['student', 'professional', 'academic', 'scopus'],
    expert: { id: 102, fullname: 'Prof. Ananya Sen', avatar_url: null }
  },
  {
    id: 3,
    title: 'Full-Stack Web & SaaS Development',
    slug: 'web-development',
    category: 'technical',
    short_description: 'Production-ready Next.js, React, Node.js, and Supabase web applications with custom database architecture and payment gateways.',
    price_min: 12000,
    price_max: 35000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.92,
    total_orders: 420,
    is_featured: true,
    tags: ['student', 'business', 'technical', 'nextjs'],
    expert: { id: 103, fullname: 'Karya Tech Engineering', avatar_url: null }
  },
  {
    id: 4,
    title: 'Mobile App Development (iOS & Android)',
    slug: 'mobile-app-development',
    category: 'technical',
    short_description: 'Cross-platform Flutter & React Native apps with real-time push notifications, offline syncing, and App Store publishing.',
    price_min: 18000,
    price_max: 45000,
    delivery_days: 10,
    featured_image: null,
    rating: 4.88,
    total_orders: 210,
    is_featured: true,
    tags: ['business', 'technical', 'mobile'],
    expert: { id: 104, fullname: 'App Studio Lead', avatar_url: null }
  },
  {
    id: 5,
    title: 'SEO & Performance Digital Marketing',
    slug: 'digital-marketing-seo',
    category: 'marketing',
    short_description: 'Rank #1 on Google with high-intent keywords, technical SEO audits, Meta & Google Ads optimization, and organic lead funnels.',
    price_min: 7500,
    price_max: 20000,
    delivery_days: 4,
    featured_image: null,
    rating: 4.9,
    total_orders: 310,
    is_featured: true,
    tags: ['business', 'marketing', 'seo'],
    expert: { id: 105, fullname: 'Growth & SEO Squad', avatar_url: null }
  },
  {
    id: 6,
    title: '3D Blender Design & High-End Motion VFX',
    slug: '3d-design-video-editing',
    category: 'design',
    short_description: 'Photorealistic 3D product renders, Blender animation, 4K promotional video reels, and broadcast motion graphics.',
    price_min: 6000,
    price_max: 18000,
    delivery_days: 3,
    featured_image: null,
    rating: 4.93,
    total_orders: 280,
    is_featured: true,
    tags: ['business', 'professional', 'design', '3d'],
    expert: { id: 106, fullname: 'Creative Media Studio', avatar_url: null }
  },
  {
    id: 7,
    title: 'AI Integration & Custom LLM Automation',
    slug: 'ai-integration-automation',
    category: 'technical',
    short_description: 'Connect OpenAI, Gemini, and Claude models to your business workflows, build automated customer support bots, and Python pipelines.',
    price_min: 15000,
    price_max: 40000,
    delivery_days: 6,
    featured_image: null,
    rating: 4.96,
    total_orders: 190,
    is_featured: true,
    tags: ['business', 'professional', 'technical', 'ai'],
    expert: { id: 107, fullname: 'AI Innovations Lab', avatar_url: null }
  },
  {
    id: 8,
    title: 'Assignment Help & Handmade Projects',
    slug: 'assignment-help-handmade',
    category: 'academic',
    short_description: 'Detailed step-by-step academic assignments, engineering lab files, thesis PPT presentations, and custom handmade working models.',
    price_min: 1500,
    price_max: 6000,
    delivery_days: 2,
    featured_image: null,
    rating: 4.89,
    total_orders: 620,
    is_featured: true,
    tags: ['student', 'academic'],
    expert: { id: 108, fullname: 'Academic Mentors Group', avatar_url: null }
  },
  {
    id: 9,
    title: 'Study Abroad SOP, LOR & Visa Guidance',
    slug: 'study-abroad-consulting',
    category: 'academic',
    short_description: 'Ivy League, Russell Group & top global university applications: Statement of Purpose (SOP), Letters of Recommendation & mock visa interviews.',
    price_min: 5000,
    price_max: 15000,
    delivery_days: 3,
    featured_image: null,
    rating: 4.94,
    total_orders: 290,
    is_featured: true,
    tags: ['student', 'professional', 'academic', 'global'],
    expert: { id: 109, fullname: 'Global Admissions Council', avatar_url: null }
  },
  {
    id: 10,
    title: 'Government MSME, Startup Pitch & GeM Filing',
    slug: 'government-business-solutions',
    category: 'government',
    short_description: 'Government portal compliance, GeM tender filings, DPIIT startup recognition, and investor-ready financial pitch decks.',
    price_min: 10000,
    price_max: 30000,
    delivery_days: 5,
    featured_image: null,
    rating: 4.91,
    total_orders: 175,
    is_featured: true,
    tags: ['business', 'government', 'compliance'],
    expert: { id: 110, fullname: 'Govt & Enterprise Legal Team', avatar_url: null }
  },
  {
    id: 11,
    title: 'Brand Identity, UI/UX & Logo Design System',
    slug: 'brand-identity-uiux',
    category: 'design',
    short_description: 'Figma interactive prototypes, design systems, modern vector logo packages, brand guidelines, and mobile UX audits.',
    price_min: 5000,
    price_max: 16000,
    delivery_days: 4,
    featured_image: null,
    rating: 4.87,
    total_orders: 340,
    is_featured: true,
    tags: ['business', 'student', 'design'],
    expert: { id: 111, fullname: 'Design Architects Lead', avatar_url: null }
  },
  {
    id: 12,
    title: 'Legal Contracts, NDAs & Commercial Agreements',
    slug: 'legal-contracts-nda',
    category: 'legal',
    short_description: 'Vetted by qualified legal advocates: vendor contracts, client service agreements, employment policies, and mutual NDAs.',
    price_min: 4000,
    price_max: 12000,
    delivery_days: 2,
    featured_image: null,
    rating: 4.95,
    total_orders: 230,
    is_featured: true,
    tags: ['business', 'professional', 'legal'],
    expert: { id: 112, fullname: 'Adv. Saloni Kumari & Associates', avatar_url: null }
  }
]

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>(FALLBACK_SERVICES)
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(FALLBACK_SERVICES.length)
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [wishlist, setWishlist] = useState<Set<number>>(new Set())
  const [enquireService, setEnquireService] = useState<Service | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [audience, setAudience] = useState<'all' | 'student' | 'professional' | 'business' | 'government'>('all')


  const fetchServices = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({
      category, sort, page: page.toString(), limit: '12',
      ...(search ? { q: search } : {}),
      ...(audience !== 'all' ? { audience } : {}),
    })
    try {
      const res = await fetch(`/api/services?${params}`)
      const data = await res.json()
      setServices(data.services || [])
      setTotal(data.total || 0)
    } catch {} finally { setLoading(false) }
  }, [category, sort, search, page, audience])

  useEffect(() => { fetchServices() }, [fetchServices])

  // Load wishlist
  useEffect(() => {
    fetch('/api/services/wishlist')
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d?.wishlist) setWishlist(new Set(d.wishlist)) })
      .catch(() => {})
  }, [])

  const toggleWishlist = async (serviceId: number) => {
    const res = await fetch('/api/services/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ service_id: serviceId }),
    })
    if (res.ok) {
      const data = await res.json()
      setWishlist(prev => {
        const next = new Set(prev)
        data.added ? next.add(serviceId) : next.delete(serviceId)
        return next
      })
    }
  }

  const totalPages = Math.ceil(total / 12)

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-canvas)', paddingTop: 72, position: 'relative', overflow: 'hidden' }}>

        {/* High-density cyber grid overlay */}
        <div
          className="bg-grid-cyber-dense"
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.45,
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 95%)',
            pointerEvents: 'none',
          }}
        />

        {/* Ambient Aurora Glows */}
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-cyan" style={{ position: 'absolute', top: '40px', left: '-10%', width: '550px', height: '550px', pointerEvents: 'none' }} />
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-magenta" style={{ position: 'absolute', top: '550px', right: '-10%', width: '600px', height: '600px', pointerEvents: 'none' }} />

        {/* Hero */}
        <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)', padding: '56px 32px 64px', textAlign: 'center', position: 'relative', zIndex: 1, background: 'linear-gradient(180deg, rgba(16, 18, 28, 0.75) 0%, transparent 100%)' }}>
          <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 18px' }}>
            <span>🛍️</span>
            <span>SERVICE MARKETPLACE</span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 58px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: 14 }}>
            <span style={{ color: '#ffffff' }}>Professional </span><span className="text-gradient-hyperdrive">Services</span>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.75)', maxWidth: 540, margin: '0 auto 32px', lineHeight: 1.7 }}>
            Thesis Writing, Web Development, Digital Marketing &amp; More &mdash; All Verified Under One Unified Platform
          </p>

          {/* ── Audience Toggle — 5 tabs ── */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
            {AUDIENCE_TABS.map(opt => {
              const isSelected = audience === opt.key
              return (
                <button
                  key={opt.key}
                  onClick={() => { setAudience(opt.key as typeof audience); setPage(1) }}
                  className="glass-card"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '10px 20px', borderRadius: 'var(--radius-pill)',
                    fontSize: 13, fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    background: isSelected
                      ? (opt.key === 'student'      ? 'linear-gradient(135deg, #3B82F6, #6366f1)'
                        : opt.key === 'professional' ? 'linear-gradient(135deg, #8B5CF6, #6366f1)'
                        : opt.key === 'business'     ? 'linear-gradient(135deg, #10B981, #059669)'
                        : opt.key === 'government'   ? 'linear-gradient(135deg, #F59E0B, #D97706)'
                        : 'linear-gradient(135deg, #06b6d4, #3B82F6)')
                      : 'rgba(255, 255, 255, 0.04)',
                    color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                    border: `1px solid ${isSelected ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
                    boxShadow: isSelected ? '0 0 20px rgba(6, 182, 212, 0.5)' : 'none',
                    transform: isSelected ? 'scale(1.04)' : 'scale(1)',
                  }}
                >
                  <span style={{ fontSize: 16 }}>{opt.icon}</span>
                  {opt.label}
                </button>
              )
            })}
          </div>

          {/* Audience context badge */}
          {audience !== 'all' && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24,
              padding: '8px 18px', borderRadius: 'var(--radius-pill)',
              background: 'rgba(6, 182, 212, 0.12)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              boxShadow: '0 0 16px rgba(6, 182, 212, 0.2)',
              fontSize: 13, fontWeight: 600, color: '#06b6d4',
            }}>
              {AUDIENCE_TABS.find(t => t.key === audience)?.icon} Showing services curated for <strong>{AUDIENCE_TABS.find(t => t.key === audience)?.label.replace('For ', '')}</strong>
              <button onClick={() => { setAudience('all'); setPage(1) }} style={{ fontSize: 13, color: 'inherit', background: 'none', border: 'none', cursor: 'pointer', opacity: 0.8, marginLeft: 6 }}>✕</button>
            </div>
          )}

          <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto' }}>
            <span style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', color: '#06b6d4', fontSize: 16 }}>🔍</span>
            <input
              type="text"
              placeholder="Search — thesis, website, business plan, branding…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              style={{
                width: '100%', boxSizing: 'border-box',
                paddingLeft: 50, paddingRight: 20, paddingTop: 15, paddingBottom: 15,
                borderRadius: 'var(--radius-pill)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff', fontSize: 14.5, outline: 'none',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.25s ease',
              }}
              className="focus:border-cyan-400 focus:shadow-[0_0_22px_rgba(6,182,212,0.35)]"
            />
          </div>
        </div>

        <div style={{ maxWidth: 1199, margin: '0 auto', padding: '40px 32px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start' }} className="svc-layout">
            {/* Filters sidebar */}
            <div style={{ width: 220, flexShrink: 0, position: 'sticky', top: 88 }} className={`svc-sidebar ${showFilters ? '' : 'svc-sidebar-hidden'}`}>
              <div className="glass-card" style={{ borderRadius: 'var(--radius-xl)', padding: 22, border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <p style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#06b6d4', marginBottom: 16 }}>
                  Categories
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {CATEGORIES.map(cat => {
                    const isCatActive = category === cat.key
                    return (
                      <button
                        key={cat.key}
                        onClick={() => { setCategory(cat.key); setPage(1) }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '9px 12px', borderRadius: 'var(--radius-md)',
                          fontSize: 12.5, fontWeight: isCatActive ? 700 : 500,
                          border: 'none', cursor: 'pointer',
                          background: isCatActive ? 'linear-gradient(135deg, #06b6d4, #3B82F6)' : 'transparent',
                          color: isCatActive ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                          boxShadow: isCatActive ? '0 0 14px rgba(6, 182, 212, 0.5)' : 'none',
                          textAlign: 'left',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <span style={{ fontSize: 14 }}>{cat.icon}</span> {cat.label}
                      </button>
                    )
                  })}
                </div>

                <div style={{ marginTop: 24, paddingTop: 18, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <p style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255, 255, 255, 0.7)', marginBottom: 10 }}>Sort By</p>
                  <select
                    value={sort}
                    onChange={e => { setSort(e.target.value); setPage(1) }}
                    style={{
                      width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-md)',
                      fontSize: 12.5, border: '1px solid rgba(255, 255, 255, 0.15)',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff',
                      outline: 'none', cursor: 'pointer',
                    }}
                  >
                    {SORT_OPTIONS.map(o => <option key={o.key} value={o.key} style={{ backgroundColor: '#111319', color: '#ffffff' }}>{o.label}</option>)}
                  </select>
                </div>

                <div className="card-colorful-border" style={{ marginTop: 20, padding: '16px 14px', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: '#06b6d4', marginBottom: 8 }}>Need a Custom Scope?</p>
                  <p style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.65)', marginBottom: 12 }}>Talk directly to our operations team.</p>
                  <Link href="/contact?type=quote" className="btn-neon-glow" style={{ display: 'block', padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: 11.5, fontWeight: 700, textDecoration: 'none', textAlign: 'center' }}>
                    Get Free Quote →
                  </Link>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, flexWrap: 'wrap', gap: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
                  <strong style={{ color: '#06b6d4' }}>{total.toLocaleString()}</strong> Services Available{search && <span style={{ fontWeight: 400, color: 'rgba(255, 255, 255, 0.6)' }}> for &quot;{search}&quot;</span>}
                </span>
                <button onClick={() => setShowFilters(v => !v)} style={{ display: 'none', padding: '9px 18px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.15)', backgroundColor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff', fontSize: 13, cursor: 'pointer' }} className="svc-filter-toggle">
                  🔧 Filter Options
                </button>
              </div>

              {/* Category horizontal pills */}
              <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 10, marginBottom: 24 }}>
                {CATEGORIES.map(cat => {
                  const isCatSelected = category === cat.key
                  return (
                    <button
                      key={cat.key}
                      onClick={() => { setCategory(cat.key); setPage(1) }}
                      className="glass-card"
                      style={{
                        flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8,
                        padding: '8px 16px', borderRadius: 'var(--radius-pill)',
                        fontSize: 12.5, fontWeight: 600,
                        border: `1px solid ${isCatSelected ? '#06b6d4' : 'rgba(255, 255, 255, 0.1)'}`,
                        background: isCatSelected ? 'linear-gradient(135deg, #06b6d4, #3B82F6)' : 'rgba(255, 255, 255, 0.04)',
                        color: isCatSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)',
                        boxShadow: isCatSelected ? '0 0 16px rgba(6, 182, 212, 0.5)' : 'none',
                        cursor: 'pointer', whiteSpace: 'nowrap',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span>{cat.icon}</span> {cat.label}
                    </button>
                  )
                })}
              </div>

              {/* Grid */}
              {loading ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="svc-grid">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} style={{ height: 320, borderRadius: 'var(--radius-xl)', backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }} className="skeleton" />
                  ))}
                </div>
              ) : services.length === 0 ? (
                <div className="card-colorful-border" style={{ textAlign: 'center', padding: '64px 28px', borderRadius: 'var(--radius-xl)', maxWidth: 540, margin: '20px auto' }}>
                  <span style={{ fontSize: 56, display: 'block', marginBottom: 16, filter: 'drop-shadow(0 0 14px rgba(6, 182, 212, 0.4))' }}>🔍</span>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-display)', marginBottom: 10 }}>
                    No Matching <span className="text-color-changing">Services Found</span>
                  </h3>
                  <p style={{ fontSize: 13.5, color: 'rgba(255, 255, 255, 0.7)', marginBottom: 24, lineHeight: 1.6 }}>
                    Try selecting a different category or search term, or reach out to our team directly for custom task execution.
                  </p>
                  <button
                    onClick={() => { setCategory('all'); setSearch(''); setPage(1) }}
                    className="btn-neon-glow"
                    style={{ padding: '12px 30px', fontSize: 14 }}
                  >
                    View All Services →
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="svc-grid">
                    {services.map(service => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        wishlisted={wishlist.has(service.id)}
                        onWishlist={toggleWishlist}
                        onEnquire={setEnquireService}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 48 }}>
                      <button
                        disabled={page === 1}
                        onClick={() => setPage(p => p - 1)}
                        className="glass-card"
                        style={{ padding: '10px 18px', borderRadius: 'var(--radius-md)', fontSize: 13, fontWeight: 600, border: '1px solid rgba(255, 255, 255, 0.12)', color: '#ffffff', cursor: 'pointer', opacity: page === 1 ? 0.35 : 1 }}
                      >
                        ← Prev
                      </button>
                      {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                        const pg = i + 1
                        const isCurrent = page === pg
                        return (
                          <button
                            key={pg}
                            onClick={() => setPage(pg)}
                            style={{
                              width: 40, height: 40, borderRadius: 'var(--radius-md)',
                              fontSize: 13, fontWeight: 700,
                              border: `1px solid ${isCurrent ? '#06b6d4' : 'rgba(255, 255, 255, 0.12)'}`,
                              background: isCurrent ? 'linear-gradient(135deg, #06b6d4, #3B82F6)' : 'rgba(255, 255, 255, 0.04)',
                              color: '#ffffff',
                              boxShadow: isCurrent ? '0 0 14px rgba(6, 182, 212, 0.6)' : 'none',
                              cursor: 'pointer',
                            }}
                          >
                            {pg}
                          </button>
                        )
                      })}
                      <button
                        disabled={page === totalPages}
                        onClick={() => setPage(p => p + 1)}
                        className="glass-card"
                        style={{ padding: '10px 18px', borderRadius: 'var(--radius-md)', fontSize: 13, fontWeight: 600, border: '1px solid rgba(255, 255, 255, 0.12)', color: '#ffffff', cursor: 'pointer', opacity: page === totalPages ? 0.35 : 1 }}
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>



      {/* Enquiry Modal */}
      {enquireService && (
        <EnquiryModal service={enquireService} onClose={() => setEnquireService(null)} />
      )}

      <PageCTABanner
        headline="Can't Find What You Need?"
        subtext="Tell us your requirements and we'll match you with the perfect expert. 500+ services available across 50+ categories."
        primaryLabel="Request a Custom Service →"
        primaryHref="/contact?type=custom"
        secondaryLabel="💬 Chat on WhatsApp"
        secondaryHref="https://wa.me/918595025753"
        variant="orange"
      />
      <Footer />
    </>
  )
}
