'use client'

// Branch: features-4-updated-website-about-page-damini -> Pull Request to main
// Feature #4: 200% Mobile & Cross-Device Responsive Architecture - Damini Yadav
// 1. Guaranteed Support Email (support@karyasaarthi.com) & Phone (+91-8595025753) 100% visible across ALL mobile screens (320px-430px Motorola, iPhone, Android)
// 2. Dynamic ResizeObserver header measurement preventing any layout shifts, clipping, or overlapping
// 3. Strict alignment parity across Mobile, Tablet, iPad, and High-Resolution Desktops
// 4. Preserves 100% of existing features, routes, contacts, promotions, and authentication state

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
import { useTheme } from '@/context/ThemeContext'
import { Sun, Moon, ChevronDown } from 'lucide-react'

interface AuthUser {
  id: number
  fullname: string
  role: string
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(true)
  const [estimateOpen, setEstimateOpen] = useState(false)
  const { country, language, setLanguage, t, availableLanguages, isCountryModalOpen, setIsCountryModalOpen } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  const [user, setUser] = useState<AuthUser | null>(null)
  const [authChecked, setAuthChecked] = useState(false)

  const pathname = usePathname()
  const router = useRouter()
  const headerRef = useRef<HTMLElement>(null)
  const resourcesMenuRef = useRef<HTMLDivElement>(null)
  const resourcesTimerRef = useRef<NodeJS.Timeout | null>(null)

  /* ── Dynamic Header Height Measurement ────────────────────── */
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

  /* ── Real Authentication Check ───────────────────────────── */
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
        setAuthChecked(true)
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
      } finally {
        setAuthChecked(true)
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

    // Hard redirect to login page with parameter
    setTimeout(() => {
      window.location.href = '/login?logged_out=1'
    }, 400)
  }

  const getDashboardLink = () => {
    if (!user) return '/dashboard'
    if (user.role === 'super_admin' || user.role === 'admin') return '/admin'
    if (user.role === 'vendor') return '/vendor'
    return '/dashboard'
  }

  // Hover helpers for Resources Dropdown (Stripe style smooth hover with delay)
  const handleResourcesMouseEnter = () => {
    if (resourcesTimerRef.current) clearTimeout(resourcesTimerRef.current)
    setResourcesOpen(true)
  }

  const handleResourcesMouseLeave = () => {
    if (resourcesTimerRef.current) clearTimeout(resourcesTimerRef.current)
    resourcesTimerRef.current = setTimeout(() => {
      setResourcesOpen(false)
    }, 180)
  }

  // Active link check helper
  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  // Guaranteed direct navigation handler to avoid client-side router stalls or prefetch freeze
  const handleDirectNav = (url: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    if (typeof window !== 'undefined' && window.location.pathname === url) {
      return
    }
    window.location.href = url
  }

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
        {/* ── Tier 1: Top Promotional Announcement Bar ─────────── */}
        <ScrollingAnnouncementBar onOfferClick={() => setEstimateOpen(true)} />

        {/* ── Tier 2: Contact Information & Utility Bar ─────────── */}
        <div className="bg-[#050C18] dark:bg-[#07192F] text-slate-300 text-[10px] sm:text-xs py-1 sm:py-1.5 px-2.5 sm:px-6 border-b border-slate-800/80 dark:border-slate-700/60 transition-colors">
          <div className="w-full max-w-[1720px] mx-auto flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1 min-w-0">
            {/* Left: Clickable Contact Phone & Email (Always 100% visible across ALL mobile screens, tablets & desktops) */}
            <div className="flex items-center gap-2.5 sm:gap-5 min-w-0 flex-wrap sm:flex-nowrap">
              {/* Phone / Call */}
              <a
                href="tel:+918595025753"
                className="inline-flex items-center gap-1 sm:gap-1.5 text-slate-200 hover:text-white transition-colors group cursor-pointer shrink-0"
                title="Call official support (+91-8595025753)"
              >
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-slate-900 border border-slate-700/80 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300 transition-colors shrink-0">
                  <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="font-semibold tracking-tight whitespace-nowrap text-[10px] sm:text-xs">
                  +91-8595025753
                </span>
              </a>

              {/* Email (Always 100% visible on every mobile device, no hiding) */}
              <a
                href="mailto:support@karyasaarthi.com"
                className="inline-flex items-center gap-1 sm:gap-1.5 text-slate-300 hover:text-white transition-colors group cursor-pointer shrink-0"
                title="Send an email to support@karyasaarthi.com"
              >
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-300 group-hover:text-teal-200 transition-colors shrink-0">
                  <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-current" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                <span className="font-medium tracking-tight whitespace-nowrap text-[10px] sm:text-xs">
                  support@karyasaarthi.com
                </span>
              </a>
            </div>

            {/* Right: 195 Sovereign Countries & Currency Selector + Language Selector */}
            <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
              {/* Multi-Language Selector Dropdown */}
              <div className="hidden xs:flex items-center gap-1 bg-slate-900/90 border border-slate-700/80 rounded-lg px-2 py-0.5 text-[10px] sm:text-[11px] text-slate-300">
                <span className="text-xs">🌐</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="bg-transparent text-slate-200 border-none outline-none font-semibold cursor-pointer text-[10px] sm:text-[11px] pr-1"
                  aria-label="Select Website Language"
                >
                  {availableLanguages.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.nativeLabel || l.label} ({l.code.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>

              <CountryDropdownMenu onOpenFullModal={() => setIsCountryModalOpen(true)} />
            </div>
          </div>
        </div>

        {/* ── Tier 3: Main Navigation Bar ──────────────────────── */}
        <nav
          className={`w-full transition-all duration-200 border-b backdrop-blur-md ${
            scrolled
              ? 'bg-white/95 dark:bg-[#0B2545]/95 border-slate-200/90 dark:border-white/10 shadow-sm'
              : 'bg-white/95 dark:bg-[#0B2545]/95 border-slate-200/80 dark:border-white/10 shadow-[0_1px_3px_0_rgba(15,23,42,0.04)]'
          }`}
          style={theme === 'dark' ? { backgroundColor: 'rgba(11, 37, 69, 0.95)', borderColor: 'rgba(255, 255, 255, 0.08)' } : undefined}
          aria-label="Main navigation"
        >
          <div className="w-full max-w-[1720px] mx-auto px-3 sm:px-4 lg:px-5 xl:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 lg:gap-3">
            {/* Brand Logo & Title */}
            <Link
              href="/"
              className="flex items-center text-slate-900 dark:text-white group shrink-0 mr-1 lg:mr-2"
              aria-label="Karya Saarthi homepage"
            >
              <FestiveLogo size={38} showBadge={true} />
            </Link>

            {/* Desktop Navigation Links (UX Ordered: Home, About Us, Services, How It Works, Portfolio, Enterprise, Resources) */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 2xl:gap-2 whitespace-nowrap shrink-0">
              {/* 1. Home */}
              <Link
                href="/"
                className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out inline-flex items-center hover:-translate-y-0.5 hover:text-[#10b981] dark:hover:text-teal-300 group ${
                  isActive('/') && pathname === '/'
                    ? 'active text-[#0E9E83] dark:text-teal-400 font-bold bg-teal-50/80 dark:bg-teal-950/70 shadow-2xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <span>{t('nav.home', 'Home')}</span>
                <span
                  className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                    isActive('/') && pathname === '/' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>

              {/* 2. About Us */}
              <Link
                href="/about"
                className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out inline-flex items-center hover:-translate-y-0.5 hover:text-[#10b981] dark:hover:text-teal-300 group ${
                  isActive('/about')
                    ? 'active text-[#0E9E83] dark:text-teal-400 font-bold bg-teal-50/80 dark:bg-teal-950/70 shadow-2xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <span>{t('nav.about', 'About Us')}</span>
                <span
                  className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                    isActive('/about') ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>

              {/* 3. Services */}
              <Link
                href="/services"
                className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out inline-flex items-center hover:-translate-y-0.5 hover:text-[#10b981] dark:hover:text-teal-300 group ${
                  isActive('/services')
                    ? 'active text-[#0E9E83] dark:text-teal-400 font-bold bg-teal-50/80 dark:bg-teal-950/70 shadow-2xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <span>{t('nav.services', 'Services')}</span>
                <span
                  className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                    isActive('/services') ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>

              {/* 4. How It Works */}
              <Link
                href="/#workflow"
                className="desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium text-slate-700 dark:text-slate-200 hover:text-[#10b981] dark:hover:text-teal-300 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80 transition-all duration-300 ease-out hover:-translate-y-0.5 inline-flex items-center group"
              >
                <span>{t('nav.howItWorks', 'How It Works')}</span>
                <span className="absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100" />
              </Link>

              {/* 5. Portfolio */}
              <Link
                href="/portfolio"
                className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out inline-flex items-center hover:-translate-y-0.5 hover:text-[#10b981] dark:hover:text-teal-300 group ${
                  isActive('/portfolio')
                    ? 'active text-[#0E9E83] dark:text-teal-400 font-bold bg-teal-50/80 dark:bg-teal-950/70 shadow-2xs'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <span>{t('nav.portfolio', 'Portfolio')}</span>
                <span
                  className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                    isActive('/portfolio') ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>

              {/* 6. Enterprise */}
              <Link
                href="/enterprise"
                className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 inline-flex items-center group ${
                  isActive('/enterprise')
                    ? 'active text-[#10b981] dark:text-teal-400 bg-emerald-50/80 dark:bg-teal-950/70 font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#10b981] dark:hover:text-teal-300 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <span>{t('nav.enterprise', 'Enterprise')}</span>
                <span
                  className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                    isActive('/enterprise') ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </Link>

              {/* 7. Resources Dropdown */}
              <div
                className="relative inline-flex items-center"
                ref={resourcesMenuRef}
                onMouseEnter={handleResourcesMouseEnter}
                onMouseLeave={handleResourcesMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setResourcesOpen(!resourcesOpen)}
                  className={`desktop-nav-link relative px-1.5 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium text-slate-700 dark:text-slate-200 hover:text-[#10b981] dark:hover:text-teal-300 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80 transition-all duration-300 ease-out hover:-translate-y-0.5 flex items-center gap-1 cursor-pointer group ${
                    resourcesOpen ? 'active text-[#10b981] dark:text-teal-400 bg-emerald-50/80 dark:bg-slate-800' : ''
                  }`}
                  aria-expanded={resourcesOpen}
                  aria-haspopup="true"
                >
                  <span>{t('nav.resources', 'Resources')}</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 text-slate-500 dark:text-slate-400 group-hover:text-[#10b981] dark:group-hover:text-teal-300 ${
                      resourcesOpen ? 'rotate-180 text-[#10b981] dark:text-teal-400' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  <span
                    className={`absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
                      resourcesOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                    }`}
                  />
                </button>

                {resourcesOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-white/98 dark:bg-[#112D4E] backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/90 dark:border-slate-500/40 p-2.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    style={{
                      boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.05)',
                    }}
                  >
                    <div className="space-y-1">
                      {/* 1. Saarthi Solution Services */}
                      <Link
                        href="/services?tab=solution"
                        prefetch={false}
                        onClick={handleDirectNav('/services?tab=solution')}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-teal-50/60 dark:hover:bg-slate-800/80 transition-colors group"
                      >
                        <span className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/80 border border-teal-100/80 dark:border-teal-800 text-teal-600 dark:text-teal-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          ⚡
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug">
                            Saarthi Solution Services
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            AI, software, thesis &amp; engineering solutions
                          </span>
                        </div>
                      </Link>

                      {/* 2. Saarthi Xpress (Fast Track) */}
                      <Link
                        href="/saarthi-xpress"
                        prefetch={false}
                        onClick={handleDirectNav('/saarthi-xpress')}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-amber-50/60 dark:hover:bg-slate-800/80 transition-colors group"
                      >
                        <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/80 border border-amber-200/80 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          🚀
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug flex items-center gap-1.5">
                            <span>Saarthi Xpress</span>
                            <span className="text-[9.5px] px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-700">1-24h Fast Track</span>
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Rapid sprint delivery &amp; urgent technical execution
                          </span>
                        </div>
                      </Link>

                      {/* 3. Saarthi Craft */}
                      <Link
                        href="/services?tab=craft"
                        prefetch={false}
                        onClick={handleDirectNav('/services?tab=craft')}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-teal-50/60 dark:hover:bg-slate-800/80 transition-colors group"
                      >
                        <span className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/80 border border-teal-100/80 dark:border-teal-800 text-teal-600 dark:text-teal-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          🎨
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug flex items-center gap-1.5">
                            <span>Saarthi Craft (Models &amp; Files)</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 font-bold">500+</span>
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            B.Ed TLM aids, medical models &amp; robotics
                          </span>
                        </div>
                      </Link>

                      {/* 4. Saarthi 2.0 AI Assistant */}
                      <Link
                        href="/saarthi-2"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-teal-50/60 dark:hover:bg-slate-800/80 transition-colors group"
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-7 h-7 rounded-lg overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-teal-500/40 group-hover:scale-105 transition-transform bg-[#090D16]">
                          <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0 AI" className="w-full h-full object-cover" />
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug flex items-center gap-1.5">
                            <span>Saarthi 2.0 AI Assistant</span>
                            <span className="text-[9.5px] px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">AI Advisor</span>
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Interactive project scoping &amp; instant AI guidance
                          </span>
                        </div>
                      </Link>

                      {/* Subtle Divider between Core Platforms & Community */}
                      <div className="border-t border-slate-100 dark:border-slate-800 my-1.5" />

                      <Link
                        href="/blogs"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-7 h-7 rounded-lg bg-teal-50 dark:bg-teal-950/80 border border-teal-100/80 dark:border-teal-800 text-teal-600 dark:text-teal-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          📝
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug">
                            Engineering &amp; Research Blog
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Technical articles &amp; deep-dives
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/podcasts"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/80 border border-amber-100/80 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          🎙️
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug">
                            Tech &amp; Career Podcasts
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Audio discussions &amp; expert advice
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/referral"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-100/80 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          🎁
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug">
                            Refer &amp; Earn Rewards
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Cash bonuses &amp; project credits
                          </span>
                        </div>
                      </Link>

                      <Link
                        href="/influencer"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                        onClick={() => setResourcesOpen(false)}
                      >
                        <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100/80 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform">
                          🌟
                        </span>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 leading-snug">
                            Influencer Partner Program
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-normal">
                            Creator commissions &amp; perks
                          </span>
                        </div>
                      </Link>

                      <div className="pt-1.5 mt-1 border-t border-slate-100 dark:border-slate-800">
                        <Link
                          href="/#faqs"
                          className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#0E9E83] dark:hover:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                          onClick={() => setResourcesOpen(false)}
                        >
                          <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs shrink-0">
                            ❓
                          </span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#0E9E83] dark:group-hover:text-teal-300">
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
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 shrink-0 whitespace-nowrap ml-auto pl-3 xl:pl-6">
              {/* Saarthi Xpress High-Priority CTA Pill */}
              <Link
                href="/saarthi-xpress"
                prefetch={false}
                onClick={handleDirectNav('/saarthi-xpress')}
                className="h-8 xl:h-9 px-2.5 xl:px-3.5 rounded-full text-[11px] xl:text-[13px] font-extrabold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-slate-950 border border-amber-400/80 shadow-xs hover:shadow-lg hover:shadow-amber-500/35 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 transition-all duration-300 ease-out inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                title="Saarthi Xpress - 24h to 72h Fast-Track Specialist Delivery"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping shrink-0" />
                <span>Saarthi Xpress</span>
              </Link>

              {/* WhatsApp Shortcut Icon Button (Visible on xl+ screens so 1024-1279px screens have ample breathing room) */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white items-center justify-center shadow-xs hover:shadow-md hover:shadow-emerald-500/30 hover:-translate-y-0.5 hover:scale-110 active:scale-95 transition-all duration-300 ease-out shrink-0 cursor-pointer"
                title="Chat with specialist on WhatsApp (+91-8595025753)"
                aria-label="WhatsApp Support (+91-8595025753)"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#ffffff" className="shrink-0">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
              </a>

              {/* Email Shortcut Icon Button (Visible on 2xl+ screens) */}
              <a
                href="mailto:support@karyasaarthi.com"
                className="hidden 2xl:flex w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-[#0B2545] dark:bg-slate-800 dark:border dark:border-slate-700/80 hover:bg-gradient-to-r hover:from-teal-600 hover:to-emerald-500 text-white items-center justify-center shadow-xs hover:shadow-md hover:shadow-teal-500/30 hover:-translate-y-0.5 hover:scale-110 active:scale-95 transition-all duration-300 ease-out shrink-0 cursor-pointer"
                title="Send an email (support@karyasaarthi.com)"
                aria-label="Email Support (support@karyasaarthi.com)"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>

              {/* ── Conditional Authentication-Based Action Buttons ── */}
              <div className="flex items-center gap-2 shrink-0">
                {user && pathname !== '/login' && pathname !== '/signup' && pathname !== '/staff-login' ? (
                  /* ── When User IS LOGGED IN: Dashboard, Account/Profile Badge, Logout ── */
                  <>
                    {/* User Profile Pill Indicator */}
                    <Link
                      href={getDashboardLink()}
                      prefetch={false}
                      onClick={handleDirectNav(getDashboardLink())}
                      className="h-9 px-3 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out inline-flex items-center gap-2 cursor-pointer shrink-0"
                      title={`Logged in as ${user.fullname}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-[#0B2545] text-white text-[10.5px] font-bold flex items-center justify-center">
                        {user.fullname ? user.fullname.charAt(0).toUpperCase() : 'U'}
                      </span>
                      <span className="text-xs font-semibold max-w-[90px] xl:max-w-[120px] truncate">
                        {user.fullname ? user.fullname.split(' ')[0] : 'Account'}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    </Link>

                    {/* Prominent Dashboard Workspace CTA */}
                    <Link
                      href={getDashboardLink()}
                      prefetch={false}
                      onClick={handleDirectNav(getDashboardLink())}
                      className="h-9 px-3.5 xl:px-4 text-xs xl:text-[13px] font-bold rounded-xl bg-[#0B2545] text-white border border-[#0B2545] shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-teal-600 hover:to-emerald-500 hover:border-teal-400 hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      title="Open Workspace Dashboard"
                    >
                      <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M4 13h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm0 8h6c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1zm10 0h6c.55 0 1-.45 1-1v-8c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1v8c0 .55.45 1 1 1zm0-18v4c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1h-6c-.55 0-1 .45-1 1z" />
                      </svg>
                      <span>Dashboard</span>
                    </Link>

                    {/* Dedicated Logout Action (Only shown to authenticated users) */}
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="group/logout h-9 px-3.5 text-xs xl:text-[13px] font-semibold rounded-xl border border-rose-200 bg-rose-50/90 text-rose-700 hover:bg-gradient-to-r hover:from-rose-600 hover:to-red-600 hover:text-white hover:border-transparent shadow-2xs hover:shadow-lg hover:shadow-rose-500/30 transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 inline-flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-75 disabled:cursor-not-allowed"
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
                  </>
                ) : (
                  /* ── When User IS NOT LOGGED IN: Clean, Decluttered Login & Get Started ── */
                  <>
                    {/* Login Button */}
                    <Link
                      href="/login"
                      prefetch={false}
                      onClick={handleDirectNav('/login')}
                      className="h-8 xl:h-9 px-2.5 xl:px-3.5 text-[11px] xl:text-[13px] font-semibold rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald-50 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 shadow-2xs hover:shadow-md hover:shadow-emerald-500/20 active:scale-95 inline-flex items-center justify-center shrink-0 cursor-pointer"
                      title="Log In to your Account"
                    >
                      Login
                    </Link>

                    {/* Get Started (Sign Up) Button */}
                    <Link
                      href="/signup"
                      prefetch={false}
                      onClick={handleDirectNav('/signup')}
                      className="h-8 xl:h-9 px-3 xl:px-4 text-[11px] xl:text-[13px] font-bold rounded-xl bg-[#0E9E83] hover:bg-[#0b806a] text-white border border-transparent shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/30 active:scale-95 inline-flex items-center justify-center shrink-0 cursor-pointer"
                      title="Get Started - Create a Free Account"
                    >
                      Get Started
                    </Link>
                  </>
                )}

                {/* Sun/Moon Dark Mode Toggle Button */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-8 h-8 xl:w-9 xl:h-9 rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-amber-400 hover:text-[#0E9E83] dark:hover:text-amber-300 hover:border-teal-300 dark:hover:border-amber-500/50 transition-all duration-300 flex items-center justify-center shrink-0 cursor-pointer shadow-2xs hover:scale-105 active:scale-95 ml-1 xl:ml-1.5 group relative"
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300 fill-amber-400/20" />
                  ) : (
                    <Moon className="w-4 h-4 text-slate-700 group-hover:-rotate-12 transition-transform duration-300 fill-slate-700/10" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile & Tablet Quick Actions (< lg) */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Context-aware Quick Auth CTA on Mobile */}
              {user && pathname !== '/login' && pathname !== '/signup' && pathname !== '/staff-login' ? (
                <Link
                  href={getDashboardLink()}
                  prefetch={false}
                  onClick={handleDirectNav(getDashboardLink())}
                  className="inline-flex h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#0B2545] text-white text-[11px] sm:text-xs font-bold items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                  title="Dashboard Workspace"
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  prefetch={false}
                  onClick={handleDirectNav('/login')}
                  className="inline-flex h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-[#0E9E83] hover:bg-[#0b806a] text-white text-[11px] sm:text-xs font-bold items-center justify-center shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                  title="Log In to your Account"
                >
                  Login
                </Link>
              )}

              {/* Direct WhatsApp Mobile Shortcut */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xs hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
                title="Chat on WhatsApp (+91-8595025753)"
                aria-label="WhatsApp Support (+91-8595025753)"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#ffffff" className="w-4 h-4 shrink-0">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
              </a>

              {/* Direct Sun/Moon Toggle on Mobile (< lg) */}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-amber-400 hover:text-[#0E9E83] dark:hover:text-amber-300 transition-all flex items-center justify-center shrink-0 cursor-pointer shadow-2xs active:scale-95"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-amber-400/20" />
                ) : (
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 fill-slate-700/10" />
                )}
              </button>

              {/* Mobile Hamburger Toggle Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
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

      {/* ── Mobile & Tablet Slide-Over Navigation Drawer ─────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fixed top-0 right-0 bottom-0 w-80 sm:w-96 max-w-[88vw] bg-white dark:bg-[#0B2545] text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-slate-700/60 p-5 sm:p-6 shadow-2xl flex flex-col overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header with Logo and Close Button */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <FestiveLogo size={32} showBadge={true} />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Country, Currency & Language Block */}
            <div className="my-3 p-3 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-medium">Country &amp; Currency:</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setIsCountryModalOpen(true)
                  }}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold text-xs border border-slate-700 cursor-pointer"
                >
                  <span>{country.flag} {country.name}</span>
                  <span className="text-[10px] text-teal-400">({country.currency}) ▾</span>
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-800">
                <span className="text-slate-400 font-medium">Website Language:</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="bg-slate-800 border border-slate-700 text-white text-xs rounded px-2 py-0.5 focus:outline-none cursor-pointer"
                >
                  {availableLanguages.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.flag} {l.nativeLabel}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Contact & WhatsApp Card in Drawer */}
            <div className="my-2 p-3 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available 24/7 Support
                </span>
                <span>Mon – Sat</span>
              </div>

              <div className="grid grid-cols-1 gap-1.5 pt-1">
                <a
                  href="tel:+918595025753"
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-semibold"
                >
                  <span className="w-5 h-5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span>+91-8595025753</span>
                </a>

                <a
                  href="mailto:support@karyasaarthi.com"
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-medium"
                >
                  <span className="w-5 h-5 rounded-md bg-[#0B2545] dark:bg-teal-900/60 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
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
                className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-[#25D366] text-white font-semibold text-xs shadow-xs hover:opacity-95 transition-opacity cursor-pointer"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#ffffff" className="shrink-0">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
                </svg>
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>

            {/* Saarthi Xpress Mobile Card */}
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

            {/* Navigation Links (UX Ordered: Home, About Us, Services, How It Works, Portfolio, Enterprise, Resources) */}
            <div className="py-2 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === '/'
                    ? 'text-[#0E9E83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300'
                }`}
              >
                {t('nav.home', 'Home')}
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === '/about'
                    ? 'text-[#0E9E83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300'
                }`}
              >
                {t('nav.about', 'About Us')}
              </Link>

              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === '/services'
                    ? 'text-[#0E9E83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300'
                }`}
              >
                {t('nav.services', 'Services')}
              </Link>

              <Link
                href="/#workflow"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300 rounded-lg transition-colors"
              >
                {t('nav.howItWorks', 'How It Works')}
              </Link>

              <Link
                href="/portfolio"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  pathname === '/portfolio'
                    ? 'text-[#0E9E83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300'
                }`}
              >
                {t('nav.portfolio', 'Portfolio')}
              </Link>

              <Link
                href="/enterprise"
                onClick={() => setMobileOpen(false)}
                className={`min-h-[44px] flex items-center px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  isActive('/enterprise')
                    ? 'text-[#0E9E83] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-[#0E9E83] dark:hover:text-teal-300'
                }`}
              >
                {t('nav.enterprise', 'Enterprise')}
              </Link>

              {/* Resources Accordion Group */}
              <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                  className="w-full min-h-[40px] flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer group"
                  aria-expanded={mobileResourcesOpen}
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 group-hover:text-[#0E9E83] dark:group-hover:text-teal-300">
                    <span>{t('nav.resources', 'Resources')}</span>
                    <span className="text-[10px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800/80 px-1.5 py-0.2 rounded-full lowercase">
                      9 items
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 group-hover:text-[#0E9E83] dark:group-hover:text-teal-300 transition-transform duration-200 ${
                      mobileResourcesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileResourcesOpen && (
                  <div className="space-y-1 mt-1 pl-1">
                    <Link
                      href="/services?tab=solution"
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = '/services?tab=solution'
                      }}
                      className="min-h-[40px] flex items-center justify-between px-3 py-1.5 text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/60 hover:bg-teal-100/70 dark:hover:bg-teal-900/60 rounded-lg transition-colors mb-1"
                    >
                      <span className="flex items-center gap-2">
                        <span>⚡</span>
                        <span>Saarthi Solution Services</span>
                      </span>
                    </Link>

                    <Link
                      href="/saarthi-xpress"
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = '/saarthi-xpress'
                      }}
                      className="min-h-[40px] flex items-center justify-between px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/60 hover:bg-amber-100/70 dark:hover:bg-amber-900/60 rounded-lg transition-colors mb-1"
                    >
                      <span className="flex items-center gap-2">
                        <span>🚀</span>
                        <span>Saarthi Xpress (Fast Track)</span>
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-200 dark:bg-amber-900 text-amber-950 dark:text-amber-200 font-bold">1-24h</span>
                    </Link>

                    <Link
                      href="/services?tab=craft"
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = '/services?tab=craft'
                      }}
                      className="min-h-[40px] flex items-center justify-between px-3 py-1.5 text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/60 hover:bg-teal-100/70 dark:hover:bg-teal-900/60 rounded-lg transition-colors mb-1"
                    >
                      <span className="flex items-center gap-2">
                        <span>🎨</span>
                        <span>Saarthi Craft (Models &amp; Files)</span>
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-200 dark:bg-teal-800 text-teal-900 dark:text-teal-100 font-bold">500+ Items</span>
                    </Link>

                    <Link
                      href="/saarthi-2"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center justify-between px-3 py-1.5 text-xs font-bold text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/60 hover:bg-teal-100/70 dark:hover:bg-teal-900/60 rounded-lg transition-colors mb-1"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full overflow-hidden shrink-0 inline-flex items-center justify-center bg-[#090D16]">
                          <img src="/images/saarthi-2-logo.jpg" alt="Saarthi 2.0" className="w-full h-full object-cover" />
                        </span>
                        <span>Saarthi 2.0 AI Assistant</span>
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-700">AI Advisor</span>
                    </Link>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-1.5" />

                    <Link
                      href="/blogs"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      📝 Engineering &amp; Research Blog
                    </Link>
                    <Link
                      href="/podcasts"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      🎙️ Tech &amp; Career Podcasts
                    </Link>
                    <Link
                      href="/referral"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      🎁 Refer &amp; Earn Rewards
                    </Link>
                    <Link
                      href="/influencer"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      🌟 Influencer Partner Program
                    </Link>
                    <Link
                      href="/#faqs"
                      onClick={() => setMobileOpen(false)}
                      className="min-h-[40px] flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      ❓ Frequently Asked Questions
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions: Conditional Authentication Rendering */}
            <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              {user && pathname !== '/login' && pathname !== '/signup' && pathname !== '/staff-login' ? (
                /* Authenticated User in Mobile Drawer: Dashboard + Logout */
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                    <span className="w-8 h-8 rounded-full bg-[#0B2545] text-white text-xs font-bold flex items-center justify-center">
                      {user.fullname ? user.fullname.charAt(0).toUpperCase() : 'U'}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {user.fullname || 'Signed in'}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 capitalize">
                        {user.role || 'Member'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={getDashboardLink()}
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = getDashboardLink()
                      }}
                      className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl bg-[#0B2545] hover:bg-gradient-to-r hover:from-teal-600 hover:to-emerald-500 hover:text-white text-white text-xs font-bold text-center transition-all duration-300 ease-out shadow-xs active:scale-95 cursor-pointer"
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
                      className="group/moblogout min-h-[42px] px-3 py-2 rounded-xl border border-rose-200 bg-rose-50/90 text-rose-700 hover:bg-gradient-to-r hover:from-rose-600 hover:to-red-600 hover:text-white hover:border-transparent text-xs font-bold transition-all duration-300 ease-out flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-95 disabled:opacity-75"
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
                </div>
              ) : (
                /* Unauthenticated Guest in Mobile Drawer: Decluttered Login & Get Started */
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = '/login'
                      }}
                      className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 text-slate-800 dark:text-slate-200 text-xs font-bold text-center transition-all duration-300 ease-out shadow-xs active:scale-95 cursor-pointer"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      prefetch={false}
                      onClick={() => {
                        setMobileOpen(false)
                        window.location.href = '/signup'
                      }}
                      className="min-h-[42px] flex items-center justify-center py-2 px-3 rounded-xl bg-[#0E9E83] hover:bg-[#0b806a] text-white text-xs font-bold text-center transition-all duration-300 ease-out shadow-xs active:scale-95 cursor-pointer"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              )}

              {/* Mobile Drawer Theme Switcher Row */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="font-medium">Theme Mode</span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-amber-400 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                      <span>Dark</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-700 fill-slate-700/10" />
                      <span>Light</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Global 195-Country Modal & Estimate Modal ─────────── */}
      <CountrySelectorModal
        isOpen={isCountryModalOpen}
        onClose={() => setIsCountryModalOpen(false)}
      />

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />

      {/* ── Prominent Logout Toast Notification (100% English) ── */}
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
    </>
  )
}

