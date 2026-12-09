// Feature #4: Official Website UI/UX, Saarthi Xpress & Responsive Enhancements - Damini
'use client'

import React, { useEffect, useState, useCallback, useRef, useMemo, memo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import DivisionGuidelinesCard from '@/components/DivisionGuidelinesCard'
import {
  XService,
  DEFAULT_EXPRESS_SERVICES,
  CATEGORY_PILLS,
  matchesCategory,
} from '@/lib/saarthiXpressData'
import { UiIcon } from '@/components/UiIcon'

const ITEMS_PER_PAGE = 12

const WHY_REASONS = [
  { icon: 'zap', title: 'Fast Turnaround', desc: 'Get work done quickly within 1 to 24 hours' },
  { icon: 'briefcase', title: 'Expert Professionals', desc: 'Vetted & specialized technical team' },
  { icon: 'dollar', title: 'Transparent Pricing', desc: 'Upfront estimates with no hidden fees' },
  { icon: 'lock', title: 'Secure & Confidential', desc: 'Strict non-disclosure on all deliverables' },
  { icon: 'star', title: '120+ Quick Services', desc: 'Academic, code, design & business in one place' },
  { icon: 'headphones', title: '24/7 Live Support', desc: 'Round-the-clock assistance and instant response for urgent queries' },
]

const HOW_IT_WORKS_STEPS = [
  { step: '01', title: 'Choose Service', desc: 'Pick your required express solution from our 116+ curated services.', icon: 'search' },
  { step: '02', title: 'Share Requirements', desc: 'Submit your files, project guidelines, and target delivery deadline.', icon: 'clipboard' },
  { step: '03', title: 'Fast Execution', desc: 'Matched instantly with vetted domain experts for rapid completion.', icon: 'zap' },
  { step: '04', title: 'Review & Download', desc: 'Inspect your verified deliverables, request tweaks, and approve.', icon: 'check-circle' },
]

// ── Clean Modern Minimalist Header Banner Visual Resolver ───────────────────
interface ServiceVisual {
  icon: string
  gradient: string
  glowColor: string
  accentPill: string
  headline: string
}

function getServiceBannerVisual(svc: XService): ServiceVisual {
  const t = (svc.title || '').toLowerCase()
  const c = (svc.category || '').toLowerCase()

  // 1. Plagiarism & Turnitin
  if (t.includes('plagiarism') || t.includes('turnitin') || t.includes('originality')) {
    return {
      icon: 'shield',
      gradient: 'from-[#071322] via-[#0B1E36] to-[#0D384D]',
      glowColor: 'rgba(56, 189, 248, 0.35)',
      accentPill: 'Originality & Audit',
      headline: '100% Originality & Clean Report',
    }
  }

  // 2. AI Detection & Humanisation
  if (t.includes('humanis') || t.includes('detector') || t.includes('ai content')) {
    return {
      icon: 'bot',
      gradient: 'from-[#081729] via-[#0E2442] to-[#123954]',
      glowColor: 'rgba(56, 189, 248, 0.35)',
      accentPill: 'AI Content Polish',
      headline: 'AI Detection Bypass & Polish',
    }
  }

  // 3. Academic & Research (Thesis, Synopsis, Citation, Dissertation, Proposal, Paper)
  if (c.includes('academic') || t.includes('thesis') || t.includes('synopsis') || t.includes('citation') || t.includes('research') || t.includes('dissertation') || t.includes('paper') || t.includes('lab') || t.includes('assignment') || t.includes('literature') || t.includes('bibliography') || t.includes('exam')) {
    return {
      icon: 'graduation',
      gradient: 'from-[#09182B] via-[#0F2848] to-[#153D66]',
      glowColor: 'rgba(96, 165, 250, 0.35)',
      accentPill: 'Academic & Research',
      headline: 'Academic Excellence, Delivered Fast',
    }
  }

  // 4. Presentations & Slides (PPT, Viva, Pitch)
  if (t.includes('ppt') || t.includes('presentation') || t.includes('slide') || t.includes('pitch') || t.includes('viva') || t.includes('deck')) {
    return {
      icon: 'chart',
      gradient: 'from-[#121A24] via-[#1A2634] to-[#24374A]',
      glowColor: 'rgba(251, 191, 36, 0.35)',
      accentPill: 'Presentation & Deck',
      headline: 'Viva Presentation & Corporate PPT',
    }
  }

  // 5. Video, Reels, Motion & Audio
  if (t.includes('video') || t.includes('reel') || t.includes('short') || t.includes('motion') || t.includes('animation') || t.includes('audio') || t.includes('podcast') || t.includes('subtitl') || t.includes('caption')) {
    return {
      icon: 'film',
      gradient: 'from-[#141528] via-[#182038] to-[#102F54]',
      glowColor: 'rgba(236, 72, 153, 0.35)',
      accentPill: 'Video & Animation',
      headline: 'Motion Graphics & Video Services',
    }
  }

  // 6. Design, Branding, Logo & Creative
  if (c.includes('design') || t.includes('logo') || t.includes('flyer') || t.includes('poster') || t.includes('infographic') || t.includes('banner') || t.includes('thumbnail') || t.includes('card') || t.includes('retouch') || t.includes('cover') || t.includes('vector')) {
    return {
      icon: 'palette',
      gradient: 'from-[#171424] via-[#221C38] to-[#30264E]',
      glowColor: 'rgba(168, 85, 247, 0.35)',
      accentPill: 'Design & Creative',
      headline: 'Creative & High-CTR Brand Design',
    }
  }

  // 7. Resume, Career & Professional
  if (c.includes('career') || t.includes('resume') || t.includes('cv') || t.includes('ats') || t.includes('cover letter') || t.includes('linkedin') || t.includes('sop') || t.includes('lor') || t.includes('interview') || t.includes('bio') || t.includes('salary')) {
    return {
      icon: 'briefcase',
      gradient: 'from-[#081C33] via-[#0E2749] to-[#133A66]',
      glowColor: 'rgba(45, 212, 191, 0.35)',
      accentPill: 'Career & Profile',
      headline: 'Fast, Professional & ATS-Ready',
    }
  }

  // 8. Tech, Code, Web & Dev
  if (c.includes('tech') || t.includes('wordpress') || t.includes('shopify') || t.includes('speed') || t.includes('python') || t.includes('api') || t.includes('html') || t.includes('css') || t.includes('bug') || t.includes('domain') || t.includes('hosting') || t.includes('analytics') || t.includes('ssl') || t.includes('ui')) {
    return {
      icon: 'code',
      gradient: 'from-[#081528] via-[#0E1E38] to-[#1A2E4C]',
      glowColor: 'rgba(56, 189, 248, 0.35)',
      accentPill: 'Web & Tech Fix',
      headline: 'Rapid Web, UI & Code Debug',
    }
  }

  // 9. Business, Legal, Strategy & Analysis
  if (c.includes('business') || c.includes('legal') || t.includes('business plan') || t.includes('swot') || t.includes('competitor') || t.includes('canvas') || t.includes('nda') || t.includes('policy') || t.includes('contract') || t.includes('persona') || t.includes('sales')) {
    return {
      icon: 'trending',
      gradient: 'from-[#0A1B22] via-[#162E37] to-[#214352]',
      glowColor: 'rgba(52, 211, 153, 0.35)',
      accentPill: 'Business & Strategy',
      headline: 'Strategic Executive Planning',
    }
  }

  // 10. Data, Excel, Documents & Transcription
  if (t.includes('excel') || t.includes('data') || t.includes('ocr') || t.includes('transcription') || t.includes('pdf') || t.includes('cleaning') || t.includes('document')) {
    return {
      icon: 'file',
      gradient: 'from-[#091724] via-[#13273B] to-[#1E3F5E]',
      glowColor: 'rgba(34, 211, 238, 0.35)',
      accentPill: 'Data & Documents',
      headline: 'Accurate Data & Document Systems',
    }
  }

  // Default Express Service
  return {
    icon: 'zap',
    gradient: 'from-[#071322] via-[#0B1E36] to-[#0D384D]',
    glowColor: 'rgba(245, 158, 11, 0.35)',
    accentPill: svc.category || 'Express Service',
    headline: 'Fast, Professional & Reliable',
  }
}

// ── Memoized Service Card Component (Eliminates Unnecessary Re-renders) ───────
const XServiceCard = memo(function XServiceCard({
  svc,
  onEnquire,
}: {
  svc: XService
  onEnquire: (s: XService) => void
}) {
  const [imgError, setImgError] = useState(false)
  const imageSrc = svc.featured_image || `/images/saarthi-xpress/${svc.slug}.jpg`
  const deliveryBadge = svc.delivery_hours ? `${svc.delivery_hours}h` : '4h'
  const visual = getServiceBannerVisual(svc)
  const priceDisplay = svc.price_min
    ? svc.price_max
      ? `₹${svc.price_min.toLocaleString('en-IN')} - ₹${svc.price_max.toLocaleString('en-IN')}`
      : `Starts ₹${svc.price_min.toLocaleString('en-IN')}`
    : 'Best Quote'

  return (
    <div className="bg-white dark:bg-[#131F33] rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col h-full shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      {/* ── Square Shape Image Container (1:1 Aspect Ratio, Full Image, Zero Cropping of Logo or Details) ── */}
      <div className="relative aspect-square w-full bg-[#071220] overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
        {!imgError && imageSrc ? (
          <Image
            src={imageSrc}
            alt={svc.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-contain w-full h-full"
            onError={() => setImgError(true)}
            priority={false}
          />
        ) : (
          /* High-impact CSS banner fallback if image file fails to load */
          <div className={`relative w-full h-full bg-gradient-to-br ${visual.gradient} overflow-hidden flex flex-col justify-between p-3.5 select-none`}>
            {/* Top Bar: Logo + 4h Delivery */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 bg-slate-950/75 backdrop-blur-md pl-1 pr-3 py-1 rounded-full border border-white/20 shadow-xs">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-0.5 border border-amber-400/90 shadow-2xs shrink-0 overflow-hidden">
                  <Image
                    src="/images/karyasaarthi-logo-hd.jpg"
                    alt="Karya Saarthi"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-xs font-black text-white tracking-wider uppercase">
                    Karya Saarthi
                  </span>
                  <span className="text-[7.5px] font-extrabold text-amber-400 tracking-wider uppercase">
                    Your Trusted Companion
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 border border-amber-300 shadow-sm uppercase tracking-tight">
                <span><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span> {deliveryBadge} Delivery
              </span>
            </div>

            {/* Center Section: Value Headline + Service Title */}
            <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-1">
              <p className="text-xs font-black text-cyan-200 uppercase tracking-wider mb-2 drop-shadow-sm flex items-center justify-center gap-1.5 line-clamp-1">
                <span><UiIcon name={visual.icon} className="w-4 h-4 inline-block shrink-0" /></span>
                <span>{visual.headline}</span>
              </p>

              <div className="w-full max-w-[96%] bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 text-slate-950 font-black text-sm px-3.5 py-2 rounded-xl shadow-lg border border-amber-300 text-center leading-snug tracking-tight">
                <span className="line-clamp-2">{svc.title}</span>
              </div>

              <div className="mt-2.5 flex items-center justify-center gap-2 text-[10px] text-slate-300 font-semibold tracking-wide">
                <span><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> 100% Verified</span> • <span><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Rapid Turnaround</span> • <span><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /> Strict NDA</span>
              </div>
            </div>

            {/* Bottom Contact Details Strip */}
            <div className="relative z-10 -mx-3.5 -mb-3.5 bg-slate-950/95 border-t border-slate-700/80 px-3 py-1.5 flex flex-col gap-1 text-slate-200">
              <div className="flex items-center justify-between gap-1.5 text-xs">
                <span className="text-white font-bold truncate"><UiIcon name="mail" className="w-4 h-4 inline-block shrink-0" /> support@karyasaarthi.com</span>
                <span className="text-amber-300 font-extrabold shrink-0"><UiIcon name="phone" className="w-4 h-4 inline-block shrink-0" /> +91-8595025753</span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5 border-t border-slate-800/90">
                <span className="text-teal-300 font-bold"><UiIcon name="globe" className="w-4 h-4 inline-block shrink-0" /> www.karyasaarthi.com</span>
                <span className="text-amber-400 font-extrabold uppercase">Express Delivery</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          {/* Service Title */}
          <h3
            className="font-bold text-slate-900 dark:text-white text-sm sm:text-[15px] leading-snug line-clamp-2 mb-1.5 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors"
            title={svc.title}
          >
            {svc.title}
          </h3>

          {/* 2-line Description */}
          <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2 m-0">
            {svc.short_description}
          </p>
        </div>

        {/* Card Footer: Starting Price in ₹ + Proper Clickable Solid Orange Button */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5 mt-auto">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              {svc.price_max ? 'Price' : 'Starting at'}
            </span>
            <span className="text-sm sm:text-base font-extrabold text-emerald-600 dark:text-emerald-400">
              {priceDisplay}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onEnquire(svc)}
            className="group/book w-full py-2.5 px-4 rounded-xl bg-[#ff7a3d] hover:bg-[#159B83] text-white font-bold text-xs sm:text-[13px] shadow-sm hover:shadow-[0_8px_20px_rgba(21,155,131,0.32)] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer border-0"
          >
            <span>Book Now</span>
            <span className="font-extrabold transition-transform duration-200 group-hover/book:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </div>
  )
})

// ── Fixed-Height Skeleton Card (Zero Layout Shift) ───────────────────────────
const ServiceCardSkeleton = memo(function ServiceCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#131F33] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full min-h-[340px] sx-skeleton-card">
      <div className="relative aspect-square bg-slate-100 dark:bg-slate-800/80 sx-shimmer" />
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="w-1/3 h-3 rounded bg-slate-100 dark:bg-slate-800 sx-shimmer" />
          <div className="w-1/4 h-3 rounded bg-slate-100 dark:bg-slate-800 sx-shimmer" />
        </div>
        <div className="w-4/5 h-4 rounded bg-slate-100 dark:bg-slate-800 sx-shimmer" />
        <div className="w-full h-3 rounded bg-slate-100 dark:bg-slate-800 sx-shimmer" />
        <div className="w-2/3 h-3 rounded bg-slate-100 dark:bg-slate-800 sx-shimmer mb-3" />
        <div className="mt-auto w-full h-9 rounded-xl bg-slate-100 dark:bg-slate-800 sx-shimmer" />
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
            <div style={{ fontSize: 48, marginBottom: 16 }}><UiIcon name="check-circle" className="w-4 h-4 inline-block shrink-0" /></div>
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
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-ink)' }}><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Quick Request</h3>
                <p style={{ fontSize: 11, color: '#f59e0b', marginTop: 2 }}>
                  {svc.title}
                  {svc.price_min && (
                    <span style={{ marginLeft: 6, color: '#0E9E83', fontWeight: 700 }}>
                      (₹{svc.price_min.toLocaleString('en-IN')}{svc.price_max ? ` - ₹${svc.price_max.toLocaleString('en-IN')}` : ''})
                    </span>
                  )}
                </p>
              </div>
              <button
                onClick={onClose}
                style={{ fontSize: 18, color: 'var(--color-ink-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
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
                {sending ? 'Sending…' : 'Submit Request'}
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

  const router = useRouter()
  const handleEnquire = useCallback((svc: XService) => {
    router.push(`/estimate?service=${encodeURIComponent(svc.title)}`)
  }, [router])

  const handleOpenChat = useCallback((customMsg?: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('ks-open-chatbot', {
          detail: { message: customMsg },
        })
      )
    }
  }, [])

  return (
    <>
      <Navbar />
      <div
        className="w-full overflow-x-hidden min-h-screen bg-white dark:bg-[#070D18] transition-colors duration-200"
        style={{
          paddingTop: 'calc(var(--navbar-height, 195px) + 20px)',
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
              Fast, professional help for the things you need right now, delivered within 1 to 24 hours.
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
                <UiIcon name="search" className="w-4 h-4 inline-block shrink-0" />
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

        {/* ── Main Content Section with Search & Grid ── */}
        <div
          ref={gridSectionRef}
          style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 60px', width: '100%', boxSizing: 'border-box' }}
        >
          <div className="w-full">
            {/* ── Search Input & Category Filters Bar ── */}
            <div className="mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-50/90 dark:bg-[#131F33] p-3 sm:p-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
              {/* Category Filter Pills (All, Web & App Dev, Design & Branding, Academic, Business & Legal) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none shrink-0">
                {CATEGORY_PILLS.map((cat) => {
                  const isActive = catFilter === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-150 cursor-pointer border ${
                        isActive
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white border-transparent shadow-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>

              {/* Sleek Search Input Bar */}
              <div className="relative min-w-[260px] md:max-w-[320px] w-full">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                  <UiIcon name="search" className="w-4 h-4 inline-block shrink-0" />
                </span>
                <input
                  type="text"
                  placeholder="Search express services…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs p-1"
                  >
                    <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                  </button>
                )}
              </div>
            </div>

            {/* Saarthi Express Official Guidelines Strip */}
            <DivisionGuidelinesCard
              division="express"
              variant="strip"
              className="mb-5"
            />

            {/* Status Header: Count & View Full Catalog */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 m-0 font-medium">
                  Showing <strong className="text-slate-900 dark:text-white">{totalItems > 0 ? startIndex + 1 : 0}–{endIndex}</strong> of{' '}
                  <strong className="text-orange-600 dark:text-orange-400 font-bold">{totalItems}</strong> express services
                </p>
                {isFetching && (
                  <span className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800/60">
                    <span className="sx-pulse-dot" /> Updating…
                  </span>
                )}
              </div>
              <Link
                href="/services"
                className="text-xs sm:text-sm text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 font-semibold hover:underline"
              >
                View Full Catalog →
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

            {/* Stale-While-Revalidate Cards Rendering in 4-column responsive grid (12 cards per page) */}
            {isInitialLoading && displayedServices.length === 0 ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 w-full"
                style={{ minHeight: 500 }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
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
                <span style={{ fontSize: 44, display: 'block', marginBottom: 14 }}><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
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
                  <UiIcon name="smartphone" className="w-4 h-4 inline-block shrink-0" /> WhatsApp Us
                </a>
              </div>
            ) : (
              // 4-Column Responsive Grid (12 cards per page)
              <div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 w-full"
                style={{
                  minHeight: 500,
                  opacity: isFetching ? 0.78 : 1,
                  transition: 'opacity 0.2s ease',
                }}
              >
                {displayedServices.map((svc) => (
                  <div key={svc.id} className="w-full">
                    <XServiceCard svc={svc} onEnquire={handleEnquire} />
                  </div>
                ))}
              </div>
            )}

            {/* ── Enhanced Pagination Bar ── */}
            {totalPages > 1 && (
              <div
                className="mt-8 p-4 sm:p-5 bg-white dark:bg-[#131F33] border border-slate-200/90 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-2xs"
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

            {/* Complete Saarthi Express Official Guidelines (Section 3) */}
            <DivisionGuidelinesCard
              division="express"
              variant="full"
              className="mt-10"
            />

            {/* ── Why Choose Saarthi Express? (Symmetrical 3x2 Grid) ── */}
            <div className="mt-14 w-full bg-slate-50 dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white m-0 flex items-center gap-2">
                    <span className="text-amber-500"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span> Why Choose Saarthi Express?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-0">
                    Guaranteed turnaround, expert specialists, and strict quality assurance on every order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenChat()}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-full text-white font-bold text-xs bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md border-0 cursor-pointer transition-transform hover:scale-[1.02] shrink-0"
                >
                  <UiIcon name="message" className="w-4 h-4 inline-block shrink-0" /> Talk to Saarthi (AI)
                </button>
              </div>

              {/* Symmetrical 3x2 Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {WHY_REASONS.map((r) => (
                  <div
                    key={r.title}
                    className="bg-white dark:bg-[#1E293B] p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center text-xl shrink-0 border border-orange-200/70 dark:border-orange-800/60 group-hover:scale-105 transition-transform">
                      <UiIcon name={r.icon} className="w-4 h-4 inline-block shrink-0" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">{r.title}</h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed m-0">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── How It Works (4-Step Horizontal Process Flow) ── */}
        <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-slate-800">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-400 bg-orange-100/70 dark:bg-orange-950/60 px-3 py-1 rounded-full border border-orange-200/60 dark:border-orange-800/60">
                Simple 4-Step Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3 mb-2 tracking-tight">
                How Saarthi Express Works
              </h2>
              <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm m-0">
                From order placement to final handover in as little as 1 to 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {HOW_IT_WORKS_STEPS.map((s, idx) => (
                <div
                  key={s.step}
                  className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 relative flex flex-col items-center text-center group"
                >
                  {/* Step Number Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-extrabold text-base flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform">
                    {s.step}
                  </div>

                  {/* Step Icon */}
                  <div className="text-2xl mb-2"><UiIcon name={s.icon} className="w-4 h-4 inline-block shrink-0" /></div>

                  {/* Step Title */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    {s.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-slate-500 dark:text-slate-300 text-xs leading-relaxed m-0">
                    {s.desc}
                  </p>

                  {/* Connecting Arrow for desktop (between cards 1->2, 2->3, 3->4) */}
                  {idx < 3 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-300 items-center justify-center text-xs shadow-xs font-bold"
                    >
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Urgent CTA Banner (with Proper Bottom Spacing) ── */}
        <div className="bg-white dark:bg-[#070D18] border-t border-slate-200/80 dark:border-slate-800 py-12 px-6 sm:px-8 pb-28">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white shadow-xl relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-gradient-to-br from-orange-500/20 to-amber-500/10 blur-3xl pointer-events-none"
            />
            <div className="relative z-10 text-center md:text-left">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
                <UiIcon name="rocket" className="w-4 h-4 inline-block shrink-0" /> Need something custom & urgent?
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1 mb-2 tracking-tight">
                Tell us what you need done right now
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm m-0 max-w-lg">
                Our Saarthi Express team will assign a vetted specialist and begin delivery immediately.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 shrink-0 flex-wrap justify-center">
              <a
                href="https://wa.me/918595025753"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold text-xs bg-emerald-600 hover:bg-emerald-700 shadow-md transition-transform hover:scale-[1.02] text-decoration-none"
              >
                <span><UiIcon name="smartphone" className="w-4 h-4 inline-block shrink-0" /> WhatsApp Us</span>
              </a>
              <button
                type="button"
                onClick={() => handleOpenChat('I need express delivery help with my project')}
                className="inline-flex items-center gap-2 py-3 px-6 rounded-full text-white font-bold text-xs bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 shadow-md transition-transform hover:scale-[1.02] cursor-pointer border-0"
              >
                <span><UiIcon name="message" className="w-4 h-4 inline-block shrink-0" /> Talk to Your Saarthi (AI) →</span>
              </button>
            </div>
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
