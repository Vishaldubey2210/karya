'use client'

import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import KaryaSaarthiGuidelinesPanel from '@/components/KaryaSaarthiGuidelinesPanel'
import {
  ShieldCheck,
  Lock,
  FileText,
  RotateCcw,
  GraduationCap,
  Cookie,
  AlertCircle,
  ArrowLeft,
  Printer,
  Copy,
  Check,
  Search,
  ExternalLink,
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Scale,
  Sparkles,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react'
import { UiIcon } from '@/components/UiIcon'

export type PolicyTabId =
  | 'overview'
  | 'guidelines'
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'academic'
  | 'cookies'
  | 'grievance'

interface ApplePolicyPortalProps {
  defaultTab?: PolicyTabId
}

// Clean tab definitions without stray symbols or section numbers
const TABS: { id: PolicyTabId; label: string; icon: LucideIcon }[] = [
  { id: 'overview', label: 'Overview', icon: Building2 },
  { id: 'guidelines', label: 'Official Guidelines', icon: ShieldCheck },
  { id: 'privacy', label: 'Privacy Policy', icon: Lock },
  { id: 'terms', label: 'Terms of Service', icon: FileText },
  { id: 'refund', label: 'Refund & Scope', icon: RotateCcw },
  { id: 'academic', label: 'Academic Integrity', icon: GraduationCap },
  { id: 'cookies', label: 'Cookie Policy', icon: Cookie },
  { id: 'grievance', label: 'Grievance Redressal', icon: Scale },
]

export default function ApplePolicyPortal({ defaultTab = 'overview' }: ApplePolicyPortalProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tabParam = searchParams?.get('tab') as PolicyTabId | null
  const fromParam = searchParams?.get('from')
  const [activeTab, setActiveTab] = useState<PolicyTabId>(tabParam || defaultTab)
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedLink, setCopiedLink] = useState(false)
  const contentTopRef = useRef<HTMLDivElement>(null)

  // Tab scrolling ref & scroll state
  const tabsContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkTabScroll = () => {
    if (tabsContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsContainerRef.current
      setCanScrollLeft(scrollLeft > 6)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6)
    }
  }

  useEffect(() => {
    checkTabScroll()
    const el = tabsContainerRef.current
    if (el) {
      el.addEventListener('scroll', checkTabScroll, { passive: true })
      window.addEventListener('resize', checkTabScroll)
      return () => {
        el.removeEventListener('scroll', checkTabScroll)
        window.removeEventListener('resize', checkTabScroll)
      }
    }
  }, [])

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220
      tabsContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      setTimeout(checkTabScroll, 320)
    }
  }

  useEffect(() => {
    if (tabParam && TABS.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam)
    }
  }, [tabParam])

  const handleTabChange = (tabId: PolicyTabId) => {
    setActiveTab(tabId)
    if (contentTopRef.current) {
      contentTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    }
  }

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  const handleGoBack = () => {
    if (typeof window !== 'undefined') {
      if (window.history.length > 1) {
        router.back()
      } else {
        router.push('/')
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] selection:bg-[#0071E3] selection:text-white">
      {/* ── 100% LIGHT THEME HERO: Apple Clean White + Animated Accents ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] pt-8 sm:pt-12 pb-14 sm:pb-16 border-b border-slate-200/80">
        {/* Soft Animated Pastel Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-gradient-to-tr from-teal-200/40 via-sky-200/35 to-amber-200/30 blur-[110px] pointer-events-none rounded-full" />
        <div className="absolute top-24 right-10 w-[380px] h-[280px] bg-gradient-to-bl from-teal-100/50 via-emerald-100/40 to-sky-100/30 blur-[90px] pointer-events-none rounded-full" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Top-Left Back Navigation Button (Returns directly to Admin/User Sign In when navigated from login) */}
          <div className="flex items-center justify-start mb-5">
            {fromParam === 'staff-login' ? (
              <Link
                href="/staff-login"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#159B83] text-[#172B45] hover:text-white border border-[#159B83]/40 hover:border-[#159B83] text-xs sm:text-[13px] font-bold shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:shadow-[0_6px_18px_rgba(21,155,131,0.25)] transition-all duration-200 hover:-translate-x-0.5"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back to Admin Sign In</span>
              </Link>
            ) : fromParam === 'login' ? (
              <Link
                href="/login"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#159B83] text-[#172B45] hover:text-white border border-[#159B83]/40 hover:border-[#159B83] text-xs sm:text-[13px] font-bold shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:shadow-[0_6px_18px_rgba(21,155,131,0.25)] transition-all duration-200 hover:-translate-x-0.5"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back to Sign In</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleGoBack}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#172B45] text-[#172B45] hover:text-white border border-slate-200/90 hover:border-[#172B45] text-xs font-bold shadow-2xs transition-all duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back</span>
              </button>
            )}
          </div>

          {/* Corporate Header Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white border border-teal-200/90 text-teal-900 shadow-xs mb-6 transition-all hover:border-teal-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="tracking-wide">KARYANEX PRIVATE LIMITED • OFFICIAL GOVERNANCE &amp; COMPLIANCE</span>
          </div>

          {/* Official Emblem Logo with Clean Ring & Verified Tag */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-6 p-1 rounded-3xl bg-white border border-slate-200/90 shadow-xl group transition-all duration-300 hover:shadow-2xl hover:scale-105">
            <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center p-2 overflow-hidden shadow-inner border border-slate-100">
              <Image
                src="/images/karya-saarthi-official-logo.png"
                alt="Karya Saarthi Official Logo"
                width={100}
                height={100}
                className="object-contain"
                priority
              />
            </div>
            <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md border-2 border-white">
              Official
            </div>
          </div>

          {/* Animated Gradient Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.08]">
            Privacy &amp; Trust. <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-teal-600 via-sky-600 to-amber-500 bg-clip-text text-transparent">
              That’s Karya Saarthi.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal mb-8">
            Karya Saarthi (operated by Karyanex Private Limited) is dedicated to safeguarding user privacy, intellectual property, and academic integrity. This unified governance policy outlines our commitments across <strong className="text-slate-900 font-semibold">www.karyasaarthi.com</strong> and our official Google Chrome extensions.
          </p>

          {/* 4 Clean Light-Theme Credential Ribbon Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left mb-2">
            {/* Card 1: Legal Entity */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Building2 className="w-3.5 h-3.5 text-teal-600" />
                <p className="text-[11px] uppercase font-bold tracking-wider text-slate-500">Legal Entity</p>
              </div>
              <p className="text-sm font-bold text-slate-900 leading-snug">Karyanex Private Limited</p>
              <p className="text-[11px] text-slate-500 mt-0.5">CIN: U85500BR2026PTC085054</p>
            </div>

            {/* Card 2: Effective Date */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <p className="text-[11px] uppercase font-bold tracking-wider text-slate-500">Effective Date</p>
              </div>
              <p className="text-sm font-bold text-emerald-700 leading-snug">18 May 2026</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Verified Governance Document</p>
            </div>

            {/* Card 3: Grievance Officer - Chiranjeevi, Management Head */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Scale className="w-3.5 h-3.5 text-amber-600" />
                <p className="text-[11px] uppercase font-bold tracking-wider text-slate-500">Grievance Officer</p>
              </div>
              <p className="text-sm font-bold text-slate-900 leading-snug">Chiranjeevi</p>
              <p className="text-[11px] font-semibold text-amber-700 mt-0.5">Management Head</p>
            </div>

            {/* Card 4: Official Contact (Email & Phone) */}
            <div className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <p className="text-[11px] uppercase font-bold tracking-wider text-slate-500">Official Contact</p>
              </div>
              <p className="text-xs font-bold text-[#0071E3] hover:underline truncate">
                <a href="mailto:info@karyasaarthi.com">info@karyasaarthi.com</a>
              </p>
              <p className="text-[11px] font-semibold text-slate-800 mt-0.5">
                <a href="tel:+918595025753" className="hover:text-teal-700">+91 85950 25753</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor Ref for Smooth Scroll */}
      <div ref={contentTopRef} className="-mt-16 pt-16" />

      {/* ── Apple-Style Single Unified Sticky Policy Navigation Bar ── */}
      <nav
        aria-label="Policy Navigation Tabs"
        className="sticky z-40 bg-white/95 backdrop-blur-xl border-y border-slate-200/90 shadow-2xs py-2.5 transition-all"
        style={{ top: 'var(--navbar-height, 140px)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Left Quick Back Button */}
            <button
              onClick={handleGoBack}
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300/80 shadow-2xs transition-all active:scale-95 cursor-pointer shrink-0"
              title="Go back to previous page"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1 text-teal-600" />
              <span className="hidden xs:inline">Back</span>
            </button>

            {/* Left Scroll Arrow Button */}
            <button
              onClick={() => scrollTabs('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll tabs left"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 shadow-2xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700" />
            </button>

            {/* Scrollable Tabs Wrapper (Visible Scrollbar Completely Hidden) */}
            <div
              ref={tabsContainerRef}
              className="flex-1 flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-1 px-1 scroll-smooth"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm ring-1 ring-slate-900 scale-[1.02]'
                        : 'bg-slate-100 hover:bg-slate-200/90 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-teal-400' : 'text-slate-500'}`} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Right Scroll Arrow Button */}
            <button
              onClick={() => scrollTabs('right')}
              disabled={!canScrollRight}
              aria-label="Scroll tabs right"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 shadow-2xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-700" />
            </button>

            {/* Right Quick Share & Print Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs transition-all active:scale-95 cursor-pointer"
                title="Copy link to this policy"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                <span className="hidden md:inline">{copiedLink ? 'Copied' : 'Share'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#0071E3] hover:bg-[#0077ED] text-white shadow-2xs transition-all active:scale-95 cursor-pointer"
                title="Print or Save official policy PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Main Policy Content Container ─────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search policy parameters, clauses, refunds, or guidelines..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-slate-300/80 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#0071E3] focus:border-transparent shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-center text-xs text-slate-500 mt-2">
              Showing highlighted matching sections for &ldquo;<span className="font-semibold text-slate-800">{searchQuery}</span>&rdquo;
            </p>
          )}
        </div>

        {/* ── Animated Content Sections Switcher with Framer Motion ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={searchQuery ? 'search' : activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {/* ── 0. OVERVIEW & OFFICIAL RECORD PARAMETERS ─────────────── */}
            {(activeTab === 'overview' || searchQuery) && (
              <div className="space-y-10 mb-16">
                {/* Header Compliance Card */}
                <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 text-[#0E9E83] flex items-center justify-center text-lg font-bold">
                      <UiIcon name="scale" className="w-4 h-4 inline-block shrink-0" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        Official Record &amp; Governance Details
                      </h2>
                      <p className="text-xs text-slate-500">
                        Master corporate profile &amp; compliance parameters registered with the Registrar of Companies (ROC).
                      </p>
                    </div>
                  </div>

                  {/* PDF Official Parameters Table */}
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50/50">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-100/80 text-slate-700 font-bold">
                          <th className="p-3.5 sm:p-4 w-1/3">Policy Parameter</th>
                          <th className="p-3.5 sm:p-4">Official Record Details</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70 text-slate-700 font-normal">
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Company Name</td>
                          <td className="p-3.5 sm:p-4 font-bold text-slate-900">Karyanex Private Limited</td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Registered Address</td>
                          <td className="p-3.5 sm:p-4">Gali No. 1, Uttarakhand Enclave, Burari, Delhi 110084, India</td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Official Website</td>
                          <td className="p-3.5 sm:p-4">
                            <a href="https://www.karyasaarthi.com" target="_blank" rel="noopener noreferrer" className="text-[#0071E3] hover:underline font-medium inline-flex items-center gap-1">
                              www.karyasaarthi.com
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Contact for Policy Matters</td>
                          <td className="p-3.5 sm:p-4">
                            <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] hover:underline font-medium">
                              info@karyasaarthi.com
                            </a>
                          </td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Grievance Officer</td>
                          <td className="p-3.5 sm:p-4">
                            <span className="font-semibold text-slate-900">Chiranjeevi, Management Head</span> •{' '}
                            <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] hover:underline font-medium">
                              info@karyasaarthi.com
                            </a>{' '}
                            •{' '}
                            <a href="tel:+918595025753" className="text-slate-800 font-medium hover:underline">
                              +91 85950 25753
                            </a>
                          </td>
                        </tr>
                        <tr className="hover:bg-white transition-colors">
                          <td className="p-3.5 sm:p-4 font-semibold text-slate-900">Effective Date</td>
                          <td className="p-3.5 sm:p-4 font-semibold text-emerald-700">18 May 2026</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Callout Notice from PDF */}
                  <div className="mt-6 rounded-2xl bg-amber-50/90 border border-amber-200/90 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed flex items-start gap-3">
                    <span className="text-lg"><UiIcon name="thumbtack" className="w-4 h-4 inline-block shrink-0" /></span>
                    <div>
                      <strong className="font-bold">Footer Navigation Mapping:</strong> This unified policy document governs all services offered on <strong className="font-bold">www.karyasaarthi.com</strong> and its official browser extensions, covering <span className="font-semibold underline">Privacy Policy (Section 1 &amp; 7)</span>, <span className="font-semibold underline">Terms of Service (Section 2, 4, 6 &amp; 8)</span>, <span className="font-semibold underline">Refund &amp; Scope Policy (Section 3)</span>, <span className="font-semibold underline">Academics and Fair Use Disclaimer (Section 5)</span>, and <span className="font-semibold underline">Grievance Redressal (Section 9)</span>.
                    </div>
                  </div>
                </div>

                {/* Quick Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <button
                    onClick={() => handleTabChange('guidelines')}
                    className="text-left rounded-3xl bg-white border border-teal-200 p-6 shadow-2xs hover:shadow-lg hover:border-[#159B83] transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      Official Guidelines →
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      All 7 operational policies: Privacy, Saarthi Solutions, Express, Craft, Wallet &amp; Referrals, Prohibited Activities &amp; Liability.
                    </p>
                  </button>

                  <button
                    onClick={() => handleTabChange('privacy')}
                    className="text-left rounded-3xl bg-white border border-slate-200 p-6 shadow-2xs hover:shadow-lg hover:border-teal-500 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Lock className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                      Privacy Policy →
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      How we protect your project files, account credentials, Chrome extension data, and zero third-party sale.
                    </p>
                  </button>

                  <button
                    onClick={() => handleTabChange('refund')}
                    className="text-left rounded-3xl bg-white border border-slate-200 p-6 shadow-2xs hover:shadow-lg hover:border-amber-500 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <RotateCcw className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                      Refund &amp; Scope Policy →
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      24-hour full refund before work starts, milestone allocations, Saarthi Express rules, and dispute resolution.
                    </p>
                  </button>

                  <button
                    onClick={() => handleTabChange('academic')}
                    className="text-left rounded-3xl bg-white border border-slate-200 p-6 shadow-2xs hover:shadow-lg hover:border-sky-500 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                      Academic Integrity →
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Turnitin similarity report guarantee (&lt;5%), legitimate research guidance, and strict anti-ghostwriting policies.
                    </p>
                  </button>
                </div>
              </div>
            )}

            {/* ── 0.5 OFFICIAL POLICIES & GUIDELINES (ALL 7 SECTIONS) ──── */}
            {(activeTab === 'guidelines' || searchQuery) && (
              <div className="mb-12">
                <KaryaSaarthiGuidelinesPanel compactHeader showPoliciesLink={false} />
              </div>
            )}

            {/* ── 1. PRIVACY POLICY (Section 1) ────────────────────────── */}
            {(activeTab === 'privacy' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-200/60">
                      Section 1
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      1. Privacy Policy
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  <p className="text-base sm:text-lg text-slate-800 font-medium">
                    Karya Saarthi (operated by Karyanex Private Limited) respects your privacy and is fully committed to protecting the personal information collected through our official website (<strong className="text-slate-900">www.karyasaarthi.com</strong>) and our official Google Chrome extensions.
                  </p>

                  {/* What we collect */}
                  <div className="rounded-2xl bg-slate-50/70 border border-slate-200/70 p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      What we collect
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      <li>
                        <strong className="text-slate-800">Contact and account details:</strong> Name, email address, and phone number when you register, contact us, or place an order.
                      </li>
                      <li>
                        <strong className="text-slate-800">Project files:</strong> Documents, code, datasets, or designs that you voluntarily upload for service delivery.
                      </li>
                      <li>
                        <strong className="text-slate-800">Payment details:</strong> Processed securely through our authorised payment partners. We do not store full credit/debit card numbers or CVV details on our servers.
                      </li>
                      <li>
                        <strong className="text-slate-800">Partner verification data (freelance partners, interns, and influencers only):</strong> PAN and bank account details strictly required for payouts and statutory tax deduction (TDS). We do not collect Aadhaar numbers on this website.
                      </li>
                      <li>
                        <strong className="text-slate-800">Technical data:</strong> IP address, browser type, device information, and pages visited to maintain security and site functionality.
                      </li>
                    </ul>
                  </div>

                  {/* How we use it */}
                  <div className="rounded-2xl bg-slate-50/70 border border-slate-200/70 p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      How we use it
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      <li>To deliver your requested project, communicate updates, and process payments.</li>
                      <li>To assign suitable domain experts and comply with applicable Indian tax, accounting, and legal obligations.</li>
                      <li>To improve website performance, security, and user experience using aggregated, non-identifiable analytics where possible.</li>
                    </ul>
                  </div>

                  {/* Chrome Extension & Browser Data Practices */}
                  <div className="rounded-2xl bg-blue-50/60 border border-blue-200/70 p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-bold text-blue-950 flex items-center gap-2">
                      <span><UiIcon name="blocks" className="w-4 h-4 inline-block shrink-0" /></span>
                      Google Chrome Extension &amp; Browser Data Practices
                    </h3>
                    <ul className="space-y-2.5 text-sm text-blue-900 list-disc pl-5">
                      <li>
                        <strong className="text-blue-950">Minimal permissions &amp; purpose limitation:</strong> Our official Chrome extensions request only the minimum browser permissions strictly necessary to provide their stated user-facing features.
                      </li>
                      <li>
                        <strong className="text-blue-950">No browsing history tracking:</strong> We do not collect, monitor, or transmit your unrelated web browsing history, keystrokes, or personal communications.
                      </li>
                      <li>
                        <strong className="text-blue-950">No sale or advertising use:</strong> Any data accessed or processed by our Chrome extension is handled strictly in accordance with the Chrome Web Store User Data Policy, including Limited Use requirements. We never sell extension user data or use it for third-party advertising or creditworthiness profiling.
                      </li>
                    </ul>
                  </div>

                  {/* What we do not do */}
                  <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/70 p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      What we do not do
                    </h3>
                    <ul className="space-y-2 text-sm text-emerald-900 list-disc pl-5">
                      <li>We do not sell, rent, or trade your personal data to third parties.</li>
                      <li>We share data only with vetted service providers who need it to operate our services (such as cloud hosting, payment gateways, and email delivery) under strict confidentiality and data protection agreements.</li>
                      <li>We disclose information to government or law enforcement authorities only when required by applicable law or valid legal process.</li>
                    </ul>
                  </div>

                  {/* Security */}
                  <div className="space-y-2 pt-2">
                    <h3 className="text-base font-bold text-slate-900">Security</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>Files and personal data are stored on secure cloud infrastructure with encryption in transit (TLS/HTTPS) and at rest.</li>
                      <li>Internal access is restricted on a need-to-know basis to authorised team members bound by written confidentiality obligations.</li>
                      <li>While we follow industry-standard safeguards, no digital system is completely immune from risk. In the event of a data breach affecting your personal information, we will notify you and relevant authorities as required by law.</li>
                    </ul>
                  </div>

                  {/* Your rights */}
                  <div className="space-y-2 pt-2">
                    <h3 className="text-base font-bold text-slate-900">Your rights</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>You may request access to, correction of, or deletion of your personal data, subject to statutory retention requirements.</li>
                      <li>You may withdraw consent for promotional communications at any time by following the unsubscribe instructions or contacting us.</li>
                      <li>To exercise your privacy rights, write to <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] font-semibold hover:underline">info@karyasaarthi.com</a>. We will respond within 30 days.</li>
                    </ul>
                  </div>

                  {/* Retention */}
                  <div className="rounded-xl bg-slate-100 p-4 border border-slate-200 text-xs sm:text-sm text-slate-700">
                    <strong className="text-slate-900 font-semibold">Retention:</strong> We retain project files for <strong className="text-slate-900 font-bold">6 months</strong> after final delivery and then permanently delete them, unless you request earlier deletion, ask us to retain them longer, or applicable law (such as tax and accounting statutes) mandates a longer retention period.
                  </div>
                </div>
              </article>
            )}

            {/* ── 2. TERMS OF SERVICE (Section 2, 4, 6 & 8) ────────────── */}
            {(activeTab === 'terms' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/60">
                      Section 2, 4, 6 &amp; 8
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      2. Terms of Service
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="file" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  <p className="text-base text-slate-800 font-medium">
                    By accessing <strong className="text-slate-900">www.karyasaarthi.com</strong>, installing our official browser extensions, or ordering any service, you agree to be bound by these Terms of Service.
                  </p>

                  {/* Services */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Services</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>We provide academic guidance and reference support, technology development (websites, mobile apps, browser extensions, and software), business consulting, digital marketing, and related professional services.</li>
                      <li>Project quotes and delivery timelines are good-faith estimates unless confirmed in a signed agreement or written order confirmation.</li>
                      <li>We do not guarantee specific exam results, university approvals, journal acceptance, academic grades, or commercial revenue outcomes.</li>
                    </ul>
                  </div>

                  {/* Orders and payment */}
                  <div className="rounded-2xl bg-slate-50/70 border border-slate-200/70 p-5 space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Orders and payment</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>Work commences after the agreed advance payment is received. Unless otherwise agreed in writing, the standard advance is 50% of the total project value.</li>
                      <li>The remaining balance is payable prior to final delivery of the completed files or deployment.</li>
                      <li>All prices are quoted in Indian Rupees (INR) and include Goods and Services Tax (GST) wherever applicable.</li>
                      <li>Delayed or non-payment may result in temporary suspension of work and delivery timelines.</li>
                    </ul>
                  </div>

                  {/* Your responsibilities */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Your responsibilities</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>Provide accurate, complete project requirements, reference materials, and realistic deadlines at the outset.</li>
                      <li>Respond to clarification requests within a reasonable timeframe; client-side delays will proportionally extend delivery schedules.</li>
                      <li>Use all deliverables lawfully and strictly in compliance with your institution’s rules (see Section 5).</li>
                      <li>Do not use our platform or services for unlawful activities, fraud, or creating malicious software.</li>
                    </ul>
                  </div>

                  {/* Our responsibilities */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Our responsibilities</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>We will execute agreed services with reasonable professional care, skill, and diligence.</li>
                      <li>We will provide regular progress updates and notify you promptly of any technical or scope blockers.</li>
                    </ul>
                  </div>

                  {/* Suspension and termination */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Suspension and termination</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>We reserve the right to suspend or terminate services if you breach these Terms, make abusive or threatening demands toward our staff, or misuse our systems.</li>
                      <li>If a project is terminated due to your breach, any advance paid will be governed by our Refund and Cancellation Policy (Section 3).</li>
                    </ul>
                  </div>

                  {/* Limitation of liability */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Limitation of liability</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>To the maximum extent permitted under Indian law, our total aggregate liability for any claim arising out of a service shall not exceed the total fees actually paid by you for that specific service.</li>
                      <li>We shall not be liable for any indirect, incidental, special, or consequential damages, including loss of profits, data, or business opportunities.</li>
                      <li>Nothing in these Terms excludes or limits liability that cannot be lawfully excluded under Indian law.</li>
                    </ul>
                  </div>

                  {/* Governing law */}
                  <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-800">
                    <strong className="text-slate-900 font-semibold">Governing law:</strong> These Terms are governed by and construed in accordance with the laws of India. Subject to mandatory consumer protection rights, courts in Delhi shall have jurisdiction over any disputes.
                  </div>

                  {/* ── Section 4: Intellectual Property and Copyright Policy ── */}
                  <div className="pt-8 border-t border-slate-200 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                        Section 4
                      </span>
                      <h3 className="text-xl font-bold text-slate-900">4. Intellectual Property and Copyright Policy</h3>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">For clients:</h4>
                      <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
                        <li>Upon receipt of full and final payment, you acquire ownership of the bespoke deliverables created specifically for you (such as custom code, designs, or reports), subject to the exclusions below.</li>
                        <li>You may use paid deliverables for personal or commercial purposes as permitted under your project agreement.</li>
                        <li>Until full payment is settled, all deliverables and work-in-progress remain the exclusive property of Karyanex Private Limited.</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">Third-party materials:</h4>
                      <p className="text-sm text-slate-600">
                        Deliverables may incorporate open-source libraries, licensed templates, stock media, or third-party APIs. Such components remain governed by their respective third-party licences, and we will inform you of any applicable licence restrictions.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">Our retained rights:</h4>
                      <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
                        <li>We retain all intellectual property rights in our pre-existing tools, internal templates, code frameworks, methodologies, and general know-how used during project execution.</li>
                        <li>We will showcase your project in our portfolio only with your prior written consent. Without consent, we will never disclose your name, company identity, or confidential project details.</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">Client content &amp; copyright complaints:</h4>
                      <p className="text-sm text-slate-600">
                        You warrant that you own or hold valid permissions for all text, data, software, and assets supplied to us. You agree to indemnify and hold us harmless against third-party infringement claims. If you believe any content hosted on our website infringes your copyright, please notify <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] font-semibold hover:underline">info@karyasaarthi.com</a> with identification of the copyrighted work and exact location.
                      </p>
                    </div>
                  </div>

                  {/* ── Section 6: Acceptable Use Policy ── */}
                  <div className="pt-8 border-t border-slate-200 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                        Section 6
                      </span>
                      <h3 className="text-xl font-bold text-slate-900">6. Acceptable Use Policy</h3>
                    </div>

                    <p className="text-sm text-slate-700">
                      You agree not to use Karya Saarthi’s website, Chrome extensions, or services to:
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600 list-disc pl-5">
                      <li>Create, distribute, or facilitate malware, spyware, hacking tools, spam, phishing campaigns, or unauthorised surveillance software.</li>
                      <li>Generate or transmit content that is defamatory, unlawful, hateful, harassing, threatening, or violative of third-party rights.</li>
                      <li>Infringe upon the intellectual property, privacy, or statutory rights of any individual or organisation.</li>
                      <li>Submit false identity details, impersonate any person or entity, or abuse payment gateways and referral systems.</li>
                      <li>Harass, intimidate, or abuse our team members, subject-matter experts, interns, or partners.</li>
                    </ul>
                    <p className="text-xs text-slate-500 italic">
                      We may remove violating content, suspend user access, and pursue legal remedies for breaches of this policy. Where legally mandated, we will report unlawful activities to law enforcement authorities.
                    </p>
                  </div>

                  {/* ── Section 8: Disclaimer ── */}
                  <div className="pt-8 border-t border-slate-200 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
                        Section 8
                      </span>
                      <h3 className="text-xl font-bold text-slate-900">8. Disclaimer</h3>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      <li>
                        <strong className="text-slate-800">General:</strong> Content published on <strong className="text-slate-900">www.karyasaarthi.com</strong> is provided for general informational purposes only and does not constitute formal legal, tax, financial, or certified academic advice. Client case studies and outcomes featured on our platform are verified and published only with explicit permission.
                      </li>
                      <li>
                        <strong className="text-slate-800">Technical services:</strong> We engineer websites, applications, and extensions following sound security practices. However, no software or network environment is entirely risk-free. We are not liable for losses resulting from third-party cyberattacks, unauthorised client-side modifications, or infrastructure events occurring after handover, except where liability is imposed by applicable law.
                      </li>
                      <li>
                        <strong className="text-slate-800">Third-party links:</strong> Our website may contain links to external third-party websites or stores (including the Chrome Web Store). We do not control those external sites and assume no responsibility for their content, availability, or privacy practices.
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
            )}

            {/* ── 3. REFUND AND CANCELLATION POLICY (Section 3) ─────────── */}
            {(activeTab === 'refund' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                      Section 3
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      3. Refund and Cancellation Policy (Refund &amp; Scope Policy)
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="refresh" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  {/* Highlight Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        100% Refund Window
                      </span>
                      <h4 className="text-base font-bold text-emerald-950 mt-2">Before Work Starts</h4>
                      <p className="text-xs sm:text-sm text-emerald-900 mt-1.5 leading-relaxed">
                        If you cancel your order within <strong className="font-bold">24 hours of payment</strong> and before a specialist or team member has been assigned, you are eligible for a <strong className="font-bold">100% full refund</strong>.
                      </p>
                    </div>

                    <div className="rounded-2xl bg-amber-50/70 border border-amber-200/80 p-5">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                        Milestone-Based
                      </span>
                      <h4 className="text-base font-bold text-amber-950 mt-2">After Work Starts</h4>
                      <p className="text-xs sm:text-sm text-amber-900 mt-1.5 leading-relaxed">
                        Once work has commenced, the advance payment is generally non-refundable. If you cancel mid-project, we evaluate completed milestones; any eligible refund reflects the unutilised portion after deducting work completed.
                      </p>
                    </div>
                  </div>

                  {/* Refund Processing Timeline */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 flex items-center gap-3">
                    <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <strong className="text-slate-900 font-semibold">Refund Processing Time:</strong> Approved refunds are processed within <strong className="text-slate-900 font-bold">10 to 15 working days</strong> back to the original payment method.
                    </div>
                  </div>

                  {/* Urgent Delivery (Saarthi Express) */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <span><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                      Urgent delivery (Saarthi Express, 24 to 72 hours)
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>Express orders are non-refundable once the delivery timer begins, as dedicated resources are allocated immediately on priority.</li>
                      <li>If we fail to deliver within the committed Express window due to delays solely within our control, you may choose between a refund or a complimentary revision.</li>
                    </ul>
                  </div>

                  {/* Disputes over delivered work */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Disputes over delivered work</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>Any quality or specification dispute must be raised in writing to <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] font-semibold hover:underline">info@karyasaarthi.com</a> within <strong className="text-slate-900 font-semibold">7 calendar days</strong> of delivery, detailing specific deviations from the agreed requirements.</li>
                      <li>Upon review, we will provide one of the following remedies: a free revision within the original scope, a partial refund, or a full refund if the deliverable demonstrably fails to meet the agreed specifications.</li>
                    </ul>
                  </div>

                  {/* Changes in scope & Consumer rights */}
                  <div className="space-y-3 pt-2">
                    <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-800">
                      <strong className="text-slate-900 font-semibold">Changes in scope:</strong> Any additions, feature changes, or revisions outside the originally agreed project scope will be treated as a change request and billed separately following your approval of a revised quote.
                    </div>

                    <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200/70 text-xs sm:text-sm text-teal-950">
                      <strong className="font-semibold">Consumer rights:</strong> Nothing in this policy restricts or overrides any statutory refund or consumer rights available to you under the <strong className="font-bold">Consumer Protection Act, 2019</strong> or the <strong className="font-bold">Consumer Protection (E-Commerce) Rules, 2020</strong>.
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* ── 4. ACADEMIC USE AND INTEGRITY POLICY (Section 5) ─────── */}
            {(activeTab === 'academic' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/60">
                      Section 5
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      5. Academic Use and Integrity Policy (Academics and Fair Use Disclaimer)
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="graduation" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  {/* Purpose */}
                  <div className="rounded-2xl bg-sky-50/60 border border-sky-200/70 p-5 space-y-2">
                    <h3 className="text-base font-bold text-sky-950 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-sky-600" />
                      Purpose
                    </h3>
                    <ul className="space-y-1.5 text-sm text-sky-900 list-disc pl-5">
                      <li>Our academic services are strictly intended for research guidance, model reference material, statistical/data analysis support, technical tutoring, and learning assistance.</li>
                      <li>Students and researchers remain solely responsible for adhering to their university, institution, or publisher policies on external assistance, originality, and disclosure.</li>
                    </ul>
                  </div>

                  {/* Our commitments */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      Our commitments
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>All reference materials are prepared custom for each client and screened for text similarity using recognised plagiarism-detection tools. Similarity reports are shared with the client upon request.</li>
                      <li>We strictly prohibit and never engage in fabricating research data, experimental results, citations, or academic signatures.</li>
                      <li>We do not provide ghost-writing services for work intended to be submitted or published as the client’s own unaided work where institutional, journal, or publisher rules prohibit it or require disclosure.</li>
                    </ul>
                  </div>

                  {/* Client commitments */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-blue-600" />
                      Client commitments
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>You must comply with your institution’s or journal’s academic integrity code regarding external guidance and citation.</li>
                      <li>You must not submit our reference deliverables as your own original work where prohibited by your institution.</li>
                      <li>You must not request the fabrication, manipulation, or falsification of research data, findings, or references.</li>
                      <li>You must properly acknowledge technical or editorial assistance wherever required by your institution or publisher.</li>
                    </ul>
                  </div>

                  {/* Our right to refuse & Academic Disclaimer */}
                  <div className="space-y-3 pt-2">
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950">
                      <strong className="font-semibold">Our right to refuse or stop work:</strong> We reserve the right to decline or terminate any order that violates this Academic Use and Integrity Policy. Refunds in such instances are governed by Section 3.
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-2">
                      <h4 className="font-bold text-slate-900 text-sm">Official Academic Disclaimer</h4>
                      <p>
                        Karya Saarthi (Karyanex Private Limited) is an independent service provider and is not affiliated with, endorsed by, or connected to any university, examination board, academic journal, or government authority.
                      </p>
                      <p className="font-medium text-slate-900">
                        We make no guarantees regarding academic grades, thesis evaluation, viva outcomes, or journal publication acceptance.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* ── 5. COOKIE POLICY (Section 7) ─────────────────────────── */}
            {(activeTab === 'cookies' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                      Section 7
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      7. Cookie Policy
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="cookie" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">What cookies we use</h3>
                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      <li>
                        <strong className="text-slate-900">Essential cookies:</strong> Strictly necessary for user authentication, session security, cart retention, and payment processing. The website cannot function properly without these cookies.
                      </li>
                      <li>
                        <strong className="text-slate-900">Analytics cookies:</strong> Used to measure traffic and understand visitor interaction (such as Google Analytics) to improve usability. Deployed with your consent where required by law.
                      </li>
                      <li>
                        <strong className="text-slate-900">Referral cookies:</strong> When you visit via an official partner or referral link (e.g., <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">?ref=CODE</code>), we store only the alphanumeric referral code in a browser cookie for <strong className="text-slate-900">30 days</strong>. No personal data is stored in this cookie.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">Your choices</h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                      <li>You can accept or decline non-essential cookies via our website cookie banner at any time.</li>
                      <li>You may also block or clear cookies through your browser settings, though certain site features may be affected.</li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900">Referral attribution</h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Applying a valid referral code during checkout within the 30-day attribution window activates the eligible discount. Where multiple referral links are visited, the first valid code applied at checkout governs. Referral benefits and partner commissions are governed by our separate Referral and Partner Program Terms.
                    </p>
                  </div>
                </div>
              </article>
            )}

            {/* ── 6. GRIEVANCE REDRESSAL (Section 9) ────────────────────── */}
            {(activeTab === 'grievance' || searchQuery) && (
              <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60">
                      Section 9
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                      9. Grievance Redressal
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xl shrink-0">
                    <UiIcon name="scale" className="w-4 h-4 inline-block shrink-0" />
                  </div>
                </div>

                <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed text-slate-700 space-y-6">
                  <p className="text-base text-slate-800">
                    In accordance with the <strong className="text-slate-900">Information Technology Act, 2000</strong> and the <strong className="text-slate-900">Consumer Protection (E-Commerce) Rules, 2020</strong>, any complaints, privacy concerns, or policy grievances may be addressed to our designated Grievance Officer:
                  </p>

                  {/* Clean Light-Themed Grievance Officer Contact Card */}
                  <div className="rounded-3xl bg-gradient-to-br from-white via-slate-50 to-teal-50/30 text-slate-900 p-6 sm:p-8 shadow-md border border-slate-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center text-2xl font-bold shadow-2xs">
                          <UiIcon name="building" className="w-4 h-4 inline-block shrink-0" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900">Chiranjeevi</h3>
                          <p className="text-xs sm:text-sm text-teal-700 font-bold">Management Head &amp; Designated Grievance Officer</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 w-fit">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Active Statutory Desk
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-xs sm:text-sm">
                      <div className="space-y-1">
                        <span className="text-slate-500 text-xs font-medium">Official Email</span>
                        <p>
                          <a href="mailto:info@karyasaarthi.com" className="text-[#0071E3] hover:underline font-semibold inline-flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5" />
                            info@karyasaarthi.com
                          </a>
                        </p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-slate-500 text-xs font-medium">Direct Contact Phone</span>
                        <p>
                          <a href="tel:+918595025753" className="text-slate-900 hover:text-teal-700 font-semibold inline-flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5" />
                            +91 85950 25753
                          </a>
                        </p>
                      </div>
                      <div className="sm:col-span-2 space-y-1 pt-2">
                        <span className="text-slate-500 text-xs font-medium">Registered Corporate Office Address</span>
                        <p className="text-slate-700 flex items-start gap-1.5 leading-relaxed font-normal">
                          <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          Gali No. 1, Uttarakhand Enclave, Burari, Delhi 110084, India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Redressal Process SLAs - Clean Production Heading Without Placeholder Text */}
                  <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-5 space-y-3">
                    <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-700" />
                      Redressal Process &amp; Statutory Timelines
                    </h3>
                    <ul className="space-y-2 text-sm text-emerald-900 list-disc pl-5">
                      <li>
                        <strong className="text-emerald-950">Acknowledgement:</strong> We will acknowledge receipt of your written complaint within <strong className="font-bold">48 hours</strong>.
                      </li>
                      <li>
                        <strong className="text-emerald-950">Resolution:</strong> We aim to investigate and resolve all grievances within <strong className="font-bold">one (1) month</strong> from the date of receipt.
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom Floating Back to Top / Home Navigation ───────── */}
        <div className="pt-8 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="relative w-5 h-5 rounded-md overflow-hidden border border-slate-200 bg-white">
              <Image
                src="/images/karya-saarthi-official-logo.png"
                alt="Karya Saarthi Logo"
                fill
                className="object-contain"
              />
            </div>
            <span>© 2026 Karyanex Private Limited (Karya Saarthi). All rights reserved.</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleGoBack}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300/80 shadow-2xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-teal-600" />
              <span>Back</span>
            </button>
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300/80 shadow-2xs transition-colors cursor-pointer"
            >
              <span>Back to Top ↑</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
