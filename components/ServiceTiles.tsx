'use client'

import Link from 'next/link'
import { useState } from 'react'

export interface ServiceTile {
  title: string
  color: string
  icon: string
  audience: string[]
  badge?: string
  subtitle?: string
  cardClass?: string
}

const DEFAULT_TILES: ServiceTile[] = [
  {
    title: 'Website & App Development',
    color: '#00d2ff',
    icon: '💻',
    audience: ['all', 'students', 'professionals', 'businesses'],
    badge: 'POPULAR ⚡',
    subtitle: 'Next.js • React • Full Stack • Native iOS/Android Apps',
    cardClass: 'card-cyber-cyan',
  },
  {
    title: 'Research Paper & Thesis Writing',
    color: '#10b981',
    icon: '📄',
    audience: ['all', 'students', 'professionals'],
    badge: 'TOP RATED 🌟',
    subtitle: 'IEEE • Scopus • Turnitin <5% • Fast Publication & Viva Prep',
    cardClass: 'card-cyber-emerald',
  },
  {
    title: 'Assignment Help & Handmade Projects',
    color: '#f59e0b',
    icon: '✍️',
    audience: ['all', 'students'],
    badge: 'EXPRESS ⚡',
    subtitle: 'Handmade Models • Code Submissions • On-Time Guaranteed',
    cardClass: 'card-cyber-amber',
  },
  {
    title: 'SEO & Digital Marketing',
    color: '#ff5577',
    icon: '📣',
    audience: ['all', 'businesses', 'professionals'],
    badge: 'HIGH ROI 📈',
    subtitle: 'Google #1 Ranking • Meta Ads • Organic Lead Generation',
    cardClass: 'card-cyber-fire',
  },
  {
    title: '3D Design & Video Editing',
    color: '#d946ef',
    icon: '🎨',
    audience: ['all', 'businesses', 'professionals'],
    badge: 'TRENDING 🎬',
    subtitle: 'Blender 3D • 4K Motion Graphics • VFX • Viral Content',
    cardClass: 'card-cyber-magenta',
  },
  {
    title: 'AI Integration & Automation',
    color: '#8b5cf6',
    icon: '🤖',
    audience: ['all', 'businesses', 'professionals'],
    badge: 'NEW AI 🚀',
    subtitle: 'Custom LLM Agents • Chatbots • Python Cloud Workflows',
    cardClass: 'card-cyber-violet',
  },
  {
    title: 'Government & Business Solutions',
    color: '#f97316',
    icon: '🏛️',
    audience: ['all', 'businesses', 'government'],
    badge: 'VERIFIED 🏛️',
    subtitle: 'MSME • GeM Tenders • Startup Pitch Decks • Compliance',
    cardClass: 'card-cyber-orange',
  },
  {
    title: 'Study Abroad & Visa Consulting',
    color: '#06b6d4',
    icon: '🌍',
    audience: ['all', 'students', 'professionals'],
    badge: 'GLOBAL 🌍',
    subtitle: 'SOP • LOR • Visa Filings • Top 100 Global Universities',
    cardClass: 'card-cyber-teal',
  },
]

const AUDIENCE_FILTERS = [
  { key: 'all',           label: 'All Services',        emoji: '🏷️' },
  { key: 'students',      label: 'For Students',        emoji: '🎓' },
  { key: 'professionals', label: 'For Professionals',   emoji: '👨‍💼' },
  { key: 'businesses',    label: 'For Businesses',      emoji: '🏢' },
  { key: 'government',    label: 'For Government',      emoji: '🏛️' },
]

const CYBER_CLASSES = [
  'card-cyber-cyan',
  'card-cyber-emerald',
  'card-cyber-amber',
  'card-cyber-fire',
  'card-cyber-magenta',
  'card-cyber-violet',
  'card-cyber-orange',
  'card-cyber-teal',
]

function CategoryCard({ tile, index }: { tile: ServiceTile; index: number }) {
  const [hovered, setHovered] = useState(false)
  const cardClassName = tile.cardClass || CYBER_CLASSES[index % CYBER_CLASSES.length]

  return (
    <Link
      href="/services"
      suppressHydrationWarning
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${cardClassName} shimmer-sweep`}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
        padding: '24px 16px 20px',
        borderRadius: 'var(--radius-xl)',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'translateY(-7px) scale(1.025)' : 'translateY(0) scale(1)',
        opacity: 0,
        animation: `tile-fade-in 0.5s var(--ease-out) ${index * 50}ms forwards`,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 220,
      }}
    >
      {/* Top Badge */}
      {tile.badge && (
        <span style={{
          fontSize: 9.5,
          fontWeight: 800,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          padding: '3px 10px',
          borderRadius: 999,
          backgroundColor: `${tile.color}22`,
          color: tile.color,
          border: `1px solid ${tile.color}50`,
          marginBottom: 14,
          boxShadow: `0 0 12px ${tile.color}30`,
        }}>
          {tile.badge}
        </span>
      )}

      {/* Glowing Icon Container */}
      <div style={{
        width: 58,
        height: 58,
        borderRadius: 'var(--radius-lg)',
        backgroundColor: `${tile.color}18`,
        border: `1.5px solid ${tile.color}60`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28,
        boxShadow: `0 0 20px ${tile.color}40`,
        marginBottom: 12,
        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s',
        transform: hovered ? 'scale(1.15) rotate(-3deg)' : 'scale(1)',
      }}>
        {tile.icon}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: 14,
        fontWeight: 800,
        color: '#ffffff',
        textAlign: 'center',
        lineHeight: 1.3,
        marginBottom: 6,
        fontFamily: 'var(--font-display)',
        textShadow: hovered ? `0 0 12px ${tile.color}` : 'none',
      }}>
        {tile.title}
      </h3>

      {/* Subtitle / Deliverables */}
      <p style={{
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.75)',
        textAlign: 'center',
        lineHeight: 1.45,
        marginBottom: 14,
        padding: '0 4px',
      }}>
        {tile.subtitle}
      </p>

      {/* Action Prompt with arrow */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 11.5,
        fontWeight: 700,
        color: tile.color,
        transition: 'gap 0.2s ease',
      }}>
        <span>Explore Solution</span>
        <span style={{ transition: 'transform 0.2s ease', transform: hovered ? 'translateX(4px)' : 'none' }}>&rarr;</span>
      </div>

      {/* Accent bottom glow line */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '15%',
        right: '15%',
        height: 2.5,
        borderRadius: 2,
        backgroundColor: tile.color,
        boxShadow: `0 0 14px ${tile.color}`,
        opacity: hovered ? 1 : 0.4,
        transition: 'opacity 0.25s ease',
      }} />
    </Link>
  )
}

interface ServiceTilesProps {
  tiles?: ServiceTile[]
}

export default function ServiceTiles({ tiles = DEFAULT_TILES }: ServiceTilesProps) {
  const [activeAudience, setActiveAudience] = useState('all')
  const baseTiles = tiles.length > 0 ? tiles : DEFAULT_TILES

  const allTiles = baseTiles.map((t, idx) => {
    const match = DEFAULT_TILES.find(d => d.title.toLowerCase().trim() === t.title.toLowerCase().trim()) || DEFAULT_TILES[idx % DEFAULT_TILES.length]
    return {
      ...match,
      ...t,
      cardClass: t.cardClass || match.cardClass || CYBER_CLASSES[idx % CYBER_CLASSES.length],
      badge: t.badge || match.badge,
      subtitle: t.subtitle || match.subtitle,
      color: t.color || match.color,
    }
  })

  const filtered = activeAudience === 'all'
    ? allTiles
    : allTiles.filter(t => t.audience.includes(activeAudience))

  return (
    <section className="tiles-section" suppressHydrationWarning style={{
      padding: 'var(--space-section) var(--space-xl)',
      backgroundColor: 'var(--color-canvas)',
      borderBottom: '1px solid var(--color-hairline-soft)',
      position: 'relative',
      overflowX: 'hidden',
    }}>
      {/* High-density cyber grid overlay */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute', inset: 0, opacity: 0.5,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />
      {/* Ambient glowing orbs */}
      <div aria-hidden="true" className="aurora-orb-cyan" style={{ top: '-10%', left: '10%', width: 450, height: 450, opacity: 0.6 }} suppressHydrationWarning />
      <div aria-hidden="true" className="aurora-orb-magenta" style={{ bottom: '-10%', right: '10%', width: 450, height: 450, opacity: 0.6 }} suppressHydrationWarning />

      <div style={{ maxWidth: 1199, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header with animated color-changing text */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span className="glass-pill badge-color-flow" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
            textTransform: 'uppercase', padding: '7px 18px',
            color: '#00d2ff',
            marginBottom: 16,
          }}>
            <span className="radar-live-dot" style={{ backgroundColor: '#00d2ff', boxShadow: '0 0 0 0 rgba(0,210,255,0.7)' }} />
            Worldwide Capabilities • 50+ Domains
          </span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(26px, 4vw, 46px)',
            fontWeight: 800,
            letterSpacing: '-1.5px',
          }}>
            Comprehensive <span className="text-gradient-hyperdrive">Services We Offer</span>
          </h2>
          <p style={{
            fontSize: 15, color: 'var(--color-ink-muted)', maxWidth: 560, margin: '10px auto 0', lineHeight: 1.6
          }}>
            From PhD thesis and IEEE research to full-stack web platforms and global SEO — we deliver to international academic and industry standards.
          </p>
        </div>

        {/* Audience Filter Tabs */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 8,
          flexWrap: 'wrap', marginBottom: 36,
        }}>
          {AUDIENCE_FILTERS.map(filter => (
            <button
              key={filter.key}
              suppressHydrationWarning
              onClick={() => setActiveAudience(filter.key)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '7px 16px', borderRadius: 'var(--radius-pill)',
                fontSize: 12, fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.16,1,0.3,1)',
                border: activeAudience === filter.key ? '1px solid rgba(0,240,255,0.7)' : '1px solid rgba(255,255,255,0.1)',
                background: activeAudience === filter.key
                  ? 'linear-gradient(90deg, #00c6ff, #0072ff)'
                  : 'rgba(255,255,255,0.04)',
                color: activeAudience === filter.key ? '#fff' : 'var(--color-ink-muted)',
                transform: activeAudience === filter.key ? 'scale(1.05)' : 'scale(1)',
                boxShadow: activeAudience === filter.key ? '0 4px 20px rgba(0,198,255,0.45)' : 'none',
              }}
            >
              <span style={{ fontSize: 15 }}>{filter.emoji}</span>
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tile grid */}
        {filtered.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(filtered.length, 4)}, 1fr)`,
            gap: 16,
          }} className="tiles-grid">
            {filtered.map((tile, i) => (
              <CategoryCard key={tile.title} tile={tile} index={i} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--color-ink-muted)', fontSize: 14 }}>
            No services found for this category.
          </div>
        )}

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 44 }}>
          <Link href="/services" className="btn-cyber-laser" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '14px 36px',
            borderRadius: 'var(--radius-pill)',
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.02em',
          }}>
            Explore All 50+ Global Solutions &rarr;
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes tile-fade-in {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .tiles-grid {
          grid-template-columns: repeat(4, 1fr) !important;
        }
        @media (max-width: 1024px) { .tiles-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px)  {
          .tiles-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
          .tiles-section { padding-left: 16px !important; padding-right: 16px !important; }
        }
        @media (max-width: 480px) {
          .tiles-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 8px !important; }
          .tiles-grid a { padding: 18px 10px !important; }
          .tiles-grid a span { font-size: 11px !important; }
        }
      `}</style>
    </section>
  )
}
