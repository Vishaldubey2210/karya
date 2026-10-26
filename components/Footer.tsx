'use client'

import Link from 'next/link'
import Image from 'next/image'

const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://linkedin.com/in/karya-saarthi-693a01369', icon: '💼' },
  { name: 'YouTube', href: 'https://www.youtube.com/@KaryaSaarthi', icon: '🎥' },
  { name: 'Instagram', href: 'https://www.instagram.com/karyasaarthi/', icon: '📸' },
  { name: 'X / Twitter', href: 'https://x.com/karyasaarthi', icon: '🐦' },
  { name: 'Telegram', href: 'https://t.me/karyasaarthi', icon: '✈️' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="bg-[#f5f5f7] text-[#6e6e73] border-t border-[#d2d2d7]/70 text-xs leading-relaxed"
      style={{ backgroundColor: '#f5f5f7', color: '#6e6e73' }}
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        {/* Normalized Top Disclaimers / Footnotes */}
        <div className="pb-5 mb-8 border-b border-[#d2d2d7]/60 space-y-2 text-xs text-slate-500 leading-relaxed font-normal">
          <p>
            1. Karya Saarthi operates as an international project solutions provider and academic methodology advisory. All guidance, codebase walkthroughs, and research documentation are delivered for legitimate educational and implementation purposes under institutional fair-use standards.
          </p>
          <p>
            2. Saarthi Xpress fast-track deliverables are subject to preliminary technical feasibility evaluation and specialist availability. Transparent milestone quotes are provided in advance without undisclosed charges.
          </p>
          <p>
            3. All client code repositories, intellectual property, proprietary data, and research materials remain 100% confidential and client-owned under standard non-disclosure terms.
          </p>
        </div>

        {/* Footer Brand Identity Strip */}
        <div className="flex items-center gap-2.5 pb-6 mb-8 border-b border-[#d2d2d7]/60">
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Karya Saarthi homepage">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-[#d2d2d7] bg-white flex items-center justify-center p-0.5 shadow-2xs group-hover:scale-105 transition-transform">
              <Image
                src="/images/karyasaarthi.png"
                alt="Karya Saarthi Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-[#1d1d1f] leading-tight">
                Karya Saarthi
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Global Project Solutions &amp; Technical Execution
              </span>
            </div>
          </Link>
        </div>

        {/* Directory Navigation Columns */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pb-10 text-xs">
          {/* Column 1: Solutions */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Solutions &amp; Services
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services#academic" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Academic &amp; Research Support
                </Link>
              </li>
              <li>
                <Link href="/services#technical" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Web &amp; Software Development
                </Link>
              </li>
              <li>
                <Link href="/services#marketing" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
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
                <Link href="/services" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Browse All Services
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2 text-xs">
              Global Delivery
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-500">
              <li>United States &amp; Canada</li>
              <li>United Kingdom &amp; Europe</li>
              <li>Australia &amp; New Zealand</li>
              <li>India &amp; Regional Hubs</li>
            </ul>
          </div>

          {/* Column 2: Learning & Knowledge Hub */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Learning &amp; Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/blogs" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Engineering &amp; Research Blog
                </Link>
              </li>
              <li>
                <Link href="/#portfolio" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Verified Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Technical Project Guides
                </Link>
              </li>
              <li>
                <Link href="/podcasts" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Karya Saarthi Podcasts
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Workshops &amp; Events
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2 text-xs">
              Methodology
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-500">
              <li>Structured Sprint Roadmaps</li>
              <li>Code Architecture Reviews</li>
              <li>Interactive Viva Defense Prep</li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              About Karya Saarthi
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  About Us &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/about#team" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Our Core Team
                </Link>
              </li>
              <li>
                <a href="https://career.karyasaarthi.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Career Opportunities
                </a>
              </li>
              <li>
                <Link href="/vendor-apply" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Become a Domain Specialist
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mt-6 mb-2 text-xs">
              Connect Online
            </h4>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-6 h-6 rounded-md bg-white border border-[#d2d2d7] flex items-center justify-center text-[10px] text-[#1d1d1f] hover:bg-slate-100 transition-colors shadow-2xs"
                  title={s.name}
                  aria-label={s.name}
                >
                  <span>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Trust, Security & Compliance */}
          <div>
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Trust &amp; Policies
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Academic &amp; Fair Use Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/contact?topic=refund" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Refund &amp; Scope Policy
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Confidentiality Standards
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-[#1d1d1f] hover:underline transition-colors block">
                  Site Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div className="col-span-1 xs:col-span-2 sm:col-span-1">
            <h4 className="font-semibold text-[#1d1d1f] tracking-tight mb-3 text-xs">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs">
              <p>
                <a
                  href="tel:+918595025753"
                  className="hover:text-[#1d1d1f] font-medium text-[#1d1d1f] hover:underline transition-colors flex items-center gap-1.5"
                >
                  <span>📞</span>
                  <span>+91-8595025753</span>
                </a>
              </p>
              <p>
                <a
                  href="mailto:support@karyasaarthi.com"
                  className="hover:text-[#1d1d1f] hover:underline transition-colors flex items-center gap-1.5"
                >
                  <span>✉️</span>
                  <span>support@karyasaarthi.com</span>
                </a>
              </p>
              <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                Mon – Sat: 9:00 AM – 7:00 PM IST<br />
                Global Inquiries Welcome
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Registration & Tax Strip — Moved to Bottom */}
        <div className="pt-4 pb-4 border-t border-[#d2d2d7]/60 text-[11px] sm:text-xs text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-1.5">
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
        <div className="pt-2 pb-4 border-t border-[#d2d2d7]/60 text-xs text-slate-500">
          More ways to connect:{' '}
          <a href="tel:+918595025753" className="text-indigo-600 hover:underline">
            Call +91-8595025753
          </a>{' '}
          or{' '}
          <a href="mailto:support@karyasaarthi.com" className="text-indigo-600 hover:underline">
            email our solutions desk
          </a>
          . Serving clients across the US, UK, Canada, Australia, and India.
        </div>

        {/* Bottom Row: Copyright + Inline Legal Links + Region */}
        <div className="pt-4 border-t border-[#d2d2d7]/60 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-500">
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

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <Link href="/privacy" className="hover:text-[#1d1d1f] hover:underline">Privacy Policy</Link>
            <span className="text-slate-300">|</span>
            <Link href="/terms" className="hover:text-[#1d1d1f] hover:underline">Terms of Use</Link>
            <span className="text-slate-300">|</span>
            <Link href="/contact?topic=refund" className="hover:text-[#1d1d1f] hover:underline">Sales &amp; Refunds</Link>
            <span className="text-slate-300">|</span>
            <Link href="/disclaimer" className="hover:text-[#1d1d1f] hover:underline">Legal &amp; Fair Use</Link>
            <span className="text-slate-300">|</span>
            <Link href="/sitemap.xml" className="hover:text-[#1d1d1f] hover:underline">Site Map</Link>
          </div>

          <div className="flex items-center gap-1.5 font-medium text-[#1d1d1f]">
            <span>🌐</span>
            <span>Global Project Solutions</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
