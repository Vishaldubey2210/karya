'use client'

import { useState, useEffect } from 'react'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Reveal button after user scrolls past 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    // Listen for chatbot open/close state to avoid overlapping
    const handleChatToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ open: boolean }>
      if (customEvent.detail !== undefined) {
        setIsChatOpen(customEvent.detail.open)
      }
    }

    // Check initial scroll position
    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('ks-chatbot-toggle', handleChatToggle)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('ks-chatbot-toggle', handleChatToggle)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const shouldShow = isVisible && !isChatOpen

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top of page"
      title="Back to top"
      className={`fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:bottom-[108px] right-4 sm:right-7 z-40 w-9 h-9 sm:w-9 sm:h-9 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 group shadow-lg ${
        shouldShow
          ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto hover:scale-110 hover:-translate-y-1'
          : 'opacity-0 scale-75 translate-y-4 pointer-events-none'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0B2545 0%, #13315C 100%)',
        border: '1.5px solid rgba(255, 184, 40, 0.45)',
        boxShadow: '0 8px 20px -2px rgba(11, 37, 69, 0.35)',
      }}
    >
      {/* Up Arrow SVG with micro upward glide on hover */}
      <svg
        className="w-4 h-4 text-white group-hover:text-[#FFB828] transition-all duration-200 transform group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 15l-6-6-6 6" />
      </svg>

      {/* Floating Tooltip for Desktop */}
      <span
        role="tooltip"
        className="hidden sm:inline-block absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-[#0B2545] text-white text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-amber-400/30"
      >
        Back to top ↑
      </span>
    </button>
  )
}
