'use client'

import { useRef, useState } from 'react'

export default function CompanyVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <section
      aria-label="Company Overview Video"
      className="py-20 md:py-28 bg-slate-50/60 border-y border-slate-200/80 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10"
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full shadow-xs mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
            How We Deliver &amp; Teach
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            See the Karya Saarthi Workflow in Action
          </h2>
          <p
            className="text-base sm:text-lg mt-3 font-normal max-w-xl mx-auto leading-relaxed"
            style={{ color: '#334155' }}
          >
            Discover how we guide your projects from concept to completion while providing structured learning sessions.
          </p>
        </div>

        {/* Clean Apple / macOS Browser Window Frame */}
        <div className="relative w-full mx-auto">
          {/* Subtle backdrop ambient glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-1 bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-indigo-500/15 rounded-3xl blur-xl opacity-70 pointer-events-none -z-10"
          />

          <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xl overflow-hidden transition-all duration-300">
            {/* macOS Chrome Header Bar with Traffic Lights */}
            <div className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3.5 bg-slate-100/90 border-b border-slate-200 gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56] inline-block shadow-xs cursor-pointer shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e] inline-block shadow-xs cursor-pointer shrink-0" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f] inline-block shadow-xs cursor-pointer shrink-0" />
                <div className="hidden sm:flex items-center gap-1.5 ml-2.5 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600 font-mono w-64 truncate">
                  <span className="text-emerald-600 text-xs">🔒</span>
                  <span>https://karyasaarthi.com/workflow</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 text-xs shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors text-[11px] sm:text-xs font-semibold cursor-pointer shadow-xs"
                >
                  {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-indigo-50 border border-indigo-200/80 text-indigo-700 hover:bg-indigo-100 transition-colors text-[11px] sm:text-xs font-semibold cursor-pointer shadow-xs"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                >
                  {isMuted ? '🔇 Unmute' : '🔊 Sound'}
                </button>
              </div>
            </div>

            {/* Video Container (Edge-to-edge inside macOS frame) */}
            <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/8] bg-slate-950 flex items-center justify-center group overflow-hidden w-full">
              <video
                ref={videoRef}
                src="/images/karyasaarthi.mp4"
                autoPlay
                playsInline
                muted={isMuted}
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
              <div className="border-l-2 border-indigo-600 pl-3">
                <span className="font-semibold text-slate-900 block">0:00 — Challenges</span>
                <span className="text-[11px] text-slate-500">Academic &amp; development bottlenecks</span>
              </div>
              <div className="border-l-2 border-indigo-400 pl-3">
                <span className="font-semibold text-slate-900 block">0:20 — Execution</span>
                <span className="text-[11px] text-slate-500">Domain-matched specialist teams</span>
              </div>
              <div className="border-l-2 border-indigo-400 pl-3">
                <span className="font-semibold text-slate-900 block">0:50 — Walkthrough</span>
                <span className="text-[11px] text-slate-500">Mentorship &amp; code comprehension</span>
              </div>
              <div className="border-l-2 border-emerald-500 pl-3">
                <span className="font-semibold text-slate-900 block">1:15 — Outcomes</span>
                <span className="text-[11px] text-slate-500">Complete, verified deliverable handoff</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
