'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'

function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YouTubeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
    </svg>
  )
}

function TwitterXIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIAL_MEDIA_ITEMS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/karya-saarthi-693a01369',
    ariaLabel: 'Connect with Karya Saarthi on LinkedIn (opens in new tab)',
    hoverBg: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
    icon: <LinkedInIcon className="w-5 h-5" />,
    iconSmall: <LinkedInIcon className="w-4 h-4" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/karyasaarthi/',
    ariaLabel: 'Follow Karya Saarthi on Instagram (opens in new tab)',
    hoverBg: 'hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent',
    icon: <InstagramIcon className="w-5 h-5" />,
    iconSmall: <InstagramIcon className="w-4 h-4" />,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@KaryaSaarthi',
    ariaLabel: 'Subscribe to Karya Saarthi YouTube channel (opens in new tab)',
    hoverBg: 'hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]',
    icon: <YouTubeIcon className="w-5 h-5" />,
    iconSmall: <YouTubeIcon className="w-4 h-4" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project.',
    ariaLabel: 'Chat with Karya Saarthi on WhatsApp (opens in new tab)',
    hoverBg: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
    icon: <WhatsAppIcon className="w-5 h-5" />,
    iconSmall: <WhatsAppIcon className="w-4 h-4" />,
  },
  {
    name: 'Twitter / X',
    href: 'https://x.com/karyasaarthi',
    ariaLabel: 'Follow Karya Saarthi on X / Twitter (opens in new tab)',
    hoverBg: 'hover:bg-black hover:text-white hover:border-black',
    icon: <TwitterXIcon className="w-4.5 h-4.5" />,
    iconSmall: <TwitterXIcon className="w-3.5 h-3.5" />,
  },
]

export default function Footer() {
  const { country, setIsCountryModalOpen, t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="bg-[#f5f5f7] text-[#6e6e73] border-t border-[#d2d2d7]/70 text-xs leading-relaxed"
      style={{ backgroundColor: '#f5f5f7', color: '#6e6e73' }}
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-32 sm:pb-36 lg:pb-40 relative z-10">
        {/* Normalized Top Disclaimers / Footnotes */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-[#d2d2d7]/70 bg-white/80 p-4 sm:p-5 text-xs text-slate-600 leading-relaxed shadow-sm">
          <p className="border-l-2 border-teal-500/60 pl-3">
            1. Karya Saarthi operates as an international project solutions provider and academic methodology advisory. All guidance, codebase walkthroughs, and documentation are delivered strictly for legitimate educational and implementation purposes.
          </p>
          <p className="border-l-2 border-teal-500/60 pl-3">
            2. Saarthi Xpress fast-track deliverables are subject to preliminary technical feasibility evaluation and specialist availability. Transparent milestone quotes are provided in advance without undisclosed charges.
          </p>
          <p className="border-l-2 border-teal-500/60 pl-3">
            3. All client code repositories, intellectual property, proprietary data, and research materials remain 100% confidential and client-owned under standard non-disclosure terms.
          </p>
        </div>

        {/* Footer Brand Identity & Social Media Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-2xl border border-[#d2d2d7]/70 bg-white/80 px-4 py-5 sm:px-5 mb-6 shadow-sm">
          <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="Karya Saarthi homepage">
            <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-[#d2d2d7] bg-white flex items-center justify-center p-0.5 shadow-xs group-hover:scale-105 transition-transform">
              <Image
                src="/images/karyasaarthi.png"
                alt="Karya Saarthi Logo"
                width={36}
                height={36}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-[#1d1d1f] leading-tight">
                Karya Saarthi
              </span>
              <span className="text-xs text-slate-500 font-medium tracking-wide">
                Global Project Solutions &amp; Technical Execution
              </span>
            </div>
          </Link>

          {/* Cleanly Designed, Highly Visible Social Media Badges */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
            <span className="text-xs font-semibold text-slate-700 tracking-tight mr-1 hidden sm:inline">
              Connect with Us:
            </span>
            {SOCIAL_MEDIA_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                title={item.name}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#d2d2d7] text-slate-800 shadow-xs hover:shadow-md hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer ${item.hoverBg}`}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Directory Navigation Columns */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-start gap-4 sm:gap-5 pb-8 text-xs">
          {/* Column 1: Solutions */}
          <div className="rounded-2xl border border-[#d2d2d7]/60 bg-white/60 p-4 sm:p-5">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Solutions &amp; Services
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services#academic" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Academic &amp; Research Support
                </Link>
              </li>
              <li>
                <Link href="/services#technical" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Web &amp; Software Development
                </Link>
              </li>
              <li>
                <Link href="/services#marketing" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Digital Growth &amp; Technical SEO
                </Link>
              </li>
              <li>
                <Link href="/saarthi-xpress" className="hover:text-[#1d1d1f] text-amber-600 font-semibold hover:underline transition-colors flex items-center gap-1">
                  <span>⚡ Saarthi Xpress</span>
                  <span className="text-[9px] bg-amber-100 text-amber-800 px-1 py-0.2 rounded font-bold">Fast Track</span>
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Browse All Services
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2 text-xs flex items-center gap-1.5">
              <span>🌐</span>
              <span>{t('footer.globalHeading', 'Globally Providing Services')}</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <span className="font-semibold text-slate-700">{t('footer.global195', '195 Countries Supported')}</span>
              </li>
              <li>{t('footer.globalRemote', 'Worldwide Remote Delivery')}</li>
              <li>{t('footer.globalSupport', '24/7 Multi-Timezone Technical Support')}</li>
              <li>{t('footer.globalMilestone', 'Structured Milestone Execution')}</li>
            </ul>
          </div>

          {/* Column 2: Learning & Knowledge Hub */}
          <div className="rounded-2xl border border-[#d2d2d7]/60 bg-white/60 p-4 sm:p-5">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Learning &amp; Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blogs" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Engineering &amp; Research Blog
                </Link>
              </li>
              <li>
                <Link href="/#portfolio" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Verified Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Technical Project Guides
                </Link>
              </li>
              <li>
                <Link href="/podcasts" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Karya Saarthi Podcasts
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Workshops &amp; Events
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2 text-xs">
              Methodology
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li>Structured Sprint Roadmaps</li>
              <li>Code Architecture Reviews</li>
              <li>Interactive Viva Defense Prep</li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="rounded-2xl border border-[#d2d2d7]/60 bg-white/60 p-4 sm:p-5">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              About Karya Saarthi
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  About Us &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/about#team" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Our Core Team
                </Link>
              </li>
              <li>
                <a href="https://career.karyasaarthi.com" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Career Opportunities
                </a>
              </li>
              <li>
                <Link href="/referral" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Refer &amp; Earn Rewards
                </Link>
              </li>
              <li>
                <Link href="/influencer" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Influencer Partner Program
                </Link>
              </li>
              <li>
                <Link href="/vendor-apply" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Become a Domain Specialist
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 hover:text-[#0E9E83] font-medium hover:underline transition-colors block">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2.5 text-xs">
              Official Channels
            </h4>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {SOCIAL_MEDIA_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 rounded-lg bg-white border border-[#d2d2d7] text-slate-700 hover:shadow-xs hover:scale-105 active:scale-95 transition-all duration-150 flex items-center justify-center shadow-2xs ${item.hoverBg}`}
                  title={item.name}
                  aria-label={item.ariaLabel}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    {item.iconSmall}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Trust, Security & Compliance */}
          <div className="rounded-2xl border border-[#d2d2d7]/70 bg-white/80 p-4 sm:p-5 shadow-2xs hover:border-teal-400/80 transition-all duration-300">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs flex items-center gap-1.5">
              <span>🛡️</span>
              <span>Trust &amp; Governance</span>
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Refund &amp; Scope Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Academic Integrity &amp; Disclaimer</span>
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Cookie Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/grievance" className="text-slate-700 hover:text-teal-700 font-medium hover:underline hover:translate-x-0.5 transition-all inline-flex items-center gap-1">
                  <span>Grievance Redressal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div className="col-span-1 xs:col-span-2 sm:col-span-1 rounded-2xl border border-[#d2d2d7]/60 bg-white/60 p-4 sm:p-5">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <p>
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-teal-50 border border-teal-200/80 text-[#0E9E83] flex items-center justify-center shrink-0 shadow-2xs">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span className="font-medium text-slate-800">
                    <a href="tel:+918595025753" className="text-blue-700 hover:text-blue-800 hover:underline transition-colors">+91 85950 25753</a>
                  </span>
                </span>
              </p>
              <p>
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="text-teal-700 hover:text-teal-800 hover:underline transition-colors flex items-center gap-2 group"
                >
                  <span className="w-5 h-5 rounded-md bg-teal-50 border border-teal-200/80 text-[#0E9E83] flex items-center justify-center shrink-0 shadow-2xs">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </span>
                  <span className="font-medium">support@karyasaarthi.com</span>
                </a>
              </p>
              <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                Mon – Sat: 9:00 AM – 7:00 PM IST<br />
                Global Inquiries Welcome
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Registration & Tax Strip - Moved to Bottom */}
        <div className="pt-4 pb-4 border-t border-[#d2d2d7]/60 text-xs text-slate-700 flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-0 sm:pl-14 lg:pl-0">
          <span className="font-semibold text-[#1d1d1f]">Karyanex Private Limited</span>
          <span className="text-slate-300">•</span>
          <span>Operating Brand: <strong className="text-[#1d1d1f]">Karya Saarthi</strong></span>
          <span className="text-slate-300">•</span>
          <span>CIN: <strong className="text-[#1d1d1f] font-mono">U85500BR2026PTC085054</strong></span>
          <span className="text-slate-300">•</span>
          <span>GSTIN: <strong className="text-[#1d1d1f] font-mono">10AAMCK8870B1ZN</strong></span>
          <span className="text-slate-300">•</span>
          <span>Corporate Office: Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari, Delhi 110084, India</span>
        </div>

        {/* Apple-style "More ways to connect" Section */}
        <div className="mt-1 rounded-xl border border-[#d2d2d7]/60 bg-white/75 px-4 py-3 text-xs text-slate-700 font-normal flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            More ways to connect:{' '}
            <a href="tel:+918595025753" className="text-blue-700 hover:text-blue-800 font-medium hover:underline">
              Call: +91 85950 25753
            </a>,{' '}
            <a href="mailto:support@karyasaarthi.com" className="text-teal-700 hover:text-teal-800 font-medium hover:underline">
              Email: support@karyasaarthi.com
            </a>
            .
          </p>
          <p className="sm:text-right">
            {t('footer.servingAcross', 'Services provided globally across 195 countries with 24/7 dedicated support.')}
          </p>
        </div>

        {/* Bottom Row: Copyright + Inline Legal Links + Region */}
        <div className="pt-4 mt-4 border-t border-[#d2d2d7]/60 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="relative w-5 h-5 rounded-md overflow-hidden border border-[#d2d2d7] bg-white flex items-center justify-center p-0.5 shadow-2xs flex-shrink-0">
              <Image
                src="/images/karyasaarthi.png"
                alt="Karya Saarthi"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>
            <span>Copyright © {currentYear} Karyanex Private Limited (Karya Saarthi). All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <Link href="/privacy" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Privacy Policy</Link>
            <span className="text-slate-300">•</span>
            <Link href="/terms" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Terms of Service</Link>
            <span className="text-slate-300">•</span>
            <Link href="/refund" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Refund &amp; Scope</Link>
            <span className="text-slate-300">•</span>
            <Link href="/disclaimer" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Academic Integrity</Link>
            <span className="text-slate-300">•</span>
            <Link href="/cookies" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Cookie Policy</Link>
            <span className="text-slate-300">•</span>
            <Link href="/grievance" className="text-slate-700 hover:text-teal-700 font-medium hover:underline transition-colors">Grievance Redressal</Link>
          </div>

          <button
            type="button"
            onClick={() => setIsCountryModalOpen(true)}
            className="flex items-center gap-1.5 font-medium text-[#1d1d1f] hover:text-teal-700 transition-colors cursor-pointer group"
            title="Choose from 195 countries"
          >
            <span className="group-hover:scale-110 transition-transform">🌐</span>
            <span>Globally Providing Services ({country.flag} {country.name})</span>
            <span className="text-xs text-teal-600">▾</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
