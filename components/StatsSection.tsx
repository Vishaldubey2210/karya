'use client'

import { useEffect, useRef, useState } from 'react'

export interface StatItem {
  icon: string
  value: number
  suffix: string
  label: string
}

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref     = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current; if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start: number
        const step = (ts: number) => {
          if (!start) start = ts
          const progress = Math.min((ts - start) / 2000, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplay(Math.floor(eased * target))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} suppressHydrationWarning>{display}{suffix}</span>
}

const DEFAULT_STATS: StatItem[] = [
  { icon: '🏆', value: 500,  suffix: '+', label: 'Projects Completed' },
  { icon: '⭐', value: 98,   suffix: '%', label: 'Client Satisfaction' },
  { icon: '👥', value: 2000, suffix: '+', label: 'Happy Clients'      },
  { icon: '🎓', value: 50,   suffix: '+', label: 'Service Categories'  },
]

interface StatsSectionProps {
  stats?: StatItem[]
}

export default function StatsSection({ stats = DEFAULT_STATS }: StatsSectionProps) {
  const displayStats = stats.length > 0 ? stats : DEFAULT_STATS

  return (
    <section
      className="stats-section"
      style={{
        backgroundColor: 'var(--color-surface-1)',
        borderTop: '1px solid var(--color-hairline-soft)',
        borderBottom: '1px solid var(--color-hairline-soft)',
        padding: 'var(--space-section) var(--space-xl)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Cyber Dense Grid */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black 20%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* Glow orb */}
      <div aria-hidden="true" suppressHydrationWarning style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 350, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,153,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1199, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <span className="glass-pill badge-color-flow" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', padding: '6px 16px',
            color: '#ffb703',
            marginBottom: 16,
          }}>
            <span className="radar-live-dot" style={{ backgroundColor: '#ffb703', boxShadow: '0 0 0 0 rgba(255,183,3,0.7)' }} />
            Worldwide Track Record
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 800, color: 'var(--color-ink)', letterSpacing: '-1.5px', marginBottom: 12 }}>
            Numbers That <span className="text-gradient-supernova">Speak for Themselves</span>
          </h2>
          <p style={{ fontSize: 'var(--text-body-size)', color: 'var(--color-ink-muted)', maxWidth: 480, margin: '0 auto' }}>
            Our verified global community of satisfied students, researchers &amp; enterprise clients across 25+ countries.
          </p>
        </div>

        {/* Stats grid — Vivid Color Theme */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, width: '100%' }} className="stats-section-grid">
          {displayStats.map((s, idx) => {
            const cardGrads = ['text-electric-cyan', 'text-cyber-green', 'text-vivid-pink', 'text-gold-fire']
            const cardBorders = ['rgba(0, 210, 255, 0.35)', 'rgba(16, 185, 129, 0.35)', 'rgba(236, 72, 153, 0.35)', 'rgba(245, 158, 11, 0.35)']
            const cardGlows = ['0 0 25px rgba(0, 210, 255, 0.18)', '0 0 25px rgba(16, 185, 129, 0.18)', '0 0 25px rgba(236, 72, 153, 0.18)', '0 0 25px rgba(245, 158, 11, 0.18)']

            return (
              <div
                key={s.label}
                style={{
                  textAlign: 'center',
                  padding: '32px 20px',
                  borderRadius: 'var(--radius-xl)',
                  border: `1px solid ${cardBorders[idx % 4]}`,
                  boxShadow: cardGlows[idx % 4],
                }}
                className="stat-card-item glass-card shimmer-sweep hover-icon-pop"
              >
                <div style={{ fontSize: 36, marginBottom: 12, transition: 'transform 0.25s ease' }}>{s.icon}</div>
                <div className={`stat-value ${cardGrads[idx % 4]}`} style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-2px', lineHeight: 1 }}>
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div style={{ color: 'var(--color-ink-muted)', fontSize: 13, marginTop: 10, fontWeight: 600 }}>{s.label}</div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        .stats-section-grid { grid-template-columns: repeat(4, 1fr); }
        .stat-card-item:hover { border-color: rgba(0,153,255,0.3); transform: translateY(-3px); }
        .stat-card-item { min-width: 0; overflow: hidden; }
        @media (max-width: 900px) {
          .stats-section-grid { grid-template-columns: repeat(2, 1fr); gap: 12px !important; }
          .stats-section { padding-left: 16px !important; padding-right: 16px !important; }
        }
        @media (max-width: 400px) {
          .stats-section-grid { grid-template-columns: repeat(2, 1fr); gap: 10px !important; }
          .stat-card-item { padding: 20px 12px !important; }
          .stat-value { font-size: 28px !important; }
        }
      `}</style>
    </section>
  )
}
