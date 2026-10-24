import Link from 'next/link'
import Image from 'next/image'
import FooterNewsletter from './FooterNewsletter'

/* ── Data ──────────────────────────────────────────────────────── */
const FOOTER_LINKS = [
  {
    heading: 'Services',
    color: '#00d2ff',
    links: [
      { label: 'Thesis & Research Paper', href: '/services' },
      { label: 'Web & App Development',   href: '/services' },
      { label: 'Digital Marketing & SEO', href: '/services' },
      { label: '3D Design & Video VFX',   href: '/services' },
      { label: 'AI & Automation Agents',  href: '/services' },
      { label: 'All 50+ Services →',      href: '/services' },
    ],
  },
  {
    heading: 'Platforms',
    color: '#c084fc',
    links: [
      { label: '🎓 Campus Saarthi',      href: '/login?pillar=campus'     },
      { label: '💻 Digital Saarthi',     href: '/login?pillar=digital'    },
      { label: '📞 Calling Saarthi',     href: '/login?pillar=calling'    },
      { label: '🏛️ Govt Saarthi',        href: '/login?pillar=government' },
      { label: '🗺️ Market Saarthi',      href: '/login?pillar=market'     },
    ],
  },
  {
    heading: 'Company',
    color: '#ffb703',
    links: [
      { label: 'About Our Mission', href: '/about' },
      { label: 'Articles & Blogs',  href: '/blogs' },
      { label: 'Upcoming Events',   href: '/events' },
      { label: 'Audio Podcasts',    href: '/podcasts' },
      { label: 'Contact Specialists', href: '/contact' },
      { label: 'Career Portal ↗',    href: 'https://career.karyasaarthi.com' },
    ],
  },
  {
    heading: 'Legal',
    color: '#10b981',
    links: [
      { label: 'Terms of Service',  href: '/terms'       },
      { label: 'Privacy Policy',    href: '/privacy'     },
      { label: 'Disclaimer',        href: '/disclaimer'  },
      { label: 'Refund Policy',     href: '/refund'      },
    ],
  },
  {
    heading: 'KS Portals',
    color: '#ff5577',
    links: [
      { label: '💼 Career Portal',  href: 'https://career.karyasaarthi.com' },
      { label: '🌐 KsHub Platform', href: 'https://karyasaarthi.in'         },
      { label: '⚡ Saarthi Xpress',  href: '/saarthi-xpress'                },
    ],
  },
]

const SOCIALS = [
  { label: 'Instagram',    href: 'https://www.instagram.com/karyasaarthi/',             icon: <InstagramIcon /> },
  { label: 'LinkedIn',     href: 'https://linkedin.com/in/karya-saarthi-693a01369',     icon: <LinkedInIcon />  },
  { label: 'YouTube',      href: 'https://www.youtube.com/@KaryaSaarthi',               icon: <YouTubeIcon />   },
  { label: 'X / Twitter',  href: 'https://x.com/karyasaarthi',                         icon: <XIcon />         },
  { label: 'Telegram',     href: 'https://t.me/karyasaarthi',                           icon: <TelegramIcon />  },
]

const BADGES = ['MCA Registered 🇮🇳', 'GST Compliant 📜', 'ISO 9001:2015 Ready', 'Turnitin <5% Guaranteed', '24/7 Global Delivery']

/* ── Component ─────────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      style={{
        backgroundColor: 'var(--color-canvas)',
        borderTop: '1px solid var(--color-hairline-soft)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top rainbow laser accent line */}
      <div
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          height: 3,
          background: 'linear-gradient(90deg, #00f0ff 0%, #7928ca 25%, #ff007f 50%, #ff7a3d 75%, #00f0ff 100%)',
          backgroundSize: '200% auto',
          boxShadow: '0 0 16px rgba(0, 240, 255, 0.7), 0 0 24px rgba(255, 0, 127, 0.4)',
          animation: 'rainbow-border-rotate 6s linear infinite',
        }}
      />

      {/* Background Cyber Dense Grid */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.35,
          maskImage: 'radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />

      {/* Ambient multi-color glowing aurora mesh orbs */}
      <div
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: 500,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-10%',
          width: 550,
          height: 450,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1199, margin: '0 auto', padding: '64px 32px 0', position: 'relative', zIndex: 1 }}>

        {/* ── Main grid ─────────────────────────────────────────── */}
        <div className="footer-main-grid">

          {/* Brand column */}
          <div style={{ gridColumn: 'span 2' }} className="footer-brand-col">
            <Link href="/" className="hover-icon-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 20 }}>
              <div style={{
                padding: 2,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #00f0ff, #7928ca, #ff007f)',
                boxShadow: '0 0 16px rgba(0, 240, 255, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Image
                  src="/images/karyasaarthi.png"
                  alt="Karya Saarthi"
                  width={30} height={30}
                  style={{ width: '30px', height: '30px', borderRadius: 6, display: 'block' }}
                />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
                Karya <span className="text-gradient-hyperdrive">Saarthi</span>
              </span>
            </Link>

            <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, maxWidth: 280, marginBottom: 22 }}>
              India&apos;s pioneering project solutions ecosystem where education meets execution — empowering students, researchers, and enterprises across 25+ countries.
            </p>

            {/* Contact quick-links with glowing icons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
              {[
                { icon: '📞', text: '+91 8595025753', href: 'tel:+918595025753', color: '#00d2ff' },
                { icon: '✉️', text: 'support@karyasaarthi.com', href: 'mailto:support@karyasaarthi.com', color: '#ffb703' },
                { icon: '💬', text: 'Instant WhatsApp Support (24/7)', href: 'https://wa.me/918595025753', color: '#25D366' },
              ].map(c => (
                <a
                  key={c.href}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontSize: 12.5,
                    color: 'rgba(255,255,255,0.8)',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  className="footer-contact-item"
                >
                  <span style={{
                    width: 26, height: 26, borderRadius: '50%',
                    backgroundColor: `${c.color}15`,
                    border: `1px solid ${c.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, flexShrink: 0,
                    boxShadow: `0 0 10px ${c.color}25`,
                  }}>{c.icon}</span>
                  <span>{c.text}</span>
                </a>
              ))}
            </div>

            {/* Social icons with individual branded colorful glows */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {SOCIALS.map(s => {
                const glowClass = `social-glow-${s.label.toLowerCase().replace(/[^a-z]/g, '')}`
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    style={{
                      width: 40, height: 40, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: 'rgba(255,255,255,0.85)',
                      textDecoration: 'none',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className={`footer-social-icon ${glowClass}`}
                  >
                    {s.icon}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Link columns with category-specific colored accents */}
          {FOOTER_LINKS.map(group => (
            <div key={group.heading}>
              <p style={{
                fontSize: 12, fontWeight: 800, color: '#ffffff',
                textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 18,
                display: 'flex', alignItems: 'center', gap: 7,
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: '50%',
                  backgroundColor: group.color,
                  boxShadow: `0 0 10px ${group.color}, 0 0 4px ${group.color}`,
                }} />
                {group.heading}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {group.links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      <span className="footer-link-bullet">&rsaquo;</span>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Newsletter strip with animated rainbow border ────────────────── */}
        <div className="card-colorful-border" style={{
          marginTop: 64,
          padding: '30px 36px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 24, flexWrap: 'wrap',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          <div>
            <span className="glass-pill" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 10, fontWeight: 800, letterSpacing: '0.08em',
              textTransform: 'uppercase', padding: '3px 12px',
              color: '#00f0ff', border: '1px solid rgba(0,240,255,0.4)',
              boxShadow: '0 0 12px rgba(0,240,255,0.2)', marginBottom: 8,
            }}>
              ⚡ WEEKLY UPDATES
            </span>
            <p style={{ fontSize: 18, fontWeight: 800, color: '#ffffff', marginBottom: 4, fontFamily: 'var(--font-display)' }}>
              Stay Ahead With <span className="text-color-changing">Karya Saarthi</span>
            </p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)' }}>
              Exclusive thesis tips, tech hackathon invites, and student project discounts in your inbox.
            </p>
          </div>
          <FooterNewsletter />
        </div>

        {/* ── Bottom bar ────────────────────────────────────────── */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          marginTop: 48, padding: '28px 0 36px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 20, flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 650 }}>
            <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.85)' }}>
              <strong style={{ color: '#ffffff' }}>Karya Saarthi</strong> &mdash; A flagship brand of Karyanex Private Limited
            </p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
              <strong>CIN:</strong> U85500BR2026PTC085054 &nbsp;&middot;&nbsp; <strong>GSTIN:</strong> 10AAMCK8870B1ZN
            </p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              Karya Saarthi is the official registered trade name operated by Karyanex Private Limited, incorporated under the Indian Companies Act, 2013.
            </p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
              &copy; 2026 Karyanex Private Limited. All rights reserved. Made with ❤️ in India for the World.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {BADGES.map(b => (
              <span key={b} style={{
                fontSize: 10.5, fontWeight: 700, color: 'rgba(255,255,255,0.8)',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.12)', borderRadius: 'var(--radius-pill)',
                padding: '5px 12px', letterSpacing: '0.04em', whiteSpace: 'nowrap',
                boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
              }}>
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-main-grid {
          display: grid;
          grid-template-columns: 2.2fr 1fr 1fr 1fr 1fr 1fr;
          gap: 36px;
        }
        .footer-link {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          line-height: 1.3;
        }
        .footer-link-bullet {
          color: rgba(255, 255, 255, 0.3);
          font-size: 15px;
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .footer-link:hover {
          color: #ffffff;
          transform: translateX(4px);
        }
        .footer-link:hover .footer-link-bullet {
          color: #00f0ff;
          transform: translateX(2px);
        }
        .footer-contact-item:hover {
          color: #ffffff !important;
          transform: translateX(4px);
        }
        @media (max-width: 1200px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr 1fr 1fr; }
          .footer-brand-col { grid-column: span 2 !important; }
        }
        @media (max-width: 900px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr 1fr; }
          .footer-brand-col { grid-column: span 1 !important; }
        }
        @media (max-width: 680px) {
          .footer-main-grid { grid-template-columns: 1fr 1fr; gap: 28px; }
        }
        @media (max-width: 440px) {
          .footer-main-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  )
}

/* ── SVG Icons ─────────────────────────────────────────────────── */
function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  )
}
function YouTubeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-2-1.94C18.88 4 12 4 12 4s-6.88 0-8.54.48a2.78 2.78 0 0 0-2 1.94A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.46 19.5C5.12 20 12 20 12 20s6.88 0 8.54-.48a2.78 2.78 0 0 0 2-1.94A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="black"/>
    </svg>
  )
}
function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}
function TelegramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  )
}
