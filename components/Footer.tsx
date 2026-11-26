'use client'

// Feature #4: Unified 4-Column Apple-Style Enterprise Footer, Governance Links & Compliance Bar - Damini Yadav

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { ShieldCheck, Scale, Lock, X, MessageCircle, ExternalLink, Users, Sparkles } from 'lucide-react'

/* ── Consistent Minimal Outline Icons ─────────────────────────── */
function LinkedInOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function InstagramOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TwitterXOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  )
}

function WhatsAppOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

function PhoneOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function MailOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GlobeOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  )
}

const SOCIAL_MEDIA_ITEMS = [
  {
    name: 'LinkedIn',
    href: 'https://in.linkedin.com/company/karya-saarthi',
    ariaLabel: 'Connect with Karya Saarthi on LinkedIn',
    icon: <LinkedInOutlineIcon className="w-4 h-4" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/karyasaarthi/',
    ariaLabel: 'Follow Karya Saarthi on Instagram',
    icon: <InstagramOutlineIcon className="w-4 h-4" />,
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/karyasaarthi',
    ariaLabel: 'Follow Karya Saarthi on X',
    icon: <TwitterXOutlineIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    ariaLabel: 'Chat with Karya Saarthi on WhatsApp',
    icon: <WhatsAppOutlineIcon className="w-4 h-4" />,
  },
]

export default function Footer() {
  const { country, setIsCountryModalOpen } = useLanguage()
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false)
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="bg-slate-50 dark:bg-[#0B1120] text-[#64748B] dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 text-xs leading-relaxed transition-colors duration-200"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pt-14 sm:pb-14 relative z-10">

        {/* ── Main 4-Column Apple-Inspired Enterprise Grid ────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8 lg:gap-x-10 pb-12">

          {/* COLUMN 1: Karya Saarthi Brand Information */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 group"
              aria-label="Karya Saarthi homepage"
            >
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-slate-200/90 dark:border-teal-500/30 ring-1 ring-transparent dark:ring-amber-400/40 bg-white flex items-center justify-center p-0.5 shadow-[0_1px_2px_rgba(23,43,69,0.06)] group-hover:border-[#159B83]/40 transition-colors">
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi Logo"
                  width={38}
                  height={38}
                  className="object-contain rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[17px] tracking-tight text-[#172B45] dark:text-white leading-tight">
                  Karya Saarthi
                </span>
                <span className="text-[11.5px] text-[#64748B] dark:text-teal-400 font-medium tracking-wide mt-0.5">
                  Global Project Solutions
                </span>
              </div>
            </Link>

            <p className="text-[13px] text-[#64748B] dark:text-slate-300 leading-[1.65] font-normal max-w-xs">
              End-to-end academic research, custom software engineering, and digital growth solutions delivered globally.
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-2 pt-0.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#172B45] dark:text-slate-200">
                Direct Contact
              </p>
              <div className="flex flex-col gap-1.5 text-[13px]">
                <a
                  href="tel:+918595025753"
                  className="inline-flex items-center gap-2 text-[#1E293B] dark:text-slate-200 hover:text-[#159B83] dark:hover:text-teal-300 transition-colors font-medium w-fit group"
                >
                  <PhoneOutlineIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
                  <span className="group-hover:underline underline-offset-4">+91 85950 25753</span>
                </a>
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="inline-flex items-center gap-2 text-[#159B83] dark:text-teal-400 hover:text-[#172B45] dark:hover:text-teal-200 transition-colors font-medium w-fit group"
                >
                  <MailOutlineIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
                  <span className="group-hover:underline underline-offset-4">support@karyasaarthi.com</span>
                </a>
              </div>
            </div>

            {/* Social Media Circular Outline Icons (Navy outline -> Teal hover) */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_MEDIA_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  title={item.name}
                  className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-[#172B45]/20 dark:border-slate-700 text-[#172B45] dark:text-slate-200 hover:border-[#159B83] dark:hover:border-teal-400 hover:bg-[#159B83] hover:text-white shadow-[0_1px_2px_rgba(23,43,69,0.04)] hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            {/* Join our Discord / Official Community Button */}
            <div className="pt-2">
              <a
                href="https://discord.com/users/1540669212102631505"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-xs shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group cursor-pointer"
                title="Join our Discord Community"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                <span>Join our Discord Community</span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold text-[#172B45] dark:text-slate-100 uppercase tracking-[0.1em] mb-4">
              Solutions
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <Link
                  href="/services?tab=solution"
                  className="text-[#172B45] dark:text-slate-100 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold transition-colors duration-150 flex items-center justify-between gap-1.5 group"
                >
                  <span className="truncate">⚡ Saarthi Solution Services</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services#academic"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Academic &amp; Research Support
                </Link>
              </li>
              <li>
                <Link
                  href="/services#technical"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Web &amp; Software Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services#marketing"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Digital Growth &amp; Technical SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/saarthi-xpress"
                  className="text-[#172B45] dark:text-slate-100 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold transition-colors duration-150 flex items-center justify-between gap-1.5 group"
                >
                  <span className="truncate">⚡ Saarthi Xpress Fast Track</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10px] bg-[#F2A900]/15 dark:bg-amber-950/80 text-[#9A6700] dark:text-amber-300 border border-[#F2A900]/35 dark:border-amber-800 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0">
                    Fast Track
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services?tab=craft"
                  className="text-[#172B45] dark:text-slate-100 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold transition-colors duration-150 flex items-center justify-between gap-1.5 group"
                >
                  <span className="truncate">🎨 Saarthi Craft (Models &amp; Files)</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10px] bg-teal-50 dark:bg-teal-950/80 text-[#0E9E83] dark:text-teal-300 border border-teal-200 dark:border-teal-800 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0">
                    500+ Items
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/enterprise"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Enterprise Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Company & Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold text-[#172B45] dark:text-slate-100 uppercase tracking-[0.1em] mb-4">
              Company &amp; Resources
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <Link
                  href="/about"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  About Us &amp; Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Portfolio &amp; Case Studies
                </Link>
              </li>
              <li>
                <a
                  href="https://career.karyasaarthi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Career Opportunities
                </a>
              </li>
              <li>
                <Link
                  href="/influencer"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Influencer Partner Program
                </Link>
              </li>
              <li>
                <Link
                  href="/referral"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Refer &amp; Earn (Up to ₹500)
                </Link>
              </li>
              <li>
                <Link
                  href="/mou"
                  className="text-[#172B45] dark:text-slate-100 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold transition-colors duration-150 inline-block"
                >
                  Official MOU &amp; Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Engineering &amp; Research Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Legal & Governance */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold text-[#172B45] dark:text-slate-100 uppercase tracking-[0.1em] mb-4">
              Legal &amp; Governance
            </h3>
            <ul className="space-y-3 text-[13px]">
              <li>
                <Link
                  href="/guidelines"
                  className="text-[#172B45] dark:text-slate-100 hover:text-[#159B83] dark:hover:text-teal-300 font-semibold transition-colors duration-150 inline-block"
                >
                  Official Policies &amp; Guidelines
                </Link>
              </li>
              {/* Canonical Privacy Policy Route (/privacypolicy) - Governed under Indian IT Act 2000 & GDPR */}
              <li>
                <Link
                  href="/privacypolicy"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/academic-integrity"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Academic Integrity Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance"
                  className="text-[#475569] dark:text-slate-300 hover:text-[#159B83] dark:hover:text-teal-300 font-medium transition-colors duration-150 inline-block"
                >
                  Grievance Redressal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Official Legal Governance & Advisory Framework (3-Column Grid) ── */}
        <div className="pt-8 pb-10 border-t border-slate-200/90 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Pillar 1: Scope of Guidance */}
            <div className="rounded-xl p-4 sm:p-5 bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2.5 text-[#172B45] dark:text-slate-100 font-semibold text-xs sm:text-[13px]">
                  <ShieldCheck className="w-4 h-4 text-[#159B83] shrink-0" />
                  <span>Scope of Guidance</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
                  Karya Saarthi (operated by Karyanex Private Limited) delivers specialized academic methodology advisory, research support, and custom software engineering strictly for legitimate educational, prototype, and enterprise implementation.
                </p>
              </div>
            </div>

            {/* Pillar 2: Service Feasibility */}
            <div className="rounded-xl p-4 sm:p-5 bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2.5 text-[#172B45] dark:text-slate-100 font-semibold text-xs sm:text-[13px]">
                  <Scale className="w-4 h-4 text-[#159B83] shrink-0" />
                  <span>Service Feasibility</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
                  Saarthi Xpress rapid deliverables are subject to technical feasibility evaluation and domain specialist availability. All project quotes are fixed and transparent with zero undisclosed charges.
                </p>
              </div>
            </div>

            {/* Pillar 3: Confidentiality & IP */}
            <div className="rounded-xl p-4 sm:p-5 bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80 shadow-2xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2.5 text-[#172B45] dark:text-slate-100 font-semibold text-xs sm:text-[13px]">
                  <Lock className="w-4 h-4 text-[#159B83] shrink-0" />
                  <span>Confidentiality &amp; IP</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-normal">
                  All client intellectual property, repository code, datasets, and proprietary project materials remain 100% confidential and client-owned under binding mutual non-disclosure commitments.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Corporate, Legal & Global Compliance Section ── */}
        <div className="pt-7 border-t border-slate-200/90 dark:border-slate-800 space-y-3 text-[11.5px] text-[#64748B] dark:text-slate-400 sm:pr-16 lg:pr-20">
          {/* Line 1: Legal Entity, Brand, CIN & GSTIN */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 leading-relaxed">
            <span className="font-semibold text-[#172B45] dark:text-slate-200">Karyanex Private Limited</span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              Operating Brand: <strong className="text-[#1E293B] dark:text-slate-200 font-semibold">Karya Saarthi</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              CIN: <strong className="text-[#172B45] dark:text-teal-400 font-mono font-semibold">U85500BR2026PTC085054</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">|</span>
            <span>
              GSTIN: <strong className="text-[#172B45] dark:text-teal-400 font-mono font-semibold">10AAMCK8870B1ZN</strong>
            </span>
          </div>

          {/* Line 2: Corporate Office Address */}
          <div className="leading-relaxed">
            <span>
              <span className="font-medium text-[#1E293B] dark:text-slate-300">Corporate Office:</span>{' '}
              Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, Delhi 110084, India
            </span>
          </div>

          {/* Line 3: Copyright & Globally Providing Services Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 mt-2 border-t border-slate-200/70 dark:border-slate-800/80">
            <span className="text-[#64748B] dark:text-slate-400">
              © {currentYear} Karyanex Private Limited. All rights reserved.
            </span>

            <button
              type="button"
              onClick={() => setIsCountryModalOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-800 hover:border-[#159B83]/50 text-[12px] font-medium text-[#172B45] dark:text-slate-200 hover:text-[#159B83] dark:hover:text-teal-300 shadow-[0_1px_2px_rgba(23,43,69,0.04)] transition-all duration-150 cursor-pointer group w-fit"
              title="Choose from 195 countries"
            >
              <GlobeOutlineIcon className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
              <span>Globally Providing Services ({country.flag} {country.name})</span>
              <span aria-hidden="true" className="text-[10px] text-[#159B83]">▾</span>
            </button>
          </div>
        </div>

      </div>

      {/* ── Official Community Access Modal ── */}
      {isCommunityModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setIsCommunityModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-white dark:bg-[#0B1E38] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-7 overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsCommunityModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5865F2] to-[#159B83] text-white flex items-center justify-center shadow-sm">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Join Karya Saarthi Community
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Connect with 2,000+ researchers, engineers &amp; students
                </p>
              </div>
            </div>

            <div className="space-y-3.5 my-5">
              {/* 1. Official WhatsApp Community (Active & Instant) */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20join%20the%20Karya%20Saarthi%20Official%20Community%20Group."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/60 dark:bg-emerald-950/40 hover:bg-emerald-100/60 dark:hover:bg-emerald-950/70 transition-all cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-200">
                      Official WhatsApp Community
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-full shadow-2xs">
                      Instant Access
                    </span>
                  </div>
                  <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80 mt-1 leading-relaxed">
                    Instant project assistance, hackathon alerts &amp; peer academic discussions directly on WhatsApp.
                  </p>
                </div>
              </a>

              {/* 2. Discord Developer Server */}
              <a
                href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20please%20send%20me%20the%20direct%20invite%20link%20for%20the%20Karya%20Saarthi%20Discord%20Server."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 p-3.5 rounded-xl border border-[#5865F2]/30 dark:border-[#5865F2]/40 bg-[#5865F2]/5 dark:bg-[#5865F2]/10 hover:bg-[#5865F2]/10 dark:hover:bg-[#5865F2]/20 transition-all cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-[#5865F2] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      Discord Developer Server
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#5865F2] text-white px-2 py-0.5 rounded-full shadow-2xs">
                      Server Invite
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    Connect with tech specialists and request a verified invite link to our developer server.
                  </p>
                </div>
              </a>
            </div>

            <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-400">
              Have a project inquiry?{' '}
              <a
                href="tel:+918595025753"
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Call +91 85950 25753
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
