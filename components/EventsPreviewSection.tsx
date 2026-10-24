'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Event {
  id: number
  title: string
  type: string
  short_description: string
  event_date: string
  featured_image: string | null
  status: string
  prize_pool: string | null
  registration_fee: number
  max_participants: number | null
  is_online: boolean
  venue: string | null
  tags?: string[]
}

const TYPE_CONFIG: Record<string, { icon: string; color: string; bg: string; grad: string; border: string }> = {
  podcast:   { icon: '🎙️', color: '#a855f7', bg: 'rgba(168,85,247,0.15)', grad: 'from-purple-600 via-indigo-600 to-violet-800', border: 'rgba(168,85,247,0.4)' },
  hackathon: { icon: '💻', color: '#ff6b35', bg: 'rgba(255,107,53,0.15)', grad: 'from-orange-500 via-amber-600 to-red-600',    border: 'rgba(255,107,53,0.4)' },
  seminar:   { icon: '🎓', color: '#10b981', bg: 'rgba(16,185,129,0.15)', grad: 'from-emerald-500 via-teal-600 to-cyan-700',   border: 'rgba(16,185,129,0.4)' },
  webinar:   { icon: '🌐', color: '#00f0ff', bg: 'rgba(0,240,255,0.15)',  grad: 'from-cyan-500 via-blue-600 to-indigo-700',     border: 'rgba(0,240,255,0.4)' },
  workshop:  { icon: '🔧', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', grad: 'from-amber-500 via-orange-600 to-pink-600',   border: 'rgba(245,158,11,0.4)' },
  other:     { icon: '🎉', color: '#ec4899', bg: 'rgba(236,72,153,0.15)', grad: 'from-pink-500 via-rose-600 to-purple-700',    border: 'rgba(236,72,153,0.4)' },
}

const daysLeft = (iso: string) => Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)

export default function EventsPreviewSection() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/events?limit=3&status=upcoming')
      .then(r => r.json())
      .then((data: { events?: Event[] }) => {
        const nextEvents = Array.isArray(data.events) ? data.events : []
        setEvents(nextEvents.map(event => ({
          ...event,
          tags: Array.isArray(event.tags) ? event.tags : [],
        })))
      })
      .catch(() => setEvents([]))
      .finally(() => setLoading(false))
  }, [])

  if (!loading && events[0] === undefined) return null

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <section suppressHydrationWarning className="py-20 relative overflow-hidden" style={{ backgroundColor: 'var(--color-canvas)', borderTop: '1px solid var(--color-hairline-soft)' }}>
      {/* High-density cyber grid overlay */}
      <div
        className="bg-grid-cyber-dense"
        aria-hidden="true"
        suppressHydrationWarning
        style={{
          position: 'absolute', inset: 0, opacity: 0.45,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />

      {/* Aurora mesh orbs */}
      <div aria-hidden="true" suppressHydrationWarning style={{ position: 'absolute', top: '-10%', right: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.14) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div aria-hidden="true" suppressHydrationWarning style={{ position: 'absolute', bottom: '-10%', left: '5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="glass-pill" style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
              textTransform: 'uppercase', padding: '6px 16px',
              color: '#ff6b35', border: '1px solid rgba(255,107,53,0.35)',
              boxShadow: '0 2px 14px rgba(255,107,53,0.25)', marginBottom: 14,
            }}>
              <span className="radar-live-dot" style={{ backgroundColor: '#ff6b35', boxShadow: '0 0 0 0 rgba(255,107,53,0.7)' }} />
              📅 Events &amp; Programs
            </span>
            <Link href="/events" className="group block">
              <h2 className="text-3xl lg:text-5xl font-extrabold text-white font-heading group-hover:text-accent transition-colors">
                Upcoming <span className="text-gradient-hyperdrive">Events &amp; Programs</span> →
              </h2>
            </Link>
            <p className="text-slate-400 mt-2">Podcasts, hackathons, seminars — all in one place</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/podcasts" className="glass-pill px-4 py-2 rounded-xl text-xs font-bold border border-purple-500/30 text-purple-300 hover:bg-purple-600 hover:text-white transition-all">🎙️ Podcasts</Link>
            <Link href="/hackathons" className="glass-pill px-4 py-2 rounded-xl text-xs font-bold border border-orange-500/30 text-orange-400 hover:bg-orange-600 hover:text-white transition-all">💻 Hackathons</Link>
            <Link href="/events" className="glass-pill px-4 py-2 rounded-xl text-xs font-bold border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all">All Events →</Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-[380px] bg-[var(--color-surface-2)] rounded-2xl animate-pulse border border-[var(--color-hairline-soft)]" />
            ))
          ) : (
            events.map((event, i) => {
              const config = TYPE_CONFIG[event.type] || TYPE_CONFIG.other
              const isPast = event.status === 'completed' || event.status === 'cancelled'
              const days = daysLeft(event.event_date)
              const typeHref = event.type === 'podcast' ? '/podcasts' : event.type === 'hackathon' ? '/hackathons' : '/events'
              const tags = Array.isArray(event.tags) ? event.tags : []

              return (
                <motion.div key={event.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}
                  className="rounded-2xl overflow-hidden glass-card transition-all duration-300 group flex flex-col"
                  style={{
                    background: 'linear-gradient(145deg, rgba(22, 22, 30, 0.9) 0%, rgba(12, 12, 18, 0.95) 100%)',
                    border: `1px solid ${config.border}`,
                    boxShadow: `0 8px 30px -4px rgba(0, 0, 0, 0.5), 0 0 20px ${config.bg}`,
                  }}>

                  {/* Clickable header area */}
                  <Link href={`/events/${event.id}`} className="block">
                    <div className={`h-44 flex items-center justify-center relative overflow-hidden bg-gradient-to-br ${config.grad}`}>
                      <div className="absolute inset-0 opacity-15"
                        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '18px 18px' }} />
                      <span className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">{config.icon}</span>

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize bg-black/40 backdrop-blur-md text-white border border-white/20">
                          {config.icon} {event.type}
                        </span>
                        {event.status === 'live' && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-500 text-white animate-pulse">🔴 LIVE</span>
                        )}
                      </div>

                      <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                        {event.prize_pool && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-lg" style={{ background: '#FF6B35' }}>🏆 {event.prize_pool}</span>
                        )}
                        {event.registration_fee === 0 ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500 text-white shadow-lg">FREE</span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/40 backdrop-blur-md text-white border border-white/20">₹{event.registration_fee}</span>
                        )}
                      </div>

                      {!isPast && days > 0 && days <= 14 && (
                        <div className="absolute bottom-0 inset-x-0 text-center py-1.5 text-[10px] font-bold text-white bg-black/50 backdrop-blur-md">
                          ⏰ {days} {days === 1 ? 'day' : 'days'} left
                        </div>
                      )}
                    </div>
                  </Link>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2 text-xs text-slate-400">
                      <span>📅 {formatDate(event.event_date)}</span>
                      {event.is_online && !event.venue && <span className="text-green-400 ml-auto">🌐 Online</span>}
                      {event.venue && <span className="text-slate-400 ml-auto truncate max-w-[120px]">📍 {event.venue}</span>}
                    </div>

                    <Link href={`/events/${event.id}`}>
                      <h3 className="font-bold text-white text-base font-heading mb-2 line-clamp-2 group-hover:text-accent transition-colors cursor-pointer">
                        {event.title}
                      </h3>
                    </Link>
                    <p className="text-slate-400 text-sm mb-4 flex-1 line-clamp-2">{event.short_description}</p>

                    {tags[0] !== undefined && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {tags.slice(0, 3).map(t => (
                          <span key={t} className="px-2 py-0.5 rounded-full text-[10px] text-slate-300 border border-white/10" style={{ background: config.bg }}>#{t}</span>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-2 mt-auto">
                      <Link href={`/events/${event.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 shadow-lg"
                        style={{ backgroundColor: config.color }}>
                        {isPast ? 'View Details' : 'Register Now →'}
                      </Link>
                      <Link href={typeHref}
                        className="px-3 py-2.5 rounded-xl border-2 text-sm font-bold transition-all hover:bg-white/10"
                        style={{ borderColor: config.color, color: config.color }}
                        title={`More ${event.type}s`}>
                        More
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )
            })
          )}
        </div>
      </div>
    </section>
  )
}
