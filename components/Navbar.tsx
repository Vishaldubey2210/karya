'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import EstimateModal from './EstimateModal'

interface AuthUser {
  id: number
  fullname: string
  role: string
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [estimateOpen, setEstimateOpen] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState('US')

  const [user, setUser] = useState<AuthUser | null>(null)
  const [authChecked, setAuthChecked] = useState(false)

  const pathname = usePathname()
  const router = useRouter()
  const servicesMenuRef = useRef<HTMLDivElement>(null)
  const resourcesMenuRef = useRef<HTMLDivElement>(null)

  /* ── Scroll detection ─────────────────────────────────────── */
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 15)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Click outside to close dropdowns ─────────────────────── */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
      if (resourcesMenuRef.current && !resourcesMenuRef.current.contains(event.target as Node)) {
        setResourcesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  /* ── Close menus on route change & Escape key ─────────────── */
  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setResourcesOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setServicesOpen(false)
        setResourcesOpen(false)
        setEstimateOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  /* ── Scroll lock when mobile open ────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  /* ── Auth check ──────────────────────────────────────────── */
  useEffect(() => {
    const checkAuth = async () => {
      try {
        let res = await fetch('/api/auth/me')
        if (res.status === 401) {
          const r = await fetch('/api/auth/refresh', { method: 'POST' })
          if (r.ok) res = await fetch('/api/auth/me')
        }
        if (res.ok) {
          const data = await res.json()
          setUser({ id: data.id, fullname: data.fullname, role: data.role })
        }
      } catch { /* silent */ }
      setAuthChecked(true)
    }
    checkAuth()
  }, [pathname])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    router.push('/')
  }

  const getDashboardLink = () => {
    if (!user) return '/dashboard'
    if (user.role === 'super_admin' || user.role === 'admin') return '/admin'
    if (user.role === 'vendor') return '/vendor'
    return '/dashboard'
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40">
        {/* ── Slim, Refined Top Utility Bar ─────────────────── */}
        <div className="bg-slate-950 text-slate-300 text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-slate-800/80 transition-colors">
          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto flex items-center justify-between gap-3">
            {/* Left: Official Contact Phone & Email */}
            <div className="flex items-center gap-3 sm:gap-6 shrink-0">
              {/* Phone / Call */}
              <a
                href="tel:+918595025753"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                title="Call official support (+91-8595025753)"
              >
                <span className="w-4.5 h-4.5 rounded-full bg-slate-900 border border-slate-700/80 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300 transition-colors shrink-0">
                  <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="font-semibold text-slate-200 group-hover:text-white tracking-tight">
                  +91-8595025753
                </span>
              </a>

              {/* Email (hidden on small screens to prevent mobile crowding; fully visible on sm+) */}
              <a
                href="mailto:support@karyasaarthi.com"
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors group"
                title="Official support email"
              >
                <span className="w-4.5 h-4.5 rounded-full bg-slate-900 border border-slate-700/80 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 transition-colors shrink-0">
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="font-medium text-slate-300 group-hover:text-white">
                  support@karyasaarthi.com
                </span>
              </a>
            </div>

            {/* Center: Global Tagline (Hidden on mobile/tablet to stay minimal, visible on xl) */}
            <div className="hidden xl:flex items-center gap-2 text-slate-400 text-[11px] font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Global Academic &amp; Technical Project Solutions • 24/7 Expert Support</span>
            </div>

            {/* Right: Currency / Country Selector & Quick Estimate */}
            <div className="flex items-center gap-2 ml-auto shrink-0">
              {/* Country & Currency Selector */}
              <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded-md text-slate-300 text-[11px]">
                <span className="text-xs">🌐</span>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="bg-transparent text-slate-300 text-[11px] font-medium focus:outline-none cursor-pointer pr-1"
                  aria-label="Select Country and Currency"
                >
                  <option value="US" className="bg-slate-900 text-white">🇺🇸 USD ($)</option>
                  <option value="IN" className="bg-slate-900 text-white">🇮🇳 INR (₹)</option>
                  <option value="UK" className="bg-slate-900 text-white">🇬🇧 GBP (£)</option>
                  <option value="CA" className="bg-slate-900 text-white">🇨🇦 CAD ($)</option>
                  <option value="AU" className="bg-slate-900 text-white">🇦🇺 AUD ($)</option>
                  <option value="EU" className="bg-slate-900 text-white">🇪🇺 EUR (€)</option>
                  <option value="Global" className="bg-slate-900 text-white">🌍 Global (USD $)</option>
                </select>
              </div>

              {/* Estimate Cost Pill (hidden on narrow screens to avoid crowding, visible on sm+) */}
              <button
                onClick={() => setEstimateOpen(true)}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-[11px] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>⚡ Estimate</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Main Navigation ─────────────────────────────────── */}
        <nav
          className={`w-full transition-all duration-200 border-b ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-xs'
              : 'bg-white/90 backdrop-blur-md border-slate-200/70'
          }`}
          aria-label="Main navigation"
        >
          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 text-slate-900 group shrink-0 mr-1"
              aria-label="Karya Saarthi homepage"
            >
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-slate-200/80 bg-white flex items-center justify-center p-0.5 shadow-2xs group-hover:scale-105 transition-transform">
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span
                  className="font-bold text-sm sm:text-base tracking-tight text-slate-900 leading-tight"
                  style={{ color: '#0f172a' }}
                >
                  Karya Saarthi
                </span>
                <span
                  className="text-[9px] sm:text-[10px] text-slate-500 font-medium tracking-wide hidden sm:inline lg:hidden xl:inline leading-none"
                  style={{ color: '#64748b' }}
                >
                  Global Project Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2 whitespace-nowrap">
              {/* Home */}
              <Link
                href="/"
                className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                Home
              </Link>

              {/* Services Dropdown */}
              <div className="relative" ref={servicesMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(!servicesOpen)
                    setResourcesOpen(false)
                  }}
                  className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                >
                  Services
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      href="/services#academic"
                      className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600">
                        Academic &amp; Research Support
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Thesis, research methodology &amp; technical write-ups
                      </p>
                    </Link>
                    <Link
                      href="/services#technical"
                      className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600">
                        Software &amp; Web Development
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Modern web applications, APIs, UI/UX &amp; cloud code
                      </p>
                    </Link>
                    <Link
                      href="/services#marketing"
                      className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600">
                        Digital Growth &amp; Marketing
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        International SEO, content strategy &amp; analytics
                      </p>
                    </Link>
                    <div className="border-t border-slate-100 my-1 pt-1">
                      <Link
                        href="/saarthi-xpress"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-amber-50/70 hover:bg-amber-100/70 text-amber-900 transition-colors"
                        onClick={() => setServicesOpen(false)}
                      >
                        <span className="text-xs font-semibold flex items-center gap-1.5">
                          ⚡ Saarthi Xpress
                        </span>
                        <span className="text-[10px] uppercase font-bold text-amber-700 bg-amber-200/60 px-2 py-0.5 rounded-full">
                          Fast Track
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Saarthi Xpress — Elegantly Highlighted Fast Track */}
              <Link
                href="/saarthi-xpress"
                className="px-2.5 xl:px-3 py-1 rounded-full text-xs xl:text-sm font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100/80 border border-amber-200/90 shadow-2xs transition-all flex items-center gap-1.5 hover:scale-[1.02]"
                title="Saarthi Xpress — 24h to 72h Fast-Track Specialist Delivery"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span>⚡ Saarthi Xpress</span>
              </Link>

              {/* How It Works */}
              <Link
                href="/#how-it-works"
                className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                How It Works
              </Link>

              {/* Portfolio */}
              <Link
                href="/#portfolio"
                className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                Portfolio
              </Link>

              {/* About Us */}
              <Link
                href="/about"
                className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                About Us
              </Link>

              {/* Resources Dropdown */}
              <div className="relative" ref={resourcesMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setResourcesOpen(!resourcesOpen)
                    setServicesOpen(false)
                  }}
                  className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer"
                  aria-expanded={resourcesOpen}
                  aria-haspopup="true"
                >
                  Resources
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {resourcesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <Link
                      href="/blogs"
                      className="block p-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      📖 Engineering &amp; Research Blog
                    </Link>
                    <Link
                      href="/podcasts"
                      className="block p-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      🎙️ Tech &amp; Career Podcasts
                    </Link>
                    <Link
                      href="/#faq"
                      className="block p-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                      onClick={() => setResourcesOpen(false)}
                    >
                      ❓ Frequently Asked Questions
                    </Link>
                  </div>
                )}
              </div>

              {/* Enterprise */}
              <Link
                href="/contact?type=enterprise"
                className="px-2 xl:px-2.5 py-1.5 rounded-lg text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                Enterprise
              </Link>
            </div>

            {/* Desktop Actions & CTAs */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0 whitespace-nowrap ml-auto">
              {/* WhatsApp Circular Icon Button */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-2xs hover:opacity-95 hover:scale-105 transition-all shrink-0 cursor-pointer"
                title="Chat on WhatsApp (+91-8595025753)"
                aria-label="WhatsApp Support (+91-8595025753)"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="#ffffff"
                  className="w-4.5 h-4.5 shrink-0"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
              </a>

              {/* Mail (Email) Circular Icon Button */}
              <a
                href="mailto:support@karyasaarthi.com"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200/90 shadow-2xs hover:scale-105 transition-all shrink-0 cursor-pointer"
                title="Send an email (support@karyasaarthi.com)"
                aria-label="Email Support (support@karyasaarthi.com)"
              >
                <svg
                  className="w-4.5 h-4.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>

              {authChecked && user ? (
                <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
                  <Link
                    href={getDashboardLink()}
                    className="px-3 py-2 text-xs xl:text-sm font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-2.5 py-2 text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    Logout
                  </button>
                </div>
              ) : authChecked ? (
                <div className="flex items-center gap-2 xl:gap-2.5 shrink-0">
                  <Link
                    href="/login"
                    className="px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-all hover:shadow cursor-pointer shrink-0 whitespace-nowrap min-w-max"
                  >
                    Sign In
                  </Link>
                  <button
                    onClick={() => setEstimateOpen(true)}
                    className="px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-all hover:shadow cursor-pointer shrink-0 whitespace-nowrap min-w-max"
                  >
                    Get Project Estimate
                  </button>
                </div>
              ) : (
                <div className="w-24 h-9 bg-slate-100 rounded-xl animate-pulse shrink-0" />
              )}
            </div>

            {/* Mobile Actions: WhatsApp quick icon + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-2xs hover:scale-105 transition-all shrink-0 cursor-pointer"
                title="Chat on WhatsApp (+91-8595025753)"
                aria-label="WhatsApp Support (+91-8595025753)"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="#ffffff"
                  className="w-4 h-4 shrink-0"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
              </a>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Drawer ───────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fixed top-0 right-0 bottom-0 w-80 sm:w-96 max-w-[88vw] bg-white p-5 sm:p-6 shadow-2xl flex flex-col overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi"
                  width={28}
                  height={28}
                  className="object-contain"
                />
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-slate-900 leading-tight">Karya Saarthi</span>
                  <span className="text-[10px] text-slate-500 font-medium">Global Project Solutions</span>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quick Contact Card in Drawer */}
            <div className="my-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available 24/7
                </span>
                <span>Mon – Sat</span>
              </div>

              <div className="grid grid-cols-1 gap-1.5 pt-1">
                <a
                  href="tel:+918595025753"
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white text-slate-700 hover:text-slate-900 transition-colors text-xs font-semibold"
                >
                  <span className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span>+91-8595025753</span>
                </a>

                <a
                  href="mailto:support@karyasaarthi.com"
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white text-slate-700 hover:text-slate-900 transition-colors text-xs font-medium"
                >
                  <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span className="truncate">support@karyasaarthi.com</span>
                </a>
              </div>

              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                }}
                className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg text-white font-semibold text-xs shadow-xs hover:opacity-95 transition-opacity"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#ffffff" className="shrink-0">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>

            {/* Navigation Links */}
            <div className="py-2 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                  pathname === '/'
                    ? 'text-indigo-600 bg-indigo-50 font-semibold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                Services Overview
              </Link>
              <Link
                href="/saarthi-xpress"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100/70 rounded-lg"
              >
                ⚡ Saarthi Xpress (Fast Track)
              </Link>
              <Link
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                How It Works
              </Link>
              <Link
                href="/#portfolio"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                  pathname === '/about'
                    ? 'text-indigo-600 bg-indigo-50 font-semibold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                About Us
              </Link>
              <Link
                href="/blogs"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                Blog &amp; Articles
              </Link>
              <Link
                href="/podcasts"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                Podcasts
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg"
              >
                Contact &amp; Support
              </Link>
            </div>

            {/* Bottom Actions */}
            <div className="mt-auto pt-4 border-t border-slate-200 space-y-2.5">
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setEstimateOpen(true)
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 text-white font-semibold text-xs text-center shadow-sm hover:bg-indigo-500 transition-colors"
              >
                ⚡ Get Project Estimate
              </button>

              {user ? (
                <div className="flex gap-2">
                  <Link
                    href={getDashboardLink()}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold text-center"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileOpen(false)
                    }}
                    className="py-2 px-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full py-2 text-center rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-xs"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Global Estimate Modal ────────────────────────────── */}
      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />
    </>
  )
}
