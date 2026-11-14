'use client'

import React, { useEffect, useState, useCallback, useRef, useMemo, memo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import {
  XService,
  DEFAULT_EXPRESS_SERVICES,
  CATEGORY_PILLS,
  matchesCategory,
} from '@/lib/saarthiXpressData'

const ITEMS_PER_PAGE = 12

const WHY_REASONS = [
  { icon: '⚡', title: 'Fast Turnaround', desc: 'Get work done quickly within 1 to 24 hours' },
  { icon: '👨‍💼', title: 'Expert Professionals', desc: 'Vetted & specialized technical team' },
  { icon: '💰', title: 'Transparent Pricing', desc: 'Upfront estimates with no hidden fees' },
  { icon: '🔒', title: 'Secure & Confidential', desc: 'Strict non-disclosure on all deliverables' },
  { icon: '⭐', title: '120+ Quick Services', desc: 'Academic, code, design & business in one place' },
]

// ── Memoized Service Card Component (Eliminates Unnecessary Re-renders) ───────
const XServiceCard = memo(function XServiceCard({
  svc,
  onEnquire,
}: {
  svc: XService
  onEnquire: (s: XService) => void
}) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface-1)',
        border: '1px solid var(--color-hairline-soft)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 360,
      }}
      className="sx-card"
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '16/9',
          background: 'linear-gradient(135deg, rgba(255,122,61,0.08), rgba(245,158,11,0.04))',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {svc.featured_image ? (
          <Image
            src={svc.featured_image}
            alt={svc.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 38,
              opacity: 0.5,
              userSelect: 'none',
              background: 'radial-gradient(circle at center, rgba(255,122,61,0.12), transparent 70%)',
            }}
          >
            ⚡
          </div>
        )}

        {/* Turnaround Badge */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
            color: '#fff',
            fontSize: 10,
            fontWeight: 800,
            padding: '3px 8px',
            borderRadius: 'var(--radius-pill)',
            letterSpacing: '0.04em',
            boxShadow: '0 2px 8px rgba(255,122,61,0.35)',
            zIndex: 2,
          }}
        >
          ⚡ {svc.delivery_hours}h Delivery
        </div>

        {/* Rating Badge */}
        {svc.rating && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: 'rgba(15, 23, 42, 0.75)',
              backdropFilter: 'blur(4px)',
              color: '#f59e0b',
              fontSize: 10,
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: 'var(--radius-pill)',
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              zIndex: 2,
            }}
          >
            ★ {svc.rating.toFixed(1)}
          </div>
        )}
      </div>

      <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
          <span
            style={{
              fontSize: 10,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#f59e0b',
            }}
          >
            {svc.category}
          </span>
          {svc.price_min && (
            <span style={{ fontSize: 12, fontWeight: 800, color: '#0E9E83' }}>
              ₹{svc.price_min.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <h3
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--color-ink)',
            marginBottom: 6,
            lineHeight: 1.35,
          }}
        >
          {svc.title}
        </h3>

        <p
          style={{
            fontSize: 11,
            color: 'var(--color-ink-muted)',
            flex: 1,
            marginBottom: 12,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.45,
          }}
        >
          {svc.short_description}
        </p>

        <button
          onClick={() => onEnquire(svc)}
          className="sx-btn"
          style={{
            width: '100%',
            padding: '9px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: 12,
            fontWeight: 700,
            background: 'var(--color-surface-2)',
            color: 'var(--color-ink)',
            border: '1px solid var(--color-hairline)',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Get Started <span className="sx-btn-arrow">→</span>
        </button>
      </div>
    </div>
  )
})

// ── Fixed-Height Skeleton Card (Zero Layout Shift) ───────────────────────────
const ServiceCardSkeleton = memo(function ServiceCardSkeleton() {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface-1)',
        border: '1px solid var(--color-hairline-soft)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 360,
      }}
      className="sx-skeleton-card"
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '16/9',
          backgroundColor: '#f1f5f9',
        }}
        className="sx-shimmer"
      />
      <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ width: '32%', height: 11, borderRadius: 4, backgroundColor: '#f1f5f9' }} className="sx-shimmer" />
          <div style={{ width: '22%', height: 12, borderRadius: 4, backgroundColor: '#f1f5f9' }} className="sx-shimmer" />
        </div>
        <div style={{ width: '85%', height: 14, borderRadius: 4, backgroundColor: '#f1f5f9' }} className="sx-shimmer" />
        <div style={{ width: '96%', height: 11, borderRadius: 4, backgroundColor: '#f1f5f9' }} className="sx-shimmer" />
        <div style={{ width: '65%', height: 11, borderRadius: 4, backgroundColor: '#f1f5f9', marginBottom: 12 }} className="sx-shimmer" />
        <div style={{ marginTop: 'auto', width: '100%', height: 36, borderRadius: 8, backgroundColor: '#f1f5f9' }} className="sx-shimmer" />
      </div>
    </div>
  )
})

// ── Enquiry Request Modal ───────────────────────────────────────────────────
function EnquiryModal({ svc, onClose }: { svc: XService; onClose: () => void }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const mInp: React.CSSProperties = {
    display: 'block',
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 12px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-hairline)',
    backgroundColor: 'var(--color-surface-2)',
    color: 'var(--color-ink)',
    fontSize: 13,
    outline: 'none',
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      await fetch('/api/services/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: svc.id,
          service_title: svc.title,
          source: 'saarthi_xpress',
          ...form,
        }),
      })
      setSent(true)
    } catch {
      // Graceful fallback
      setSent(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        backgroundColor: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--color-surface-1)',
          border: '1px solid rgba(255,122,61,0.3)',
          borderRadius: 'var(--radius-xl)',
          padding: 28,
          width: '100%',
          maxWidth: 420,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        className="fade-in-up"
      >
        {sent ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8 }}>
              Request Sent!
            </h3>
            <p style={{ fontSize: 13, color: 'var(--color-ink-muted)', marginBottom: 20 }}>
              Our Saarthi Express team will reach out within 1 hour.
            </p>
            <button
              onClick={onClose}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-pill)',
                background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                color: '#fff',
                fontWeight: 600,
                fontSize: 13,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-ink)' }}>⚡ Quick Request</h3>
                <p style={{ fontSize: 11, color: '#f59e0b', marginTop: 2 }}>{svc.title}</p>
              </div>
              <button
                onClick={onClose}
                style={{ fontSize: 18, color: 'var(--color-ink-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', required: true },
                { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', required: true },
                { key: 'phone', label: 'Phone / WhatsApp', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
              ].map((f) => (
                <div key={f.key}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: 11,
                      fontWeight: 600,
                      color: 'var(--color-ink-muted)',
                      marginBottom: 5,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    required={f.required}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                    style={mInp}
                    className="sx-input"
                  />
                </div>
              ))}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--color-ink-muted)',
                    marginBottom: 5,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe what you need…"
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  style={{ ...mInp, resize: 'none' }}
                  className="sx-input"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 13,
                  border: 'none',
                  cursor: 'pointer',
                  opacity: sending ? 0.6 : 1,
                }}
              >
                {sending ? '⏳ Sending…' : '⚡ Submit Request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

// ── Dynamic Running Person (Express Sprint Runner) with Sleek Horizontal Speed Trails ────
function ExpressRunner() {
  return (
    <div className="sx-runner-lockup" aria-label="Fast Delivery Express Runner" role="img">
      {/* Sleek horizontal speed streaks trailing behind the runner */}
      <div className="sx-runner-trails" aria-hidden="true">
        <span className="sx-rtrail sx-rtrail-1" />
        <span className="sx-rtrail sx-rtrail-2" />
        <span className="sx-rtrail sx-rtrail-3" />
        <span className="sx-rtrail sx-rtrail-4" />
      </div>

      {/* Dynamic Athletic Runner Graphic (Smooth horizontal glide, zero vertical jumping) */}
      <div className="sx-runner-glide-wrap">
        <svg
          viewBox="0 0 56 48"
          width="48"
          height="42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="sx-runner-svg"
        >
          <defs>
            {/* High-contrast runner gradient: Pure bright white on chest & limbs to warm glowing gold & orange */}
            <linearGradient id="sxRunnerBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#ff7a3d" />
            </linearGradient>
            <filter id="sxRunnerGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#ffffff" floodOpacity="0.8" />
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f59e0b" floodOpacity="0.65" />
            </filter>
          </defs>

          {/* Aerodynamic Forward-Sprinting Person Silhouette */}
          <g filter="url(#sxRunnerGlow)">
            {/* Athletic Head with forward sprint lean */}
            <circle cx="39" cy="8.5" r="4.8" fill="#ffffff" />
            <circle cx="39" cy="8.5" r="3.2" fill="url(#sxRunnerBodyGrad)" />

            {/* Powerful Torso driving forward at sprint angle */}
            <path
              d="M34 13 L27 26"
              stroke="url(#sxRunnerBodyGrad)"
              strokeWidth="5.2"
              strokeLinecap="round"
            />

            {/* Rear Arm pumping backward */}
            <path
              d="M31 16 L22 13 L17 18"
              stroke="url(#sxRunnerBodyGrad)"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Front Arm driving forward in high-speed pump */}
            <path
              d="M33 16 L43 19 L41 27"
              stroke="#ffffff"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Trailing Back Leg in full sprint extension & kickback */}
            <path
              d="M27 26 L17 30 L8 32"
              stroke="url(#sxRunnerBodyGrad)"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Forward Leading Leg in powerful high-knee propulsion stride */}
            <path
              d="M27 26 L38 33 L32 44"
              stroke="#ffffff"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  )
}

// ── Main Saarthi Express Page ───────────────────────────────────────────────
export default function SaarthiXpressPage() {
  // Master pool initialized immediately with static default express collection (Instant first paint)
  const [allServices, setAllServices] = useState<XService[]>(DEFAULT_EXPRESS_SERVICES)
  const [isInitialLoading, setIsInitialLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(false)

  // Filters & Search
  const [catFilter, setCatFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // Modal State
  const [enquireSvc, setEnquireSvc] = useState<XService | null>(null)

  // Cache for pre-fetched responses and smooth SWR transitions
  const cacheRef = useRef<Map<string, { services: XService[]; total: number }>>(new Map())
  const gridSectionRef = useRef<HTMLDivElement>(null)

  // 1. Debounce Search Input (Prevents network thrashing and card flicker on typing)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search.trim())
      setCurrentPage(1)
    }, 250)
    return () => clearTimeout(handler)
  }, [search])

  // 2. Client-Side SWR Background Fetch & Pre-fetching
  const fetchServices = useCallback(async (category: string, query: string) => {
    setIsFetching(true)
    const cacheKey = `${category}__${query}`

    try {
      const params = new URLSearchParams({
        limit: '150', // Fetch full express collection to allow instant client transitions
        ...(query ? { q: query } : {}),
        ...(category !== 'All' ? { category } : {}),
      })

      const res = await fetch(`/api/saarthi-xpress?${params}`)
      if (res.ok) {
        const data = await res.json()
        if (data.services && data.services.length) {
          cacheRef.current.set(cacheKey, { services: data.services, total: data.total || data.services.length })

          setAllServices((prev) => {
            const map = new Map<number, XService>()
            // Retain previous items, update/add newer ones
            prev.forEach((s) => map.set(s.id, s))
            data.services.forEach((s: XService) => map.set(s.id, s))
            return Array.from(map.values())
          })
        }
      }
    } catch (err) {
      console.warn('Saarthi Express background sync notice:', err)
    } finally {
      setIsFetching(false)
      setIsInitialLoading(false)
    }
  }, [])

  // Trigger background sync when filter or search changes
  useEffect(() => {
    void fetchServices(catFilter, debouncedSearch)
  }, [catFilter, debouncedSearch, fetchServices])

  // Pre-fetch adjacent popular categories into cache in idle time
  useEffect(() => {
    const popularCategories = ['PPTs', 'Resumes', 'Designs', 'Reels']
    const timeout = setTimeout(() => {
      popularCategories.forEach((cat) => {
        const key = `${cat}__`
        if (!cacheRef.current.has(key)) {
          fetch(`/api/saarthi-xpress?category=${encodeURIComponent(cat)}&limit=150`)
            .then((r) => r.json())
            .then((data) => {
              if (data.services) {
                cacheRef.current.set(key, { services: data.services, total: data.total })
              }
            })
            .catch(() => {})
        }
      })
    }, 1200)

    return () => clearTimeout(timeout)
  }, [])

  // 3. High-Performance Filtering with Memoization
  const filteredServices = useMemo(() => {
    return allServices.filter((svc) => {
      if (!matchesCategory(svc, catFilter)) return false
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase()
        const inTitle = (svc.title || '').toLowerCase().includes(q)
        const inDesc = (svc.short_description || '').toLowerCase().includes(q)
        const inCategory = (svc.category || '').toLowerCase().includes(q)
        const inTags = (svc.tags || []).some((t) => t.toLowerCase().includes(q))
        if (!inTitle && !inDesc && !inCategory && !inTags) return false
      }
      return true
    })
  }, [allServices, catFilter, debouncedSearch])

  // Pagination Math
  const totalItems = filteredServices.length
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE))
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems)

  // Current page's services to display
  const displayedServices = useMemo(() => {
    return filteredServices.slice(startIndex, endIndex)
  }, [filteredServices, startIndex, endIndex])

  // Smooth Page Navigation without jumping or blank screens
  const handlePageChange = (newPage: number) => {
    if (newPage === currentPage || newPage < 1 || newPage > totalPages) return
    setCurrentPage(newPage)

    if (gridSectionRef.current) {
      const navHeight =
        typeof window !== 'undefined'
          ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')) ||
            (window.innerWidth < 768 ? 210 : 120)
          : 120
      const topPos = gridSectionRef.current.getBoundingClientRect().top + window.scrollY - navHeight - 16
      window.scrollTo({ top: Math.max(0, topPos), behavior: 'smooth' })
    }
  }

  const handleCategorySelect = (cat: string) => {
    if (cat === catFilter) return
    setCatFilter(cat)
    setCurrentPage(1)
  }

  const handleEnquire = useCallback((svc: XService) => {
    setEnquireSvc(svc)
  }, [])

  return (
    <>
      <Navbar />
      <div
        className="w-full overflow-x-hidden min-h-screen bg-white"
        style={{
          paddingTop: 'calc(var(--navbar-height, 195px) + 20px)',
          backgroundColor: '#ffffff',
        }}
      >
        {/* ── Hero ─────────────────────────────── */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0d0d0d 0%, #1a0800 50%, #0d0d0d 100%)',
            borderBottom: '1px solid rgba(255,122,61,0.2)',
            padding: '56px 32px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,122,61,0.12) 0%, transparent 70%)',
            }}
          />

          {/* Animated Orbs */}
          <div
            style={{
              position: 'absolute',
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,122,61,0.15), transparent)',
              top: '-50px',
              right: '10%',
              animation: 'floatOrb 6s ease-in-out infinite',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(245,158,11,0.1), transparent)',
              bottom: '20px',
              left: '5%',
              animation: 'floatOrb 8s ease-in-out infinite 2s',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1 }} className="fade-in-up">
            {/* ── Main Brand Title Row with Left Star Badge & Right Animated Express Runner ── */}
            <div className="sx-hero-title-row">
              {/* Left Orange Star Badge with Horizontal Motion Blur / Speed Trail */}
              <div className="sx-star-badge-wrap">
                <div className="sx-badge-trails" aria-hidden="true">
                  <span className="sx-btrail sx-btrail-1" />
                  <span className="sx-btrail sx-btrail-2" />
                  <span className="sx-btrail sx-btrail-3" />
                  <span className="sx-btrail sx-btrail-4" />
                </div>

                <div className="sx-star-box" title="Saarthi Express Fast Delivery">
                  <svg
                    className="sx-star-svg"
                    viewBox="0 0 24 24"
                    width="42"
                    height="42"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="sxStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="45%" stopColor="#ffffff" />
                        <stop offset="80%" stopColor="#fef08a" />
                        <stop offset="100%" stopColor="#fde047" />
                      </linearGradient>
                      <filter id="sxStarCoreGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="1.2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>
                    {/* Outer Brilliant Star */}
                    <path
                      d="M12 1.5l3.24 6.56 7.24 1.05-5.24 5.11 1.24 7.21L12 17.97l-6.48 3.46 1.24-7.21-5.24-5.11 7.24-1.05L12 1.5z"
                      fill="url(#sxStarGrad)"
                      stroke="#ffffff"
                      strokeWidth="0.75"
                      strokeLinejoin="round"
                    />
                    {/* Diamond Center Flare for High Brilliance & Contrast */}
                    <path
                      d="M12 6.5 L13 11.5 L18 12.5 L13 13.5 L12 18.5 L11 13.5 L6 12.5 L11 11.5 Z"
                      fill="rgba(255, 255, 255, 0.9)"
                      filter="url(#sxStarCoreGlow)"
                    />
                    <circle cx="12" cy="12.5" r="2.2" fill="#ffffff" />
                  </svg>
                </div>
              </div>

              {/* Main Heading */}
              <h1 className="sx-hero-h1">
                <span className="sx-saarthi-word" style={{ color: '#ffffff', fontWeight: 800 }}>Saarthi</span>{' '}
                <span className="sx-express-word" style={{ color: '#f59e0b', fontStyle: 'italic', fontWeight: 800 }}>Express</span>
              </h1>

              {/* Right Running Boy Animation with Speed Streaks */}
              <ExpressRunner />
            </div>
            <p style={{ fontSize: 20, fontWeight: 700, color: '#ffffff', marginBottom: 8 }} className="sx-hero-subhead">
              Need it done? Don&apos;t wait.
            </p>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', maxWidth: 480, margin: '0 auto 28px' }} className="sx-hero-desc">
              Fast, professional help for the things you need right now — delivered within 1 to 24 hours.
            </p>
            <div style={{ position: 'relative', maxWidth: 520, margin: '0 auto' }}>
              <span
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#f59e0b',
                  fontSize: 16,
                  zIndex: 2,
                }}
              >
                🔍
              </span>
              <input
                type="text"
                placeholder="Search express services - PPT, Resume, Reel, Thesis…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="sx-search"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  boxSizing: 'border-box',
                  paddingLeft: 46,
                  paddingRight: 16,
                  paddingTop: 14,
                  paddingBottom: 14,
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid rgba(255,122,61,0.45)',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  color: '#ffffff',
                  fontSize: 14,
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
              />
            </div>
          </div>
        </div>

        {/* ── Stats Bar ────────────────────────── */}
        <div
          style={{
            background: 'linear-gradient(90deg, #ff7a3d, #f59e0b)',
            padding: '16px 32px',
            display: 'flex',
            justifyContent: 'center',
            gap: 48,
            flexWrap: 'wrap',
          }}
        >
          {[
            ['500+', 'Orders Delivered'],
            ['1–24 Hr', 'Turnaround'],
            ['100%', 'Satisfaction Guarantee'],
          ].map(([n, l], i) => (
            <div
              key={n}
              style={{
                textAlign: 'center',
                color: '#fff',
                animation: `countUp 0.6s ease forwards ${i * 0.1}s`,
                opacity: 0,
                transform: 'translateY(10px)',
              }}
            >
              <p style={{ fontSize: 22, fontWeight: 800 }}>{n}</p>
              <p
                style={{
                  fontSize: 11,
                  opacity: 0.85,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {l}
              </p>
            </div>
          ))}
        </div>

        {/* ── Category Pills ──────────────────── */}
        <div className="px-4 sm:px-6 lg:px-8 max-w-[1360px] w-full mx-auto pt-4 sm:pt-6">
          <div
            style={{
              display: 'flex',
              gap: 8,
              overflowX: 'auto',
              paddingBottom: 4,
              scrollbarWidth: 'none',
            }}
          >
            {CATEGORY_PILLS.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                style={{
                  flexShrink: 0,
                  padding: '7px 15px',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  border: `1px solid ${catFilter === cat ? '#f59e0b' : 'var(--color-hairline)'}`,
                  backgroundColor: catFilter === cat ? 'rgba(245,158,11,0.14)' : 'var(--color-surface-1)',
                  color: catFilter === cat ? '#f59e0b' : 'var(--color-ink-muted)',
                  boxShadow: catFilter === cat ? '0 2px 10px rgba(245,158,11,0.18)' : 'none',
                  transition: 'all 0.18s ease-in-out',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Main Content ────────────────────── */}
        <div
          ref={gridSectionRef}
          className="px-4 sm:px-6 lg:px-8 max-w-[1360px] w-full mx-auto py-5 sm:py-8 lg:py-12"
        >
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full sx-layout">
            {/* Cards Grid Container */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2
                    className="text-lg sm:text-xl font-extrabold text-slate-900 m-0 tracking-tight"
                    style={{
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    <span className="text-amber-500">⚡ Saarthi Express</span> — Quick Services
                  </h2>
                  {isFetching && (
                    <span className="text-xs text-amber-500 font-semibold inline-flex items-center gap-1.5 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      <span className="sx-pulse-dot" /> Updating…
                    </span>
                  )}
                </div>
                <Link
                  href="/services"
                  className="text-xs sm:text-sm text-teal-700 hover:text-teal-800 font-semibold hover:underline self-start sm:self-auto"
                >
                  View All Services →
                </Link>
              </div>

              {/* Progress Indicator when background fetching in progress */}
              <div
                style={{
                  height: 2,
                  width: '100%',
                  borderRadius: 1,
                  backgroundColor: isFetching ? 'transparent' : 'transparent',
                  marginBottom: 16,
                  overflow: 'hidden',
                }}
              >
                {isFetching && <div className="sx-top-progress" />}
              </div>

              {/* Stale-While-Revalidate Cards Rendering (Never goes blank white) */}
              {isInitialLoading && displayedServices.length === 0 ? (
                // Only on initial mount if zero data is cached
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full sx-grid"
                  style={{
                    minHeight: 500,
                  }}
                >
                  {Array.from({ length: 6 }).map((_, i) => (
                    <ServiceCardSkeleton key={i} />
                  ))}
                </div>
              ) : displayedServices.length === 0 ? (
                // No Results Fallback
                <div
                  style={{
                    textAlign: 'center',
                    padding: '60px 24px',
                    backgroundColor: 'var(--color-surface-1)',
                    border: '1px solid var(--color-hairline-soft)',
                    borderRadius: 'var(--radius-xl)',
                    minHeight: 340,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 44, display: 'block', marginBottom: 14 }}>⚡</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 8 }}>
                    No express services match your filter
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--color-ink-muted)', marginBottom: 20 }}>
                    Try searching for another keyword or ask us directly for custom 4-hour delivery.
                  </p>
                  <a
                    href="https://wa.me/918595025753"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '10px 24px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 13,
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(255,122,61,0.35)',
                    }}
                  >
                    📱 WhatsApp Us
                  </a>
                </div>
              ) : (
                // Smoothly displayed cards: previous data stays visible during pagination/filtering
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full sx-grid"
                  style={{
                    minHeight: 500,
                    opacity: isFetching ? 0.78 : 1,
                    transition: 'opacity 0.2s ease',
                  }}
                >
                  {displayedServices.map((svc) => (
                    <div key={svc.id} className="sx-card-wrapper w-full">
                      <XServiceCard svc={svc} onEnquire={handleEnquire} />
                    </div>
                  ))}
                </div>
              )}

              {/* ── Enhanced Pagination Bar ── */}
              {totalPages > 1 && (
                <div
                  className="mt-8 p-4 sm:p-5 bg-white border border-slate-200/80 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs"
                >
                  <p style={{ fontSize: 12, color: 'var(--color-ink-muted)', margin: 0, fontWeight: 500 }}>
                    Showing <strong style={{ color: 'var(--color-ink)' }}>{startIndex + 1}</strong> –{' '}
                    <strong style={{ color: 'var(--color-ink)' }}>{endIndex}</strong> of{' '}
                    <strong style={{ color: '#f59e0b' }}>{totalItems}</strong> express services
                  </p>

                  <div className="flex items-center justify-center flex-wrap gap-1.5">
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => handlePageChange(currentPage - 1)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 12,
                        fontWeight: 600,
                        border: '1px solid var(--color-hairline)',
                        backgroundColor: currentPage <= 1 ? 'var(--color-surface-2)' : 'var(--color-surface-1)',
                        color: currentPage <= 1 ? 'var(--color-ink-muted)' : 'var(--color-ink)',
                        cursor: currentPage <= 1 ? 'not-allowed' : 'pointer',
                        opacity: currentPage <= 1 ? 0.5 : 1,
                        transition: 'all 0.15s',
                      }}
                    >
                      ← Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                      // Compact pagination logic if more than 6 pages
                      if (totalPages > 6) {
                        if (p !== 1 && p !== totalPages && Math.abs(p - currentPage) > 1) {
                          if (p === 2 || p === totalPages - 1) {
                            return (
                              <span key={p} style={{ padding: '0 4px', color: 'var(--color-ink-muted)', fontSize: 12 }}>
                                …
                              </span>
                            )
                          }
                          return null
                        }
                      }

                      const isActive = p === currentPage
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => handlePageChange(p)}
                          style={{
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 12,
                            fontWeight: 700,
                            cursor: 'pointer',
                            border: isActive ? 'none' : '1px solid var(--color-hairline)',
                            background: isActive
                              ? 'linear-gradient(135deg, #ff7a3d, #f59e0b)'
                              : 'var(--color-surface-1)',
                            color: isActive ? '#fff' : 'var(--color-ink)',
                            boxShadow: isActive ? '0 2px 8px rgba(255,122,61,0.3)' : 'none',
                            transition: 'all 0.15s',
                          }}
                        >
                          {p}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => handlePageChange(currentPage + 1)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: 12,
                        fontWeight: 600,
                        border: '1px solid var(--color-hairline)',
                        backgroundColor: currentPage >= totalPages ? 'var(--color-surface-2)' : 'var(--color-surface-1)',
                        color: currentPage >= totalPages ? 'var(--color-ink-muted)' : 'var(--color-ink)',
                        cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
                        opacity: currentPage >= totalPages ? 0.5 : 1,
                        transition: 'all 0.15s',
                      }}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}

              {/* Why Saarthi Express Section (Mobile & Tablet) */}
              <div className="xl:hidden mt-8 w-full bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5">
                <p className="text-sm font-extrabold text-amber-600 mb-3.5 flex items-center gap-1.5 font-sans">
                  <span>⚡</span> Why Saarthi Express?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WHY_REASONS.map((r) => (
                    <div key={r.title} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-slate-200/60 shadow-2xs">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm shrink-0 border border-teal-200">
                        {r.icon}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900 mb-0.5">{r.title}</p>
                        <p className="text-[11px] text-slate-500 leading-snug">{r.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/70 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href="https://wa.me/918595025753"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-white font-bold text-xs bg-gradient-to-r from-orange-500 to-amber-500 shadow-sm"
                  >
                    💬 Talk to Saarthi
                  </a>
                  <a
                    href="https://discord.gg/7radnduAQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-indigo-500 font-bold text-xs bg-indigo-50 border border-indigo-200"
                  >
                    Join Discord
                  </a>
                </div>
              </div>
            </div>

            {/* Why Saarthi Xpress Sidebar (Desktop only) */}
            <div className="hidden xl:block w-[240px] shrink-0 sticky top-28 sx-sidebar">
              <div
                style={{
                  backgroundColor: 'var(--color-surface-1)',
                  border: '1px solid rgba(255,122,61,0.2)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 20,
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: '#f59e0b',
                    marginBottom: 16,
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  Why Saarthi Express?
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {WHY_REASONS.map((r) => (
                    <div key={r.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }} className="sx-why-item">
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: 'rgba(14, 158, 131, 0.12)',
                          color: '#0E9E83',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 16,
                          flexShrink: 0,
                          border: '1px solid rgba(14, 158, 131, 0.3)',
                        }}
                        className="sx-why-icon"
                      >
                        {r.icon}
                      </div>
                      <div>
                        <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-ink)', marginBottom: 2 }}>
                          {r.title}
                        </p>
                        <p style={{ fontSize: 11, color: 'var(--color-ink-muted)', lineHeight: 1.4 }}>{r.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 24,
                    paddingTop: 20,
                    borderTop: '1px solid var(--color-hairline-soft)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <a
                    href="https://wa.me/918595025753"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '10px 16px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 12,
                      textDecoration: 'none',
                      transition: 'box-shadow 0.2s',
                      boxShadow: '0 4px 12px rgba(255,122,61,0.3)',
                    }}
                    className="sx-talk-btn"
                  >
                    💬 Talk to Saarthi
                  </a>
                  <a
                    href="https://discord.gg/7radnduAQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sx-discord-sidebar-btn"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      padding: '10px 16px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: 12,
                      fontWeight: 700,
                      textDecoration: 'none',
                      background: 'rgba(88,101,242,0.12)',
                      color: '#7289da',
                      border: '1px solid rgba(88,101,242,0.3)',
                      transition: 'all 0.2s',
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                    </svg>
                    Join Discord
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── How It Works ────────────────────── */}
        <div
          style={{
            background: 'var(--color-surface-1)',
            borderTop: '1px solid var(--color-hairline-soft)',
            padding: '48px 32px',
          }}
        >
          <h2
            style={{
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 800,
              marginBottom: 40,
              fontFamily: 'var(--font-display)',
              color: 'var(--color-ink)',
            }}
          >
            How It Works
          </h2>
          <div
            style={{
              display: 'flex',
              gap: 32,
              justifyContent: 'center',
              maxWidth: 800,
              margin: '0 auto',
              flexWrap: 'wrap',
            }}
          >
            {[
              ['1', 'Place Order', 'Select service & tell us what you need'],
              ['2', 'Expert Assigned', 'Matched with vetted specialist in minutes'],
              ['3', 'Get Delivered', 'Receive high quality delivery in 1 to 24 hours'],
            ].map(([n, t, d]) => (
              <div key={n} style={{ flex: '1 1 200px', textAlign: 'center' }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                    color: '#fff',
                    fontSize: 24,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    boxShadow: '0 8px 24px rgba(255,122,61,0.3)',
                  }}
                >
                  {n}
                </div>
                <p style={{ fontWeight: 800, fontSize: 16, marginBottom: 4, color: 'var(--color-ink)' }}>{t}</p>
                <p style={{ fontSize: 13, color: 'var(--color-ink-muted)' }}>{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Urgent CTA Banner ─────────────── */}
        <div
          style={{
            backgroundColor: 'var(--color-surface-1)',
            borderTop: '1px solid var(--color-hairline-soft)',
            padding: '40px 32px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 700,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#f59e0b',
                  marginBottom: 6,
                }}
              >
                🚀 Need something urgent?
              </p>
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: 'var(--color-ink)',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.8px',
                  marginBottom: 6,
                }}
              >
                Tell us what you need
              </h3>
              <p style={{ fontSize: 13, color: 'var(--color-ink-muted)' }}>
                Our Saarthi Express team will deliver it — fast!
              </p>
            </div>
            <a
              href="https://wa.me/918595025753"
              target="_blank"
              rel="noopener noreferrer"
              className="sx-cta-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '14px 28px',
                borderRadius: 'var(--radius-pill)',
                background: 'linear-gradient(135deg, #ff7a3d, #f59e0b)',
                color: '#fff',
                fontWeight: 700,
                fontSize: 14,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 20px rgba(255,122,61,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
            >
              💬 Talk to Your Saarthi →
            </a>
          </div>
        </div>
      </div>

      {enquireSvc && <EnquiryModal svc={enquireSvc} onClose={() => setEnquireSvc(null)} />}
      <Footer />

      <style>{`
        @keyframes floatOrb { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-20px) scale(1.05)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulseGlow { 0%,100%{box-shadow:0 0 20px rgba(255,122,61,0.3)} 50%{box-shadow:0 0 40px rgba(255,122,61,0.6)} }
        @keyframes countUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        
        @keyframes sxShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        @keyframes sxProgressBar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }

        @keyframes sxPulseDot {
          0%, 100% { opacity: 0.3; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.15); }
        }

        .fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        .sx-top-progress {
          height: 100%;
          width: 50%;
          background: linear-gradient(90deg, transparent, #ff7a3d, #f59e0b, transparent);
          animation: sxProgressBar 1.4s infinite ease-in-out;
        }

        .sx-pulse-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #f59e0b;
          animation: sxPulseDot 1.2s infinite ease-in-out;
        }

        .sx-shimmer {
          background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
          background-size: 200% 100%;
          animation: sxShimmer 1.6s infinite ease-in-out;
        }

        .sx-card-wrapper {
          height: 100%;
        }

        .sx-card {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s, border-color 0.2s;
        }
        .sx-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(255,122,61,0.14);
          border-color: rgba(245,158,11,0.5) !important;
        }
        .sx-card:hover .sx-btn {
          background: linear-gradient(135deg, #ff7a3d, #f59e0b) !important;
          color: #fff !important;
          border-color: transparent !important;
        }
        
        .sx-btn-arrow { display: inline-block; transition: transform 0.2s; }
        .sx-card:hover .sx-btn-arrow { transform: translateX(4px); }

        .sx-search:focus { box-shadow: 0 0 0 3px rgba(255,122,61,0.2); border-color: #ff7a3d !important; }
        .sx-input:focus { border-color: #ff7a3d !important; box-shadow: 0 0 0 3px rgba(255,122,61,0.1); }

        .sx-why-item:hover .sx-why-icon { background: #0E9E83 !important; color: #fff !important; }
        .sx-talk-btn:hover, .sx-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,122,61,0.5) !important; }
        .sx-discord-sidebar-btn:hover { background: rgba(88,101,242,0.22) !important; border-color: rgba(88,101,242,0.55) !important; transform: translateY(-2px); }

        /* ── Hero Title Row, Star Badge & Dynamic Runner Styles ── */
        .sx-hero-title-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 18px;
          flex-wrap: wrap;
        }

        .sx-hero-h1 {
          font-family: var(--font-display);
          font-size: clamp(34px, 5vw, 56px);
          font-weight: 800 !important;
          color: #ffffff !important;
          letter-spacing: -1.5px;
          margin: 0;
          line-height: 1.1;
          display: inline-flex;
          align-items: center;
          text-shadow: 0 2px 24px rgba(255, 255, 255, 0.25);
        }

        .sx-hero-h1 span,
        .sx-saarthi-word {
          color: #ffffff !important;
          font-weight: 800 !important;
          text-shadow: 0 2px 24px rgba(255, 255, 255, 0.3) !important;
        }

        .sx-express-word {
          color: #f59e0b !important;
          font-style: italic !important;
          font-weight: 800 !important;
          margin-left: 10px;
          text-shadow: 0 0 28px rgba(245, 158, 11, 0.65), 0 2px 10px rgba(255, 122, 61, 0.45) !important;
        }

        .sx-hero-subhead {
          color: #ffffff !important;
        }

        .sx-hero-desc {
          color: rgba(255, 255, 255, 0.85) !important;
        }

        .sx-search {
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.08) !important;
          border: 1px solid rgba(255, 122, 61, 0.45) !important;
        }

        .sx-search::placeholder {
          color: rgba(255, 255, 255, 0.65) !important;
        }

        /* ── Left Orange Star Badge & Horizontal Motion Trails ── */
        .sx-star-badge-wrap {
          display: inline-flex;
          align-items: center;
          position: relative;
          flex-shrink: 0;
          margin-right: 4px;
        }

        .sx-badge-trails {
          display: flex;
          flex-direction: column;
          gap: 6px;
          position: absolute;
          right: 100%;
          top: 50%;
          transform: translateY(-50%);
          margin-right: 6px;
          pointer-events: none;
        }

        .sx-btrail {
          height: 3.5px;
          border-radius: 9999px;
          background: linear-gradient(270deg, #ff7a3d, transparent);
          animation: sxBadgeTrailStream 0.8s infinite ease-in-out;
        }
        .sx-btrail-1 { width: 36px; animation-delay: 0s; }
        .sx-btrail-2 { width: 54px; height: 4px; background: linear-gradient(270deg, #f59e0b, transparent); animation-delay: 0.2s; }
        .sx-btrail-3 { width: 42px; animation-delay: 0.4s; }
        .sx-btrail-4 { width: 26px; height: 3px; animation-delay: 0.15s; }

        @keyframes sxBadgeTrailStream {
          0%, 100% {
            transform: scaleX(0.85) translateX(0);
            opacity: 0.65;
          }
          50% {
            transform: scaleX(1.22) translateX(-4px);
            opacity: 1;
          }
        }

        .sx-star-box {
          width: 62px;
          height: 62px;
          border-radius: 18px;
          background: linear-gradient(135deg, #ff7a3d 0%, #ff5722 45%, #f59e0b 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 32px rgba(255, 122, 61, 0.65), 0 8px 24px rgba(245, 158, 11, 0.45);
          border: 1.5px solid rgba(255, 255, 255, 0.45);
          position: relative;
          z-index: 2;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;
        }
        .sx-star-box:hover {
          transform: scale(1.06);
          box-shadow: 0 0 42px rgba(255, 122, 61, 0.85), 0 10px 30px rgba(245, 158, 11, 0.6);
        }

        .sx-star-svg {
          filter: drop-shadow(0 0 6px #ffffff) drop-shadow(0 0 14px rgba(254, 240, 138, 0.95)) drop-shadow(0 0 24px rgba(255, 122, 61, 0.75));
          animation: sxStarGlow 2.4s infinite ease-in-out;
        }

        @keyframes sxStarGlow {
          0%, 100% {
            filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 12px rgba(254, 240, 138, 0.85)) drop-shadow(0 0 20px rgba(255, 122, 61, 0.65));
            transform: scale(1);
          }
          50% {
            filter: drop-shadow(0 0 10px #ffffff) drop-shadow(0 0 18px rgba(254, 240, 138, 1)) drop-shadow(0 0 28px rgba(255, 122, 61, 0.9));
            transform: scale(1.05);
          }
        }

        /* ── Right Dynamic Running Person & Horizontal Speed Streaks ── */
        .sx-runner-lockup {
          display: inline-flex;
          align-items: center;
          position: relative;
          margin-left: 10px;
          vertical-align: middle;
          flex-shrink: 0;
        }

        .sx-runner-trails {
          display: flex;
          flex-direction: column;
          gap: 5px;
          position: absolute;
          right: 100%;
          top: 50%;
          transform: translateY(-50%);
          margin-right: -2px;
          pointer-events: none;
        }

        .sx-rtrail {
          height: 3px;
          border-radius: 9999px;
          background: linear-gradient(270deg, #f59e0b, transparent);
          animation: sxStreakStream 0.8s infinite ease-in-out;
        }
        .sx-rtrail-1 { width: 34px; animation-delay: 0s; }
        .sx-rtrail-2 { width: 50px; height: 3.5px; background: linear-gradient(270deg, #ff7a3d, transparent); animation-delay: 0.18s; }
        .sx-rtrail-3 { width: 38px; animation-delay: 0.36s; }
        .sx-rtrail-4 { width: 22px; height: 2.5px; animation-delay: 0.1s; }

        @keyframes sxStreakStream {
          0%, 100% {
            transform: scaleX(0.85) translateX(0);
            opacity: 0.55;
          }
          50% {
            transform: scaleX(1.25) translateX(-4px);
            opacity: 1;
          }
        }

        /* Smooth forward aerodynamic glide without vertical jumping */
        .sx-runner-glide-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          animation: sxRunnerSprintGlide 1.25s infinite ease-in-out;
          will-change: transform;
        }

        .sx-runner-svg {
          filter: drop-shadow(0 0 8px rgba(255, 122, 61, 0.65)) drop-shadow(0 0 16px rgba(254, 240, 138, 0.5));
          user-select: none;
        }

        @keyframes sxRunnerSprintGlide {
          0%, 100% {
            transform: translateX(0px) rotate(-1deg);
          }
          50% {
            transform: translateX(8px) rotate(2deg);
          }
        }

        @media (max-width: 640px) {
          .sx-hero-title-row {
            gap: 10px;
          }
          .sx-star-box {
            width: 50px;
            height: 50px;
            border-radius: 14px;
          }
          .sx-star-svg {
            width: 32px;
            height: 32px;
          }
          .sx-btrail-2 { width: 34px; }
          .sx-btrail-1, .sx-btrail-3 { width: 22px; }
          .sx-runner-svg {
            width: 38px;
            height: 34px;
          }
          .sx-rtrail-2 { width: 30px; }
          .sx-rtrail-1, .sx-rtrail-3 { width: 18px; }
        }

        .sx-grid {
          display: grid !important;
          grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          gap: 20px;
        }
        @media (max-width: 1024px) {
          .sx-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 16px;
          }
          .sx-layout {
            flex-direction: column !important;
          }
        }
        @media (max-width: 640px) {
          .sx-grid {
            grid-template-columns: 1fr !important;
            gap: 16px;
          }
          .sx-badge-trails,
          .sx-runner-trails {
            display: none !important;
          }
        }
        @media (max-width: 1280px) {
          .sx-sidebar {
            display: none !important;
          }
        }
      `}</style>
    </>
  )
}
