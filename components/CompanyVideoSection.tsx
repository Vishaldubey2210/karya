'use client'

import { useRef, useState, useEffect } from 'react'
import { UiIcon } from '@/components/UiIcon'

export default function CompanyVideoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  // IntersectionObserver: Lazy-play video ONLY when scrolled into viewport; pause when out of view
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (videoRef.current) {
              videoRef.current.muted = true
              videoRef.current
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => {
                  // Autoplay blocked without user interaction; fallback safely
                  setIsPlaying(false)
                })
            }
          } else {
            if (videoRef.current && !videoRef.current.paused) {
              videoRef.current.pause()
              setIsPlaying(false)
            }
          }
        })
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Company Overview Video"
      className="py-20 md:py-28 bg-slate-50/60 dark:bg-[#0B2545] border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden transition-colors duration-200"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-teal-50/40 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-3.5 py-1.5 rounded-full shadow-xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse" />
            Academic • Tech • Digital • Business
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
          >
            See the Karya Saarthi Workflow in Action
          </h2>
          <p
            className="text-base sm:text-lg mt-3 font-normal max-w-xl mx-auto leading-relaxed text-slate-600 dark:text-slate-300"
          >
            Discover how we guide your projects from concept to completion while providing structured learning sessions.
          </p>
        </div>

        {/* Clean, Centered Browser Window Frame (Framed Container) */}
        <div className="relative w-full max-w-5xl lg:max-w-6xl mx-auto px-2 sm:px-4">
          {/* Subtle backdrop ambient glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-1 bg-gradient-to-r from-teal-500/15 via-amber-400/10 to-teal-500/15 rounded-3xl blur-xl opacity-60 pointer-events-none -z-10"
          />

          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-xl overflow-hidden transition-all duration-300">
            {/* macOS Chrome Header Bar with Traffic Lights */}
            <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3 bg-slate-100/90 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] inline-block shadow-2xs cursor-pointer shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] inline-block shadow-2xs cursor-pointer shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] inline-block shadow-2xs cursor-pointer shrink-0" />
                <div className="hidden sm:flex items-center gap-1.5 ml-2.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 font-mono w-64 truncate">
                  <span className="text-emerald-600 text-xs"><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /></span>
                  <span>https://karyasaarthi.com/workflow</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 text-xs shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors text-[11px] sm:text-xs font-semibold cursor-pointer shadow-xs"
                >
                  {isPlaying ? 'Pause' : '▶Play'}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-teal-50 border border-teal-200/80 text-teal-800 hover:bg-teal-100 transition-colors text-[11px] sm:text-xs font-semibold cursor-pointer shadow-xs"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? 'Muted' : 'Sound'}
                </button>
              </div>
            </div>

            {/* Video Container (Aspect 16:9, clean framed video) */}
            <div className="relative aspect-video bg-slate-950 flex items-center justify-center group overflow-hidden w-full">
              <video
                ref={videoRef}
                src="/images/karyasaarthi_v2.mp4"
                preload="metadata"
                playsInline
                muted
                loop
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
                aria-label="Karya Saarthi Platform and Services Video Introduction"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            {/* Video Chapters / Topics */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="border-l-2 border-[#0B2545] pl-3">
                <span className="font-semibold text-slate-900 block">0:00 - Challenges</span>
                <span className="text-[11px] text-slate-500">Academic &amp; development bottlenecks</span>
              </div>
              <div className="border-l-2 border-[#0E9E83] pl-3">
                <span className="font-semibold text-slate-900 block">0:20 - Execution</span>
                <span className="text-[11px] text-slate-500">Domain-matched specialist teams</span>
              </div>
              <div className="border-l-2 border-teal-500 pl-3">
                <span className="font-semibold text-slate-900 block">0:50 - Walkthrough</span>
                <span className="text-[11px] text-slate-500">Mentorship &amp; code comprehension</span>
              </div>
              <div className="border-l-2 border-emerald-500 pl-3">
                <span className="font-semibold text-slate-900 block">1:15 - Outcomes</span>
                <span className="text-[11px] text-slate-500">Complete, verified deliverable handoff</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
