'use client'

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
  const [servicesOpen, setServicesOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [estimateOpen, setEstimateOpen] = useState(false)
  const { country, language, setLanguage, t, availableLanguages, isCountryModalOpen, setIsCountryModalOpen } = useLanguage()

  const [user, setUser] = useState<AuthUser | null>(null)
  const [authChecked, setAuthChecked] = useState(false)

  const pathname = usePathname()
  const router = useRouter()
  const headerRef = useRef<HTMLElement>(null)
  const servicesMenuRef = useRef<HTMLDivElement>(null)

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
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
        {/* ── Top Scrolling Marquee Announcement Bar ─────────── */}
        <ScrollingAnnouncementBar onOfferClick={() => setEstimateOpen(true)} />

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
              ? 'bg-white/95 backdrop-blur-md border-slate-200/90 shadow-xs'
              : 'bg-white/90 backdrop-blur-md border-slate-200/70'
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
                className="desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              >
                {t('nav.home', 'Home')}
              </Link>

              {/* 2. About Us */}
              <Link
                href="/about"
                className="desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors inline-flex items-center bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none"
              >
                {t('nav.about', 'About Us')}
              </Link>

              {/* 3. Services Mega-Menu Dropdown */}
              <div
                className="relative inline-flex items-center"
                ref={servicesMenuRef}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setServicesOpen(!servicesOpen)
                    setResourcesOpen(false)
                  }}
                  className={`desktop-nav-link px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl text-xs xl:text-[13px] 2xl:text-sm font-bold text-slate-800 hover:text-[#0E9E83] hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-0 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none ${
                    servicesOpen ? 'text-[#0E9E83] bg-slate-50' : ''
                  }`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                >
                  <span>{t('nav.services', 'Services')}</span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#0E9E83]' : 'text-slate-400'}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {servicesOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-[30%] xl:-translate-x-[35%] mt-2 w-[820px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    style={{
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
                    }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Column 1: Solutions & Services */}
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100">
                          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                            Solutions &amp; Services
                          </span>
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="text-[11px] font-semibold text-teal-700 hover:underline"
                          >
                            All Services →
                          </Link>
                        </div>
                        <div className="space-y-1">
                          <Link
                            href="/services#academic"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              🎓
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-teal-700 leading-snug">
                                Academic &amp; Research Support
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Formatting, review &amp; research guidance
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/services#technical"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              💻
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 leading-snug">
                                Web &amp; Software Development
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Full-stack apps, APIs &amp; cloud systems
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/services#marketing"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              📈
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 leading-snug">
                                Digital Growth &amp; Technical SEO
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Organic reach, conversion &amp; analytics
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/saarthi-xpress"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl bg-amber-50/70 hover:bg-amber-100/70 transition-colors group border border-amber-200/50"
                          >
                            <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              ⚡
                            </span>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-amber-900 leading-snug">
                                  Saarthi Xpress
                                </span>
                                <span className="text-[9px] bg-amber-200/90 text-amber-900 font-bold px-1.5 py-0.2 rounded-full uppercase tracking-tight">
                                  Fast Track
                                </span>
                              </div>
                              <span className="text-[10px] text-amber-800/80 font-normal">
                                4-Hour to 24-Hour express turnarounds
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 2: Learning & Resources */}
                      <div>
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100">
                          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                            Learning &amp; Resources
                          </span>
                          <Link
                            href="/blogs"
                            onClick={() => setServicesOpen(false)}
                            className="text-[11px] font-semibold text-teal-700 hover:underline"
                          >
                            View All →
                          </Link>
                        </div>
                        <div className="space-y-1">
                          <Link
                            href="/blogs"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              📝
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 leading-snug">
                                Engineering &amp; Research Blog
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Technical articles, tutorials &amp; deep-dives
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/portfolio"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              💼
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-sky-700 leading-snug">
                                Verified Case Studies
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Architecture patterns &amp; production results
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/podcasts"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              🎙️
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-purple-700 leading-snug">
                                Karya Saarthi Podcasts
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Audio episodes on tech, career &amp; research
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/events"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-sm shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                              📅
                            </span>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-900 group-hover:text-rose-700 leading-snug">
                                Workshops &amp; Events
                              </span>
                              <span className="text-[10px] text-slate-500 font-normal">
                                Live bootcamps &amp; expert sessions
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Delivery Standards (Structured Info Card) */}
                      <div className="rounded-xl bg-gradient-to-br from-slate-50 via-teal-50/20 to-slate-100/70 border border-slate-200/90 p-4 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200/70">
                            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                              <span>🛡️</span>
                              <span>Delivery Standards</span>
                            </span>
                            <span className="text-[9px] bg-teal-100 text-teal-800 font-bold px-1.5 py-0.5 rounded-full uppercase tracking-tight">
                              Global SLA
                            </span>
                          </div>

                          <div className="space-y-3 text-[11px] text-slate-600 leading-snug">
                            <div className="flex items-start gap-2">
                              <span className="text-sm shrink-0">🌐</span>
                              <div>
                                <strong className="text-slate-900 block font-semibold">195 Countries Supported</strong>
                                <span className="text-slate-500 font-normal">Worldwide remote execution with multi-region support</span>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-sm shrink-0">⏱️</span>
                              <div>
                                <strong className="text-slate-900 block font-semibold">24/7 Multi-Timezone Support</strong>
                                <span className="text-slate-500 font-normal">Continuous sprint assistance &amp; check-ins</span>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-sm shrink-0">🚀</span>
                              <div>
                                <strong className="text-slate-900 block font-semibold">Structured Sprint Roadmaps</strong>
                                <span className="text-slate-500 font-normal">Transparent milestones &amp; zero hidden charges</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 mt-3 border-t border-slate-200/70">
                          <button
                            type="button"
                            onClick={() => {
                              setServicesOpen(false)
                              setEstimateOpen(true)
                            }}
                            className="w-full py-2 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs text-center shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <span>⚡ Get Quick Estimate</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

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
                    setServicesOpen(false)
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
                className="px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-full text-xs xl:text-xs 2xl:text-sm font-black bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 hover:from-amber-300 hover:to-yellow-300 border border-amber-500/60 shadow-2xs hover:shadow-sm transition-all inline-flex items-center gap-1.5 hover:scale-105 shrink-0"
                style={{ color: '#00163d' }}
                title="Saarthi Xpress - 24h to 72h Fast-Track Specialist Delivery"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-ping shrink-0" />
                <span className="font-extrabold" style={{ color: '#00163d' }}>Saarthi Xpress</span>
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
                className="hidden xl:flex w-8 h-8 2xl:w-9 2xl:h-9 rounded-full items-center justify-center text-white shadow-xs hover:opacity-95 hover:scale-105 transition-all shrink-0 cursor-pointer"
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
                className="hidden xl:flex w-8 h-8 2xl:w-9 2xl:h-9 rounded-full items-center justify-center bg-[#0B2545] hover:bg-[#0E9E83] text-white shadow-xs hover:scale-105 transition-all shrink-0 cursor-pointer"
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

              {authChecked && user ? (
                <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
                  <Link
                    href={getDashboardLink()}
                    className="px-3 xl:px-3.5 py-1.5 xl:py-2 text-xs xl:text-sm font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-2.5 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-sm font-medium text-slate-600 hover:text-slate-900 rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    Logout
                  </button>
                </div>
              ) : authChecked ? (
                <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
                  <Link
                    href="/login"
                    className="px-2.5 xl:px-3 py-1.5 xl:py-2 text-xs xl:text-xs 2xl:text-sm font-bold rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white border border-[#0B2545] shadow-xs hover:shadow transition-all cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {t('nav.signin', 'Sign In')}
                  </Link>
                  <button
                    onClick={() => setEstimateOpen(true)}
                    className="px-2.5 xl:px-3.5 2xl:px-4 py-1.5 xl:py-2 text-xs xl:text-xs 2xl:text-sm font-bold rounded-xl bg-[#0E9E83] hover:bg-[#0B856E] text-white shadow-xs hover:shadow transition-all hover:scale-[1.02] cursor-pointer shrink-0 whitespace-nowrap flex items-center gap-1"
                  >

                    {/* Adaptive label: concise on screens < 1800px to guarantee zero cutoff across all 195 countries */}
                    <span className="min-[1800px]:hidden">
                      {language === 'en' ? 'Get Estimate' : t('topbar.estimate', 'Estimate')}
                    </span>
                    {/* Full label on ultra-wide monitors (>= 1800px) */}
                    <span className="hidden min-[1800px]:inline">
                      {language === 'en' ? 'Get Project Estimate' : t('nav.getEstimate', 'Get Project Estimate').replace('⚡ ', '')}
                    </span>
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

            {/* Bottom Actions */}
            <div className="mt-auto pt-4 border-t border-slate-200 space-y-2.5">
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setEstimateOpen(true)
                }}
                className="w-full min-h-[44px] flex items-center justify-center py-2.5 px-4 rounded-xl bg-[#0E9E83] hover:bg-[#0B856E] text-white font-bold text-xs text-center shadow-xs transition-colors cursor-pointer"
              >
                {t('nav.getEstimate', 'Get Project Estimate')}
              </button>

              {user ? (
                <div className="flex gap-2">
                  <Link
                    href={getDashboardLink()}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 min-h-[44px] flex items-center justify-center py-2 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white text-xs font-bold text-center"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileOpen(false)
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center text-center rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white text-xs font-bold shadow-xs transition-colors"
                >
                  Sign In
                </Link>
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
    </>
  )
}
