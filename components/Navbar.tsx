'use client'

// Vercel Live Deployment Release: Verified Sync for Damini - Updated Customer Inquiry, Color Changing Login & Interactive Logout

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import EstimateModal from './EstimateModal'
import { useLanguage } from '@/context/LanguageContext'
import ScrollingAnnouncementBar from './ScrollingAnnouncementBar'
import CountrySelectorModal from './CountrySelectorModal'
import CountryDropdownMenu from './CountryDropdownMenu'
import FestiveLogo from './FestiveLogo'

interface AuthUser {
  id: number
  fullname: string
  role: string
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [estimateOpen, setEstimateOpen] = useState(false)
  const { country, language, setLanguage, t, availableLanguages, isCountryModalOpen, setIsCountryModalOpen } = useLanguage()

  const [user, setUser] = useState<AuthUser | null>(null)

  const pathname = usePathname()
  const router = useRouter()
  const headerRef = useRef<HTMLElement>(null)

  /* -- Dynamic Header Height Measurement ---------------------- */
  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const updateHeight = () => {
      if (headerRef.current) {
        const h = headerRef.current.offsetHeight
        if (h > 0) {
          document.documentElement.style.setProperty('--navbar-height', h + 'px')
        }
      }
    }

    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    observer.observe(el)
    window.addEventListener('resize', updateHeight, { passive: true })
    window.addEventListener('orientationchange', updateHeight, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateHeight)
      window.removeEventListener('orientationchange', updateHeight)
    }
  }, [])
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
    setResourcesOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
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
      // If user is currently on login or signup pages, or just logged out, force unauthenticated state
      if (
        pathname === '/login' ||
        pathname === '/signup' ||
        pathname === '/staff-login' ||
        (typeof window !== 'undefined' && window.location.search.includes('logged_out=1'))
      ) {
        setUser(null)
        return
      }

      try {
        let res = await fetch('/api/auth/me')
        if (res.status === 401) {
          const r = await fetch('/api/auth/refresh', { method: 'POST' })
          if (r.ok) res = await fetch('/api/auth/me')
        }
        if (res.ok) {
          const data = await res.json()
          if (data && data.id) {
            setUser({ id: data.id, fullname: data.fullname, role: data.role })
          } else {
            setUser(null)
          }
        } else {
          setUser(null)
        }
      } catch {
        setUser(null)
      }
    }
    checkAuth()
  }, [pathname])

  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutNotice, setLogoutNotice] = useState<string | null>(null)

  const handleLogout = async () => {
    if (isLoggingOut) return
    setIsLoggingOut(true)
    setLogoutNotice('Logging out...')

    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (err) {
      console.warn('Logout API error:', err)
    }

    try {
      localStorage.clear()
      sessionStorage.clear()
      document.cookie = 'access_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;'
      document.cookie = 'refresh_token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;'
    } catch {}

    setUser(null)
    setLogoutNotice('You have been logged out successfully!')

    // Hard redirect to login page so session cookies & cached state are completely refreshed
    setTimeout(() => {
      window.location.href = '/login?logged_out=1'
    }, 400)
  }

  const [fontTheme, setFontTheme] = useState<'default' | 'flow' | 'teal' | 'blue' | 'gold'>('default')
  const [themeNotice, setThemeNotice] = useState<string | null>(null)

  const applyFontThemeClass = (theme: string) => {
    if (typeof document === 'undefined') return
    document.body.classList.remove('font-theme-flow', 'font-theme-teal', 'font-theme-blue', 'font-theme-gold')
    if (theme !== 'default') {
      document.body.classList.add(`font-theme-${theme}`)
    }
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ks_font_theme') as 'default' | 'flow' | 'teal' | 'blue' | 'gold' | null
      if (saved && ['default', 'flow', 'teal', 'blue', 'gold'].includes(saved)) {
        setFontTheme(saved)
        applyFontThemeClass(saved)
      }
    } catch {}
  }, [])

  const cycleFontTheme = () => {
    const sequence: ('default' | 'flow' | 'teal' | 'blue' | 'gold')[] = ['default', 'flow', 'teal', 'blue', 'gold']
    const nextIdx = (sequence.indexOf(fontTheme) + 1) % sequence.length
    const nextTheme = sequence[nextIdx]
    setFontTheme(nextTheme)
    applyFontThemeClass(nextTheme)
    try {
      localStorage.setItem('ks_font_theme', nextTheme)
    } catch {}

    const labels: Record<string, string> = {
      default: 'Classic Corporate Font',
      flow: '🌈 Multi-Color Flowing Font Mode',
      teal: '🌊 Emerald & Mint Font Glow',
      blue: '⚡ Electric Indigo Font Glow',
      gold: '🌅 Sunset Gold Font Glow',
    }
    setThemeNotice(labels[nextTheme])
    setTimeout(() => setThemeNotice(null), 2500)
  }

  const getDashboardLink = () => {
    if (!user) return '/dashboard'
    if (user.role === 'super_admin' || user.role === 'admin') return '/admin'
    if (user.role === 'vendor') return '/vendor'
    return '/dashboard'
  }

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
        {/* ── Top Scrolling Marquee Announcement Bar ─────────── */}
        <ScrollingAnnouncementBar onOfferClick={() => setEstimateOpen(true)} />

        {/* ── Slim, Refined Top Utility Bar ─────────────────── */}
        <div className="bg-slate-950 text-slate-300 text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-6 border-b border-slate-800/80 transition-colors">
          <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto flex items-center justify-between gap-2 sm:gap-3 min-w-0">
            {/* Left: Official Contact Phone & Email */}
            <div className="flex items-center gap-2.5 sm:gap-6 min-w-0 shrink">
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
                <span className="w-5 h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 group-hover:text-teal-200 transition-colors shrink-0">
                  <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                <span className="font-medium text-slate-300 group-hover:text-white">
                  support@karyasaarthi.com
                </span>
              </a>
            </div>

            {/* Right: Currency / Country Selector */}
            <div className="flex items-center gap-2 ml-auto shrink-0">
              {/* 195 Countries Dynamic Hover & Click Selector */}
              <CountryDropdownMenu onOpenFullModal={() => setIsCountryModalOpen(true)} />
            </div>
          </div>
        </div>

        {/* ── Main Navigation ─────────────────────────────────── */}
        <nav
          className={`w-full transition-all duration-200 border-b ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-sm'
              : 'bg-white/95 backdrop-blur-md border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]'
          }`}
          aria-label="Main navigation"
        >
          <div className="w-full max-w-[1720px] mx-auto px-2 sm:px-3 lg:px-4 xl:px-4 2xl:px-5 h-14 sm:h-16 flex items-center justify-between gap-1 xl:gap-2">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center text-slate-900 group shrink-0 mr-1 xl:mr-2"
              aria-label="Karya Saarthi homepage"
            >
              <FestiveLogo size={40} showBadge={true} />
            </Link>

            {/* Desktop Navigation Links - Ordered according to standard UX hierarchy:
                1. Home  2. About Us  3. Services  4. How It Works  5. Portfolio  6. Enterprise  7. Resources */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5 whitespace-nowrap min-w-0">
              {/* 1. Home */}
              <Link
                href="/"
                className={`desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                  pathname === '/' ? 'text-[#0E9E83]' : ''
                }`}
              >
                {t('nav.home', 'Home')}
              </Link>

              {/* 2. About Us */}
              <Link
                href="/about"
                className={`desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                  pathname === '/about' ? 'text-[#0E9E83]' : ''
                }`}
              >
                {t('nav.about', 'About Us')}
              </Link>

              {/* 3. Services */}
              <Link
                href="/services"
                className={`desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                  pathname === '/services' ? 'text-[#0E9E83]' : ''
                }`}
              >
                {t('nav.services', 'Services')}
              </Link>

              {/* 4. How It Works */}
              <Link
                href="/#workflow"
                className="desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              >
                {t('nav.howItWorks', 'How It Works')}
              </Link>

              {/* 5. Portfolio */}
              <Link
                href="/portfolio"
                className={`desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                  pathname === '/portfolio' ? 'text-[#0E9E83]' : ''
                }`}
              >
                {t('nav.portfolio', 'Portfolio')}
              </Link>

              {/* 6. Enterprise */}
              <Link
                href="/contact?type=enterprise"
                className="desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              >
                {t('nav.enterprise', 'Enterprise')}
              </Link>

              {/* 7. Resources Dropdown */}
              <div className="relative inline-flex items-center" ref={resourcesMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setResourcesOpen(!resourcesOpen)
                  }}
                  className="desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
                  aria-expanded={resourcesOpen}
                  aria-haspopup="true"
                >
                  {t('nav.resources', 'Resources')}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {resourcesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-[#E5E7EB] p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    style={{
                      backgroundColor: '#FFFFFF',
                      opacity: 1,
                      zIndex: 50,
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <div className="space-y-1">
                      <Link
                        href="/blogs"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors group"
                        style={{ color: '#1e293b' }}
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-6 h-6 rounded-md bg-teal-50 text-teal-600 flex items-center justify-center text-xs shrink-0 group-hover:scale-105 transition-transform">
                          📝
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 group-hover:text-[#0E9E83] leading-snug">
                            Engineering &amp; Research Blog
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Technical articles &amp; deep-dives
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/podcasts"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors group"
                        style={{ color: '#1e293b' }}
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center text-xs shrink-0 group-hover:scale-105 transition-transform">
                          🎙️
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 group-hover:text-[#0E9E83] leading-snug">
                            Tech &amp; Career Podcasts
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Audio discussions &amp; advice
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/referral"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors group"
                        style={{ color: '#1e293b' }}
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs shrink-0 group-hover:scale-105 transition-transform">
                          🎁
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 group-hover:text-[#0E9E83] leading-snug">
                            Refer &amp; Earn Rewards
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Direct cash rewards &amp; discounts
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/influencer"
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors group"
                        style={{ color: '#1e293b' }}
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs shrink-0 group-hover:scale-105 transition-transform">
                          🌟
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 group-hover:text-[#0E9E83] leading-snug">
                            Influencer Partner Program
                          </span>
                          <span className="text-[10px] text-slate-500 font-normal">
                            Creator commissions &amp; perks
                          </span>
                        </div>
                      </Link>

                      <div className="pt-1 mt-1 border-t border-slate-100">
                        <Link
                          href="/#faqs"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors group"
                          style={{ color: '#334155' }}
                          onClick={() => setResourcesOpen(false)}
                        >
                          <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-600 flex items-center justify-center text-[11px] shrink-0">
                            ❓
                          </span>
                          <span className="font-medium text-slate-800 group-hover:text-[#0E9E83]">
                            Frequently Asked Questions
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Actions & CTAs (Far Right) */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 2xl:gap-2.5 shrink-0 whitespace-nowrap ml-auto">
              {/* Highlighted Saarthi Xpress CTA Pill Button */}
              <Link
                href="/saarthi-xpress"
                className="h-9 px-3 xl:px-3.5 rounded-full text-xs 2xl:text-sm font-black bg-gradient-to-r from-[#F2A900] via-amber-400 to-[#F2A900] hover:from-amber-400 hover:to-amber-300 border border-amber-500/60 shadow-2xs hover:shadow-sm transition-all inline-flex items-center gap-1.5 hover:scale-[1.02] shrink-0"
                style={{ color: '#172B45' }}
                title="Saarthi Xpress - 24h to 72h Fast-Track Specialist Delivery"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#172B45] animate-ping shrink-0" />
                <span className="font-extrabold" style={{ color: '#172B45' }}>Saarthi Xpress</span>
              </Link>

              {/* WhatsApp Circular Icon Button - Active & Visible on xl+ */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                }}
                className="hidden xl:flex w-9 h-9 rounded-full items-center justify-center text-white shadow-xs hover:bg-[#1EBE5D] hover:scale-105 transition-all shrink-0 cursor-pointer"
                title="Chat on WhatsApp (+91-8595025753)"
                aria-label="WhatsApp Support (+91-8595025753)"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="#ffffff"
                  className="w-4 h-4 2xl:w-4.5 2xl:h-4.5 shrink-0"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
              </a>

              {/* Mail (Email) Circular Icon Button - Active & Visible on xl+ */}
              <a
                href="mailto:support@karyasaarthi.com"
                className="hidden xl:flex w-9 h-9 rounded-full items-center justify-center bg-[#172B45] hover:bg-[#0E9E83] text-white shadow-xs hover:scale-105 transition-all shrink-0 cursor-pointer"
                title="Send an email (support@karyasaarthi.com)"
                aria-label="Email Support (support@karyasaarthi.com)"
              >
                <svg
                  className="w-4 h-4 2xl:w-4.5 2xl:h-4.5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>

              {/* Desktop Auth & Actions: Responsive to Authentication State */}
              <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
                {/* 0. Color Changing Font Theme Button */}
                <button
                  type="button"
                  onClick={cycleFontTheme}
                  className="group/fontcolor h-9 px-3 xl:px-3.5 text-xs xl:text-sm font-extrabold rounded-xl border border-teal-300/80 bg-gradient-to-r from-teal-50 via-sky-50 to-amber-50 hover:from-teal-100 hover:via-sky-100 hover:to-amber-100 shadow-xs hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
                  title="Click to change font & website theme colors"
                >
                  <span className="text-sm transition-transform duration-300 group-hover/fontcolor:rotate-45">🎨</span>
                  <span className="ks-text-color-shift font-black tracking-wide">Color Changing</span>
                </button>

                {/* Dashboard Button */}
                <Link
                  href={user ? getDashboardLink() : '/dashboard'}
                  className="h-9 px-3 xl:px-3.5 text-xs xl:text-sm font-bold rounded-xl bg-[#172B45] text-white border border-[#172B45] hover:bg-gradient-to-r hover:from-[#0E9E83] hover:to-[#159B83] hover:border-teal-400 hover:text-cyan-200 shadow-xs hover:shadow-md hover:shadow-teal-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 inline-flex items-center justify-center cursor-pointer shrink-0 whitespace-nowrap"
                  title="Open Client Dashboard & Workspace"
                >
                  Dashboard
                </Link>

                {user && pathname !== '/login' && pathname !== '/signup' && pathname !== '/staff-login' ? (
                  /* ── When User IS Logged In: SHOW LOGOUT (Hide Login & Sign In) ── */
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="group/logout h-9 px-3.5 xl:px-4 text-xs xl:text-sm font-bold rounded-xl border border-rose-300 bg-rose-50/90 text-rose-700 hover:bg-gradient-to-r hover:from-[#E11D48] hover:via-[#DC2626] hover:to-[#991B1B] hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-rose-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-75 disabled:cursor-not-allowed"
                    title="Sign out of your account"
                  >
                    {isLoggingOut ? (
                      <>
                        <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>Logging out...</span>
                      </>
                    ) : (
                      <>
                        <span>Logout</span>
                        <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover/logout:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                      </>
                    )}
                  </button>
                ) : (
                  /* ── When User IS NOT Logged In: SHOW LOGIN & SIGN IN (Hide Logout) ── */
                  <>
                    <Link
                      href="/login"
                      className="h-9 px-3.5 xl:px-4 text-xs xl:text-sm font-bold rounded-xl bg-[#0E9E83] text-white border border-[#0E9E83] hover:bg-gradient-to-r hover:from-[#F59E0B] hover:via-[#D97706] hover:to-[#B45309] hover:text-slate-950 hover:border-amber-400 shadow-xs hover:shadow-md hover:shadow-amber-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 inline-flex items-center justify-center cursor-pointer shrink-0 whitespace-nowrap"
                      title="Log In to your Account"
                    >
                      Login
                    </Link>

                    <Link
                      href="/login"
                      className="h-9 px-3.5 xl:px-4 text-xs xl:text-sm font-bold rounded-xl bg-white text-slate-800 border border-slate-300 hover:bg-gradient-to-r hover:from-[#1E40AF] hover:via-[#2563EB] hover:to-[#3B82F6] hover:text-white hover:border-blue-500 shadow-xs hover:shadow-md hover:shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 inline-flex items-center justify-center cursor-pointer shrink-0 whitespace-nowrap"
                      title="Sign In to Portal"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile & Tablet Actions: Color Changing + Login Button + WhatsApp + Hamburger */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={cycleFontTheme}
                className="inline-flex h-8 w-8 sm:h-9 sm:w-9 rounded-lg sm:rounded-xl border border-teal-300 bg-teal-50 items-center justify-center text-sm shadow-xs transition-transform active:scale-90"
                title="Change font colors"
              >
                🎨
              </button>
              <Link
                href="/login"
                className="inline-flex h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl bg-[#0E9E83] hover:bg-gradient-to-r hover:from-[#F59E0B] hover:to-[#D97706] hover:text-slate-950 text-white text-[11px] sm:text-xs font-bold items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                title="Log In to your Account"
              >
                Login
              </Link>
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white shadow-xs hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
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
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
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
              <FestiveLogo size={28} showBadge={true} />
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

            {/* Mobile Country & Language Selector */}
            <div className="my-2.5 p-2.5 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-medium">Country &amp; Currency:</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setIsCountryModalOpen(true)
                  }}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold text-xs border border-slate-700"
                >
                  <span>{country.flag} {country.name}</span>
                  <span className="text-[10px] text-teal-400">({country.currency}) ▾</span>
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800">
                <span className="text-slate-400 font-medium">Website Language:</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="bg-slate-800 border border-slate-700 text-white text-xs rounded px-2 py-0.5 focus:outline-none"
                >
                  {availableLanguages.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.flag} {l.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>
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
                  <span className="w-5 h-5 rounded-md bg-[#0B2545] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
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

            {/* Highlighted Saarthi Xpress Mobile CTA Card */}
            <div className="my-2">
              <Link
                href="/saarthi-xpress"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 text-amber-950 font-bold text-xs border border-amber-500/50 shadow-sm hover:scale-[1.01] transition-transform"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-950 animate-ping shrink-0" />
                  <span className="font-extrabold tracking-tight text-sm">Saarthi Xpress</span>
                </div>
                <span className="text-[10px] uppercase font-black bg-amber-950 text-amber-300 px-2.5 py-0.5 rounded-full tracking-wider">
                  Fast Track
                </span>
              </Link>
            </div>

            {/* Navigation Links - Standard UX Order:
                1. Home  2. About Us  3. Services  4. How It Works  5. Portfolio  6. Enterprise  7. Resources */}
            <div className="py-2 space-y-1">
              {/* 1. Home */}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                  pathname === '/'
                    ? 'text-[#0E9E83] bg-teal-50'
                    : 'text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83]'
                }`}
              >
                Home
              </Link>

              {/* 2. About Us */}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                  pathname === '/about'
                    ? 'text-[#0E9E83] bg-teal-50'
                    : 'text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83]'
                }`}
              >
                About Us
              </Link>

              {/* 3. Services */}
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                  pathname === '/services'
                    ? 'text-[#0E9E83] bg-teal-50'
                    : 'text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83]'
                }`}
              >
                Services
              </Link>

              {/* 4. How It Works */}
              <Link
                href="/#workflow"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83] rounded-lg transition-colors"
              >
                {t('nav.howItWorks', 'How It Works')}
              </Link>

              {/* 5. Portfolio */}
              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-bold rounded-lg transition-colors ${
                  pathname === '/portfolio'
                    ? 'text-[#0E9E83] bg-teal-50'
                    : 'text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83]'
                }`}
              >
                {t('nav.portfolio', 'Portfolio')}
              </Link>

              {/* 6. Enterprise */}
              <Link
                href="/contact?type=enterprise"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50 hover:text-[#0E9E83] rounded-lg transition-colors"
              >
                {t('nav.enterprise', 'Enterprise')}
              </Link>

              {/* 7. Resources Accordion/Group */}
              <div className="pt-2 mt-2 border-t border-slate-100">
                <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t('nav.resources', 'Resources')}
                </span>
                <Link
                  href="/blogs"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Engineering &amp; Research Blog
                </Link>
                <Link
                  href="/podcasts"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Tech &amp; Career Podcasts
                </Link>
                <Link
                  href="/referral"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Refer &amp; Earn Rewards
                </Link>
                <Link
                  href="/influencer"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  Influencer Partner Program
                </Link>
                <Link
                  href="/#faqs"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  ❓ Frequently Asked Questions
                </Link>
              </div>
            </div>

            {/* Bottom Actions: Color Changing Button, Dashboard, Logout, Login, Sign In */}
            <div className="mt-auto pt-4 border-t border-slate-200 space-y-2">
              {/* Mobile Color Changing Font Theme Button */}
              <button
                type="button"
                onClick={() => {
                  cycleFontTheme()
                }}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-teal-300/80 bg-gradient-to-r from-teal-50 via-sky-50 to-amber-50 hover:from-teal-100 hover:to-amber-100 text-slate-800 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95"
              >
                <span className="text-sm">🎨</span>
                <span className="ks-text-color-shift font-black">Color Changing (Font Theme)</span>
              </button>

              {/* Mobile Drawer Auth: Switch between Logout (when user logged in) and Login/SignIn (when logged out) */}
              {user && pathname !== '/login' && pathname !== '/signup' && pathname !== '/staff-login' ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={getDashboardLink()}
                    onClick={() => setMobileOpen(false)}
                    className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold text-center transition-colors shadow-xs"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={() => {
                      setMobileOpen(false)
                      handleLogout()
                    }}
                    className="group/moblogout min-h-[42px] px-3 py-2 rounded-xl border border-rose-300 bg-rose-50/90 text-rose-700 hover:bg-gradient-to-r hover:from-[#E11D48] hover:via-[#DC2626] hover:to-[#991B1B] hover:text-white hover:border-transparent text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-95 disabled:opacity-75"
                  >
                    {isLoggingOut ? (
                      <span>Logging out...</span>
                    ) : (
                      <>
                        <span>Logout</span>
                        <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover/moblogout:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="w-full min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold text-center transition-colors shadow-xs"
                  >
                    Dashboard
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl bg-[#0E9E83] hover:bg-[#F59E0B] text-white hover:text-slate-950 text-xs font-bold text-center transition-colors shadow-xs"
                    >
                      Login
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl border border-slate-300 bg-white hover:bg-blue-600 hover:text-white text-slate-800 text-xs font-bold text-center transition-colors shadow-xs"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Global Estimate Modal ────────────────────────────── */}
      <CountrySelectorModal
        isOpen={isCountryModalOpen}
        onClose={() => setIsCountryModalOpen(false)}
      />

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />

      {/* ── Prominent Logout Toast Notification ───────────────── */}
      {logoutNotice && (
        <div className="fixed top-24 right-4 sm:right-8 z-[9999] bg-white border-2 border-rose-400 shadow-2xl shadow-rose-500/20 rounded-2xl p-4 flex items-center gap-3.5 max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center text-white font-black text-lg shrink-0 shadow-md shadow-rose-500/30">
            ✓
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
              {logoutNotice}
            </p>
            <p className="text-[11px] font-semibold text-rose-600 mt-0.5">
              Redirecting to Login Portal...
            </p>
          </div>
        </div>
      )}

      {/* ── Prominent Font Color Theme Change Toast ───────────── */}
      {themeNotice && (
        <div className="fixed top-24 right-4 sm:right-8 z-[9999] bg-white border-2 border-teal-400 shadow-2xl shadow-teal-500/20 rounded-2xl p-4 flex items-center gap-3.5 max-w-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 via-sky-500 to-indigo-600 flex items-center justify-center text-white font-black text-lg shrink-0 shadow-md shadow-teal-500/30 animate-pulse">
            🎨
          </div>
          <div>
            <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
              Font Color Theme Changed!
            </p>
            <p className="text-[11px] font-semibold text-teal-600 mt-0.5">
              {themeNotice}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
