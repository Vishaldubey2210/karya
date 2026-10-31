'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

interface PodcastEvent {
  id: number
  title: string
  short_description: string
  event_date: string
  registration_fee: number
  status: string
  tags: string[]
  meeting_link: string | null
  guest_name: string | null
  audio_url: string | null
}

const STATUS_CFG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  upcoming:  { label: 'Upcoming',  color: '#0B2545', bg: '#EFF6FF', border: '#BFDBFE' },
  live:      { label: '🔴 Live Now', color: '#DC2626', bg: '#FEE2E2', border: '#FECACA' },
  completed: { label: 'Completed', color: '#475569', bg: '#F1F5F9', border: '#E2E8F0' },
}

function daysLeft(iso: string) {
  return Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)
}

function CountdownBadge({ date }: { date: string }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const calc = () => {
      const diff = new Date(date).getTime() - Date.now()
      if (diff <= 0) return setTime({ d: 0, h: 0, m: 0, s: 0 })
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [date])

  const dl = daysLeft(date)
  if (dl > 30) return null
  if (dl <= 0) return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-600 text-white animate-pulse shadow-2xs">🔴 Today!</span>
  )
  if (dl > 1) return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs">⏱ {dl}d left</span>
  )
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 tabular-nums shadow-2xs">
      ⏰ {String(time.h).padStart(2,'0')}:{String(time.m).padStart(2,'0')}:{String(time.s).padStart(2,'0')}
    </span>
  )
}

function SoundWave({ active = true, color = '#0E9E83' }: { active?: boolean; color?: string }) {
  return (
    <div className="flex items-end gap-[3px]" style={{ height: 32 }}>
      {[4, 7, 12, 18, 14, 10, 16, 8, 13, 6, 15, 11, 9, 17, 7].map((h, i) => (
        <motion.div
          key={i}
          className="w-[3px] rounded-full"
          style={{ background: color, height: h, opacity: active ? 1 : 0.3 }}
          animate={active ? { height: [h, h * 1.8, h * 0.5, h * 1.4, h] } : {}}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.07, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function PodcastsClient({ initialPodcasts }: { initialPodcasts: PodcastEvent[] }) {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'completed'>('all')
  const [search, setSearch] = useState('')
  const [playingId, setPlayingId] = useState<number | null>(null)

  const filtered = useMemo(() => {
    return initialPodcasts.filter(ep => {
      if (filter !== 'all' && ep.status !== filter) return false
      if (search && !ep.title.toLowerCase().includes(search.toLowerCase()) &&
          !ep.short_description?.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [initialPodcasts, filter, search])

  const featured = useMemo(() =>
    initialPodcasts.find(ep => ep.status === 'live') || initialPodcasts.find(ep => ep.status === 'upcoming') || initialPodcasts[0],
    [initialPodcasts]
  )
  const liveCount = useMemo(() => initialPodcasts.filter(ep => ep.status === 'live').length, [initialPodcasts])
  const upcomingCount = useMemo(() => initialPodcasts.filter(ep => ep.status === 'upcoming').length, [initialPodcasts])
  const totalEpisodes = initialPodcasts.length

  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ backgroundColor: '#ffffff', color: '#0f172a' }}>

      {/* ── 1. Hero Section (Light Theme) ── */}
      <section className="relative overflow-hidden pt-44 sm:pt-48 md:pt-52 lg:pt-56 pb-16 lg:pb-20 border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-slate-100/40 to-white">
        {/* Soft decorative background accents */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-teal-50/70 rounded-full blur-3xl pointer-events-none -z-10"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-amber-50/60 rounded-full blur-3xl pointer-events-none -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="flex-1 text-center lg:text-left">
              {/* Badge */}
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 border border-teal-200 text-teal-900 shadow-2xs mb-5">
                <span className="w-2 h-2 rounded-full bg-[#0E9E83] animate-pulse" />
                🎙️ Karya Saarthi Podcasts
              </span>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-4 leading-[1.1]" style={{ color: '#0f172a' }}>
                Listen, Learn<br />& <span className="text-[#0E9E83]">Grow</span>
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-base sm:text-lg max-w-xl mb-8 leading-relaxed font-normal" style={{ color: '#475569' }}>
                Expert conversations, industry insights, and inspiring stories — curated by Karya Saarthi for ambitious students, researchers, and engineering teams.
              </p>

              {/* Stats badges */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                {[
                  { n: totalEpisodes, label: 'Total Episodes' },
                  { n: upcomingCount, label: 'Upcoming' },
                  { n: liveCount, label: 'Live Now' },
                ].map(s => (
                  <div key={s.label} className="bg-white border border-slate-200 rounded-2xl px-5 py-3 shadow-2xs text-center min-w-[110px]">
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{s.n}</p>
                    <p className="text-slate-500 text-xs font-medium mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Live soundwave status */}
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <SoundWave active={liveCount > 0} color="#0E9E83" />
                <span className="text-teal-900 text-xs font-semibold bg-teal-50 px-3 py-1 rounded-full border border-teal-200/80">
                  {liveCount > 0 ? '🔴 Live right now!' : 'Stay tuned for upcoming live sessions'}
                </span>
              </div>
            </motion.div>

            {/* Featured Episode Card */}
            {featured && (
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                className="w-full lg:w-[420px] rounded-3xl p-6 sm:p-7 bg-white border border-teal-200/90 shadow-xl shadow-teal-950/5 relative overflow-hidden text-left">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  {featured.status === 'live' ? (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-red-600 text-white animate-pulse shadow-xs">🔴 LIVE NOW</span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-amber-50 border border-amber-200 text-amber-900 shadow-2xs">⭐ Featured Episode</span>
                  )}
                  {featured.registration_fee === 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 border border-teal-200 text-teal-800">100% Free</span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-lg sm:text-xl mb-2 line-clamp-2 leading-snug" style={{ color: '#0f172a' }}>
                  {featured.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mb-4 line-clamp-3 leading-relaxed" style={{ color: '#475569' }}>
                  {featured.short_description}
                </p>

                <p className="text-[#0E9E83] text-xs font-bold mb-5 flex items-center gap-1.5">
                  <span>📅</span>
                  <span>{new Date(featured.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </p>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">Audio Preview</span>
                  <SoundWave active={featured.status === 'live'} color="#0E9E83" />
                </div>

                <div className="flex items-center gap-3">
                  {featured.meeting_link && (
                    <a
                      href={featured.meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#0E9E83] hover:bg-[#0B826B] shadow-xs transition-colors cursor-pointer"
                    >
                      <span>🎧</span>
                      <span>{featured.status === 'live' ? 'Join Live' : 'Listen Now'}</span>
                    </a>
                  )}
                  <Link
                    href={`/events/${featured.id}`}
                    className="py-2.5 px-4 rounded-xl text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Content & Search Section ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search Box */}
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search episodes, guests, topics..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0E9E83] focus:ring-2 focus:ring-[#0E9E83]/15 shadow-2xs transition-all"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base">🔍</span>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 flex-wrap items-center">
            {(['all', 'upcoming', 'live', 'completed'] as const).map(s => {
              const cfg = s === 'all' ? { label: 'All Episodes' }
                : s === 'live' ? { label: '🔴 Live' }
                : s === 'upcoming' ? { label: 'Upcoming' }
                : { label: 'Completed' }
              const isActive = filter === s
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B2545] text-white shadow-xs border border-[#0B2545]'
                      : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  {cfg.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <p className="text-slate-500 text-xs font-semibold mb-6">
          Showing {filtered.length} episode{filtered.length !== 1 ? 's' : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 border border-slate-200 rounded-3xl p-8 max-w-lg mx-auto">
            <span className="text-5xl block mb-3">🎙️</span>
            <p className="text-slate-900 text-lg font-bold mb-1">No episodes found</p>
            <p className="text-slate-500 text-sm mb-6">Try adjusting your search query or switching filters.</p>
            <button
              type="button"
              onClick={() => { setFilter('all'); setSearch('') }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0B2545] hover:bg-[#13315C] shadow-xs cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filtered.map((ep, i) => {
                const sc = STATUS_CFG[ep.status] || STATUS_CFG.upcoming
                const isLive = ep.status === 'live'
                const isUpcoming = ep.status === 'upcoming'
                const isPlaying = playingId === ep.id

                return (
                  <motion.div
                    key={ep.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#0E9E83]/60 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden text-left"
                  >
                    {/* Header Thumbnail Graphic */}
                    <div className="relative h-44 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#0A1F38]">
                      {/* Subtle pattern overlay */}
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '18px 18px' }}
                      />

                      {/* Play/Pause Button Overlay on Hover */}
                      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} bg-black/35 backdrop-blur-[2px]`}>
                        <button
                          type="button"
                          onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer transition-transform hover:scale-110 bg-[#0E9E83] hover:bg-[#0B826B] text-white"
                          aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
                        >
                          {isPlaying ? (
                            <span className="text-white text-base">⏸</span>
                          ) : (
                            <span className="text-white text-lg ml-0.5">▶</span>
                          )}
                        </button>
                      </div>

                      {/* Animated SoundWave on Header */}
                      <div className={`transition-opacity ${isPlaying || isLive ? 'opacity-100' : 'opacity-80 group-hover:opacity-0'}`}>
                        <SoundWave active={isPlaying || isLive} color={isLive ? '#FCA5A5' : '#14B8A6'} />
                      </div>

                      {/* Status Badges top-left */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-bold shadow-2xs"
                          style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}
                        >
                          {sc.label}
                        </span>
                      </div>

                      {/* Top-right Badges */}
                      <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                        {ep.registration_fee === 0 && (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0E9E83] text-white shadow-2xs">
                            FREE
                          </span>
                        )}
                        {isUpcoming && <CountdownBadge date={ep.event_date} />}
                      </div>

                      {/* Episode code tag bottom-left */}
                      {ep.title.match(/^EP\d+/i) && (
                        <div className="absolute bottom-2.5 left-3 text-white/50 text-[11px] font-mono font-bold tracking-wider">
                          {ep.title.match(/^(EP\d+)/i)?.[1]}
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[#0E9E83] text-xs font-bold mb-1.5 flex items-center gap-1">
                        <span>📅</span>
                        <span>{new Date(ep.event_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </p>

                      <h3
                        className="font-bold text-slate-900 text-base font-heading mb-2 line-clamp-2 group-hover:text-[#0B2545] transition-colors flex-1"
                        style={{ color: '#0f172a' }}
                      >
                        {ep.title}
                      </h3>

                      {ep.guest_name && (
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200 text-[#0E9E83] flex items-center justify-center text-[10px] font-bold shrink-0">
                            {ep.guest_name.charAt(0)}
                          </span>
                          <span className="text-slate-700 text-xs font-semibold truncate">{ep.guest_name}</span>
                        </div>
                      )}

                      <p className="text-slate-600 text-xs sm:text-sm mb-4 line-clamp-2 leading-relaxed" style={{ color: '#475569' }}>
                        {ep.short_description}
                      </p>

                      {ep.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {ep.tags.slice(0, 3).map(t => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Audio Player if playing */}
                      {isPlaying && ep.audio_url && (
                        <div className="mt-auto mb-4">
                          <audio controls autoPlay src={ep.audio_url} className="w-full h-10 rounded-lg shadow-inner bg-slate-100" />
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-slate-100">
                        {ep.meeting_link && !ep.audio_url ? (
                          <a
                            href={ep.meeting_link}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0E9E83] hover:bg-[#0B826B] shadow-xs transition-colors cursor-pointer"
                          >
                            <span>🎧</span>
                            <span>{isLive ? 'Join Live' : 'Listen'}</span>
                          </a>
                        ) : ep.audio_url ? (
                          <button
                            type="button"
                            onClick={() => setPlayingId(isPlaying ? null : ep.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer shadow-xs ${
                              isPlaying ? 'bg-red-600 hover:bg-red-700' : 'bg-[#0E9E83] hover:bg-[#0B826B]'
                            }`}
                          >
                            {isPlaying ? '⏸ Stop' : '▶ Play Episode'}
                          </button>
                        ) : (
                          <Link
                            href={`/events/${ep.id}`}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0B2545] hover:bg-[#13315C] transition-colors"
                          >
                            View Episode
                          </Link>
                        )}
                        <Link
                          href={`/events/${ep.id}`}
                          className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        >
                          Info
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── 3. Subscribe Newsletter Banner (Light Theme) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#0A1F38] text-white border border-[#0E9E83]/30 shadow-xl"
        >
          {/* Subtle glow */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full blur-3xl opacity-20 bg-[#0E9E83]"
          />
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <SoundWave active color="#0E9E83" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading mb-3 tracking-tight">
              🔔 Never Miss an Episode
            </h2>
            <p className="text-white/70 mb-7 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
              Subscribe to receive instant notifications about new podcast releases, upcoming live defense workshops, and executive interviews.
            </p>
            <Link
              href="/#newsletter"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white text-sm bg-[#0E9E83] hover:bg-[#0B826B] shadow-lg transition-all"
            >
              Subscribe Now →
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
