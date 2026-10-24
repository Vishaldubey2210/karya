'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

export interface HeroStat {
  value: string
  label: string
}

const DEFAULT_HERO_STATS: HeroStat[] = [
  { value: '500+',  label: 'Projects Completed' },
  { value: '2000+', label: 'Happy Clients' },
  { value: '98%',   label: 'Satisfaction Rate' },
  { value: '5★',    label: 'Average Rating' },
]

interface HeroSectionProps {
  heroStats?: HeroStat[]
}

export default function HeroSection({ heroStats = DEFAULT_HERO_STATS }: HeroSectionProps) {
  const stats = heroStats.length > 0 ? heroStats : DEFAULT_HERO_STATS
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      el.style.setProperty('--gx', `${x}%`)
      el.style.setProperty('--gy', `${y}%`)
    }
    el.addEventListener('mousemove', onMouseMove)
    return () => el.removeEventListener('mousemove', onMouseMove)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — Your Trusted Partner"
      className="hero-section"
      suppressHydrationWarning
      style={{
        backgroundColor: 'var(--color-canvas)',
        paddingTop: 'calc(56px + var(--ticker-h, 0px) + 80px)',
        paddingBottom: 'var(--space-section)',
        paddingLeft: 'var(--space-xl)',
        paddingRight: 'var(--space-xl)',
        position: 'relative',
        overflow: 'hidden',
        '--gx': '50%',
        '--gy': '50%',
      } as React.CSSProperties}
    >
      {/* Multi-Layered High-Tech Cyber Dense Grid & Matrix Crosshairs */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.7,
          maskImage: 'radial-gradient(ellipse 85% 70% at 50% 35%, black 25%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 50% 35%, black 25%, transparent 90%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        className="bg-grid-cyber-dots-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.6,
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 80%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        className="matrix-crosshair-pattern"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.35,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Multi-Color Aurora Ambient Glow Mesh (Using pure CSS classes, zero hydration mismatch) */}
      <div aria-hidden="true" className="aurora-orb-magenta aurora-hero-orb-1" suppressHydrationWarning />
      <div aria-hidden="true" className="aurora-orb-cyan aurora-hero-orb-2" suppressHydrationWarning />
      <div aria-hidden="true" className="aurora-orb-gold aurora-hero-orb-3" suppressHydrationWarning />
      <div aria-hidden="true" className="aurora-orb-emerald aurora-hero-orb-4" suppressHydrationWarning />

      {/* Interactive mouse-follow radial glow */}
      <div
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(650px circle at var(--gx) var(--gy), rgba(0,210,255,0.08) 0%, rgba(236,72,153,0.04) 40%, transparent 70%)',
          pointerEvents: 'none',
          transition: 'background 0.1s',
          zIndex: 0,
        }}
      />

      <div style={{ maxWidth: 1199, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">

          {/* ── Left: Text ─────────────────────────────────── */}
          <div className="hero-left">

            {/* Eyebrow chip with vivid rainbow gradient border & live radar */}
            <div className="hero-reveal" style={{ marginBottom: 'var(--space-md)' }}>
              <span className="glass-pill badge-color-flow" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.04em',
                padding: '8px 18px',
              }}>
                <span className="radar-live-dot" style={{ backgroundColor: '#00f0ff', boxShadow: '0 0 0 0 rgba(0, 240, 255, 0.7)' }} />
                <span className="text-color-changing">Global Project &amp; Academic Solutions</span>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>•</span>
                <span className="text-electric-cyan">Worldwide 24/7 Delivery</span>
              </span>
            </div>

            {/* Headline with animated color-changing text */}
            <h1
              className="text-display-xxl hero-headline hero-reveal"
              style={{
                color: 'var(--color-ink)',
                marginBottom: 'var(--space-sm)',
                fontFamily: 'var(--font-sora, "Sora", sans-serif)',
                fontWeight: 800,
              }}
            >
              Your Global Trusted<br />
              <span className="text-gradient-hyperdrive" style={{ display: 'inline-block' }}>Academic &amp; Project</span><br />
              <span className="text-color-changing-fire" style={{ display: 'inline-block' }}>Execution Companion</span>
            </h1>

            {/* Tagline with color shifting animation */}
            <p
              className="hero-reveal"
              style={{
                fontSize: 'var(--text-body-lg-size)',
                fontWeight: 700,
                fontFamily: 'var(--font-sora, "Sora", sans-serif)',
                marginBottom: 'var(--space-sm)',
              }}
            >
              <span className="text-color-changing-cyan" style={{ fontStyle: 'italic', fontSize: '1.08em' }}>
                &ldquo;Hum Hai Aapke Saathi — We Deliver Quality &amp; Teach You Every Step&rdquo;
              </span>
            </p>

            {/* Subheadline with international authority */}
            <p
              className="text-body-lg hero-reveal"
              style={{
                color: 'rgba(255,255,255,0.78)',
                maxWidth: 540,
                marginBottom: 'var(--space-md)',
                lineHeight: 1.65,
                fontSize: 15,
              }}
            >
              Empowering students, researchers, and enterprises across 25+ countries worldwide. From Master’s &amp; PhD thesis, research papers, and web development to AI automation and digital marketing — get 100% original, verified work with dedicated 1-on-1 teaching sessions.
            </p>

            {/* Global Country Flags Strip */}
            <div className="hero-reveal" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 'var(--space-lg)' }}>
              {[
                { flag: '🇺🇸', name: 'USA' },
                { flag: '🇬🇧', name: 'UK' },
                { flag: '🇦🇺', name: 'Australia' },
                { flag: '🇨🇦', name: 'Canada' },
                { flag: '🇦🇪', name: 'UAE' },
                { flag: '🇩🇪', name: 'Germany' },
                { flag: '🇸🇬', name: 'Singapore' },
                { flag: '🇮🇳', name: 'India' },
              ].map(c => (
                <span key={c.name} className="global-flag-pill">
                  <span>{c.flag}</span>
                  <span>{c.name}</span>
                </span>
              ))}
            </div>

            {/* CTA row */}
            <div
              className="hero-reveal hero-cta-row"
              style={{
                display: 'flex', gap: 'var(--space-sm)',
                flexWrap: 'wrap', alignItems: 'center',
                marginBottom: 'var(--space-xl)',
              }}
            >
              <Link
                href="/contact"
                className="btn-cyber-laser shimmer-sweep"
                style={{
                  minWidth: 180,
                  fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                  fontWeight: 800,
                }}
              >
                Get Free Quote Now →
              </Link>
              <a
                href="https://wa.me/918595025753"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary glass-card"
                style={{
                  minWidth: 160,
                  fontFamily: 'var(--font-inter, "Inter", sans-serif)',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  borderColor: 'rgba(34, 197, 94, 0.45)',
                  boxShadow: '0 0 20px rgba(34, 197, 94, 0.25)',
                  textDecoration: 'none',
                }}
              >
                💬 WhatsApp Us
              </a>
            </div>

            {/* Social Proof */}
            <div className="hero-reveal" style={{ marginBottom: 'var(--space-lg)', animationDelay: '210ms' }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-ink-muted)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ color: '#fbbf24', textShadow: '0 0 10px rgba(251,191,36,0.8)', fontSize: 16 }}>★★★★★</span>
                <span>Rated <strong style={{ color: '#fff' }}>4.9/5.0</strong> by 2000+ Clients from <span className="text-color-changing" style={{ fontWeight: 800 }}>Harvard, Oxford, IITs, DU &amp; Global Universities</span></span>
              </p>
            </div>

            {/* Stats row — Colorful Glass Cards */}
            <div
              className="hero-stats-grid hero-reveal"
              style={{
                paddingTop: 'var(--space-md)',
                borderTop: '1px solid var(--color-hairline-soft)',
                animationDelay: '240ms',
              }}
            >
              {[
                { value: '500+', label: 'Projects Delivered', colorClass: 'text-electric-cyan', border: 'rgba(0, 240, 255, 0.4)', glow: 'rgba(0, 240, 255, 0.2)' },
                { value: '25+', label: 'Countries Served', colorClass: 'text-vivid-pink', border: 'rgba(236, 72, 153, 0.4)', glow: 'rgba(236, 72, 153, 0.2)' },
                { value: '98%', label: 'Satisfaction Rate', colorClass: 'text-cyber-green', border: 'rgba(16, 185, 129, 0.4)', glow: 'rgba(16, 185, 129, 0.2)' },
                { value: '24/7', label: 'Global Mentorship', colorClass: 'text-gold-fire', border: 'rgba(245, 158, 11, 0.4)', glow: 'rgba(245, 158, 11, 0.2)' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="glass-card shimmer-sweep"
                  style={{
                    padding: '14px 14px',
                    borderRadius: 'var(--radius-lg)',
                    border: `1px solid ${s.border}`,
                    boxShadow: `0 0 22px ${s.glow}`,
                  }}
                >
                  <p className={`text-display-md ${s.colorClass}`} style={{ marginBottom: 4, fontWeight: 800 }}>{s.value}</p>
                  <p className="text-caption" style={{ color: 'var(--color-ink-muted)', fontWeight: 600 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Video ────────────────────────────────── */}
          <div className="hero-right hero-reveal" style={{ animationDelay: '100ms' }}>

            {/* Ambient glow behind the card */}
            <div aria-hidden="true" style={{
              position: 'absolute',
              inset: -40,
              background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(106,76,245,0.18) 0%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 0,
            }} />

            {/* Video card with rotating border beam */}
            <div className="border-beam-card hero-video-card" style={{ position: 'relative', zIndex: 1, padding: '1px' }}>
              <div className="border-beam-inner">
                {/* Browser chrome bar */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '10px 16px',
                  borderBottom: '1px solid var(--color-hairline)',
                  backgroundColor: 'var(--color-surface-2)',
                }}>
                  {['#ff5f57','#ffbd2e','#28ca41'].map(c => (
                    <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: c, flexShrink: 0 }} />
                  ))}
                  <div style={{
                    flex: 1, height: 24, backgroundColor: 'var(--color-surface-1)',
                    borderRadius: 'var(--radius-pill)', marginLeft: 8,
                    display: 'flex', alignItems: 'center', paddingLeft: 12, maxWidth: 280,
                  }}>
                    <span style={{ fontSize: 11, color: 'var(--color-ink-muted)' }}>karyasaarthi.com</span>
                  </div>
                </div>

                {/* Video */}
                <div style={{
                  backgroundColor: '#000',
                  overflow: 'hidden',
                  lineHeight: 0,
                  /* Reserve exact space so CLS is 0 — matches video maxHeight */
                  aspectRatio: '16/9',
                  maxHeight: 380,
                }}>
                  <video
                    src="/images/karyasaarthi.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label="Karya Saarthi platform demo"
                    style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
                    onError={(e) => {
                      const el = e.currentTarget as HTMLVideoElement
                      el.style.opacity = '0'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Floating "Project delivered" badge with emerald/gold aura */}
            <div
              className="float-element glass-card"
              style={{
                position: 'absolute',
                bottom: -16, left: -16,
                borderRadius: 'var(--radius-xl)',
                padding: '12px 18px',
                zIndex: 2,
                display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 0 25px rgba(16, 185, 129, 0.35), 0 12px 30px rgba(0,0,0,0.7)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
              }}>🤝</div>
              <div>
                <p className="text-cyber-green" style={{ fontSize: 13, fontWeight: 800, letterSpacing: '-0.3px', margin: 0 }}>Your Saarthi</p>
                <p className="text-gold-fire" style={{ fontSize: 11, margin: 0, fontWeight: 700 }}>★ Verified Partner</p>
              </div>
            </div>

            {/* Top-right "Live" badge with vivid cyan glow */}
            <div
              className="float-element-delayed glass-card"
              style={{
                position: 'absolute', top: -14, right: -12, zIndex: 2,
                borderRadius: 'var(--radius-xl)',
                padding: '8px 16px',
                display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: '0 0 25px rgba(0,210,255,0.4), 0 8px 24px rgba(0,0,0,0.6)',
                border: '1px solid rgba(0,210,255,0.45)',
              }}
            >
              <span className="radar-live-dot" style={{ backgroundColor: '#00d2ff', boxShadow: '0 0 0 0 rgba(0,210,255,0.7)' }} />
              <span className="text-electric-cyan" style={{ fontSize: 12, fontWeight: 800, letterSpacing: '-0.2px' }}>24/7 Live Support</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes hero-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-badge-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes live-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.3); }
        }

        /* Content is VISIBLE immediately — animation is progressive enhancement only */
        .hero-reveal { opacity: 1; }

        /* Apply animation only when user has no motion preference */
        /* fill-mode: forwards (NOT both) so elements stay visible during delay */
        @media (prefers-reduced-motion: no-preference) {
          .hero-reveal {
            animation: hero-fade-up 0.4s var(--ease-out) forwards;
          }
        }

        .hero-video-card {
          border-radius: var(--radius-xl);
          border: 1px solid var(--color-hairline-soft);
          overflow: hidden;
          box-shadow: 0 0 0 1px var(--color-hairline-soft), 0 32px 80px rgba(0,0,0,0.6);
          transition: box-shadow 0.3s;
        }
        .hero-video-card:hover {
          box-shadow: 0 0 0 1px rgba(0,153,255,0.2), 0 32px 80px rgba(0,0,0,0.7), 0 0 40px rgba(0,153,255,0.08);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .hero-right { position: relative; }
        .hero-headline { font-family: var(--font-display); }
        .hero-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        @media (max-width: 1024px) { .hero-grid { gap: 48px; } }
        @media (max-width: 810px) {
          .hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .hero-right { order: -1; max-width: 480px; margin: 0 auto; width: 100%; }
          .hero-headline {
            font-size: clamp(32px, 8vw, 56px) !important;
            line-height: 1.1 !important;
            letter-spacing: -1.5px !important;
            word-break: break-word;
          }
          .hero-stats-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
        }
        @media (max-width: 480px) {
          .hero-section {
            padding-left: 16px !important;
            padding-right: 16px !important;
            padding-top: calc(56px + 32px) !important;
          }
          /* Hide the video column completely on small phones — text only */
          .hero-right { display: none !important; }
          .hero-grid { grid-template-columns: 1fr !important; gap: 0 !important; }
          .hero-headline {
            font-size: clamp(30px, 9vw, 44px) !important;
            line-height: 1.15 !important;
            letter-spacing: -0.8px !important;
          }
          .hero-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 10px !important;
          }
          .hero-cta-row .btn-primary,
          .hero-cta-row .btn-secondary {
            width: 100% !important;
            min-width: unset !important;
            justify-content: center !important;
          }
          .hero-stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
        }
      `}</style>
    </section>
  )
}
