'use client'

// Feature #4: Unified 4-Column Apple-Style Enterprise Footer, Governance Links & Compliance Bar - Damini Yadav

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TwitterXIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
    </svg>
  )
}

const SOCIAL_MEDIA_ITEMS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/karya-saarthi-693a01369',
    ariaLabel: 'Connect with Karya Saarthi on LinkedIn',
    hoverBg: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
    icon: <LinkedInIcon className="w-4 h-4" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/karyasaarthi/',
    ariaLabel: 'Follow Karya Saarthi on Instagram',
    hoverBg: 'hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent',
    icon: <InstagramIcon className="w-4 h-4" />,
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/karyasaarthi',
    ariaLabel: 'Follow Karya Saarthi on X',
    hoverBg: 'hover:bg-black hover:text-white hover:border-black',
    icon: <TwitterXIcon className="w-3.5 h-3.5" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    ariaLabel: 'Chat with Karya Saarthi on WhatsApp',
    hoverBg: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
    icon: <WhatsAppIcon className="w-4 h-4" />,
  },
]

export default function Footer() {
  const { country, setIsCountryModalOpen } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="bg-[#F5F5F7] text-[#6E6E73] border-t border-[#D2D2D7]/80 text-xs leading-relaxed"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">

        {/* ── 3. Refined Top Footnote / Disclaimer Box (Constrained max-w-5xl) ── */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-white/70 border border-[#D2D2D7]/70 shadow-2xs max-w-5xl">
          <div className="text-[11px] text-slate-500 space-y-2 leading-relaxed font-normal">
            <p>
              <strong className="text-slate-700 font-semibold">1. Scope of Guidance:</strong> Karya Saarthi (operated by Karyanex Private Limited) delivers specialized academic methodology advisory, research support, and custom software engineering. All consulting materials, walkthroughs, and code repositories are provided strictly for legitimate educational, prototype, and enterprise implementation purposes.
            </p>
            <p>
              <strong className="text-slate-700 font-semibold">2. Service Feasibility:</strong> Saarthi Xpress rapid deliverables are subject to technical feasibility evaluation and domain specialist availability. Quotes are fixed with zero undisclosed charges.
            </p>
            <p>
              <strong className="text-slate-700 font-semibold">3. Confidentiality &amp; IP:</strong> All client intellectual property, repository code, datasets, and proprietary project materials remain 100% confidential and client-owned under binding mutual non-disclosure commitments.
            </p>
          </div>
        </div>

        {/* ── 1. Main Footer Grid (4-Column Enterprise Layout) ──── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12">

          {/* Column 1: Brand & Contact */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group" aria-label="Karya Saarthi homepage">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-[#D2D2D7] bg-white flex items-center justify-center p-0.5 shadow-2xs group-hover:scale-105 transition-transform">
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base tracking-tight text-[#1D1D1F] leading-tight">
                  Karya Saarthi
                </span>
                <span className="text-[11px] text-slate-500 font-medium tracking-wide">
                  Global Project Solutions
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              End-to-end academic research, custom software engineering, and digital growth solutions delivered globally.
            </p>

            <div className="space-y-1.5 pt-1 text-xs">
              <p className="font-semibold text-slate-800">
                Direct Contact:{' '}
                <a
                  href="tel:+918595025753"
                  className="text-blue-700 hover:text-blue-800 hover:underline transition-colors font-medium inline-block"
                >
                  +91 85950 25753
                </a>
                <span className="text-slate-300 mx-1.5">•</span>
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="text-teal-700 hover:text-teal-800 hover:underline transition-colors font-medium inline-block"
                >
                  support@karyasaarthi.com
                </a>
              </p>
            </div>

            {/* Social Icons: LinkedIn, Instagram, X (Twitter), WhatsApp */}
            <div className="flex items-center gap-2 pt-2">
              {SOCIAL_MEDIA_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  title={item.name}
                  className={`w-8 h-8 rounded-lg bg-white border border-[#D2D2D7] text-slate-700 shadow-2xs hover:shadow-sm hover:scale-110 active:scale-95 transition-all duration-150 flex items-center justify-center cursor-pointer ${item.hoverBg}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h3 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/services#academic"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Academic &amp; Research Support
                </Link>
              </li>
              <li>
                <Link
                  href="/services#technical"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Web &amp; Software Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services#marketing"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Digital Growth &amp; Technical SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/saarthi-xpress"
                  className="text-amber-600 hover:text-amber-700 font-semibold transition-all duration-150 hover:underline hover:translate-x-0.5 inline-flex items-center gap-1.5"
                >
                  <span>⚡ Saarthi Xpress</span>
                  <span className="text-[10px] bg-amber-100/90 text-amber-800 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-tight">
                    Fast Track
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/enterprise"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Enterprise Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Resources */}
          <div>
            <h3 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider mb-4">
              Company &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/about"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  About Us &amp; Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Portfolio &amp; Case Studies
                </Link>
              </li>
              <li>
                <a
                  href="https://career.karyasaarthi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Career Opportunities
                </a>
              </li>
              <li>
                <Link
                  href="/vendor-apply"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Become a Domain Specialist
                </Link>
              </li>
              <li>
                <Link
                  href="/influencer"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Influencer Partner Program
                </Link>
              </li>
              <li>
                <Link
                  href="/referral"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Refer &amp; Earn (Up to ₹500)
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-slate-700 hover:text-[#0E9E83] font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Engineering &amp; Research Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Governance */}
          <div>
            <h3 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider mb-4">
              Legal &amp; Governance
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/academic-integrity"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Academic Integrity Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/grievance"
                  className="text-slate-700 hover:text-teal-700 font-medium transition-all duration-150 hover:underline hover:translate-x-0.5 inline-block"
                >
                  Grievance Redressal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ── 2. Bottom Corporate, Compliance & Address Bar ─────── */}
        <div className="pt-6 border-t border-[#D2D2D7]/70 space-y-2.5 text-[11px] text-slate-500 sm:pr-16 lg:pr-20">
          {/* Line 1: Entity, Brand, CIN & GSTIN */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-600 leading-relaxed">
            <span className="font-semibold text-slate-900">Karyanex Private Limited</span>
            <span className="text-slate-300">|</span>
            <span>Operating Brand: <strong className="text-slate-800">Karya Saarthi</strong></span>
            <span className="text-slate-300">|</span>
            <span>CIN: <strong className="text-slate-800 font-mono">U85500BR2026PTC085054</strong></span>
            <span className="text-slate-300">|</span>
            <span>GSTIN: <strong className="text-slate-800 font-mono">10AAMCK8870B1ZN</strong></span>
          </div>

          {/* Line 2: Corporate Office Address */}
          <div className="text-slate-600 leading-relaxed">
            <span>Corporate Office: Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, Delhi 110084, India</span>
          </div>

          {/* Line 3: Copyright & Region Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2.5 border-t border-slate-200/60">
            <span>© {currentYear} Karyanex Private Limited. All rights reserved.</span>

            <button
              type="button"
              onClick={() => setIsCountryModalOpen(true)}
              className="flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700 transition-colors cursor-pointer group w-fit"
              title="Choose from 195 countries"
            >
              <span className="group-hover:scale-110 transition-transform">🌐</span>
              <span>Globally Providing Services ({country.flag} {country.name})</span>
              <span className="text-[10px] text-teal-600">▾</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
