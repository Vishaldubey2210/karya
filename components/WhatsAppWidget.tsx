'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Show smoothly after initial page render
    const t = setTimeout(() => setVisible(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const whatsappUrl =
    'https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project.'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="fixed bottom-20 sm:bottom-24 left-5 sm:left-6 z-40 flex flex-col items-start gap-2 select-none"
        >
          {/* Subtle Hover / Initial Greeting Card */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="relative bg-white rounded-2xl shadow-xl p-3.5 max-w-[240px] border border-slate-200/90 text-left mb-1"
              >
                <button
                  type="button"
                  onClick={() => setShowTooltip(false)}
                  className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 text-xs w-4 h-4 flex items-center justify-center rounded-full hover:bg-slate-100"
                  aria-label="Close tooltip"
                >
                  ✕
                </button>
                <div className="flex items-center gap-2 mb-1.5 pr-4">
                  <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                    KS
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#00163D] leading-tight truncate">Karya Saarthi</p>
                    <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active Specialist
                    </p>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug mb-2">
                  Need quick guidance or project estimate? Chat with our team directly.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-xl text-[11px] font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-xs transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <span>→</span>
                </a>
                {/* Pointer Arrow pointing to the button below */}
                <div className="absolute -bottom-1.5 left-5 w-3 h-3 bg-white rotate-45 border-b border-r border-slate-200/90" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clean Floating WhatsApp Button */}
          <div className="relative group">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setShowTooltip(true)}
              className="w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer relative"
              style={{
                backgroundColor: '#25D366',
                boxShadow: '0 8px 20px -4px rgba(37, 211, 102, 0.45)',
              }}
              title="Chat on WhatsApp (+91-8595025753)"
              aria-label="Chat with Karya Saarthi on WhatsApp"
            >
              {/* WhatsApp SVG Icon */}
              <svg
                className="w-6 h-6 sm:w-6.5 sm:h-6.5 text-white fill-current relative z-10"
                viewBox="0 0 24 24"
              >
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
              </svg>

              {/* Online Green Indicator Dot */}
              <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
            </a>

            {/* Quick text pill on hover */}
            <span className="hidden sm:group-hover:inline-block absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-[#00163D] text-white text-[11px] font-semibold py-1 px-2.5 rounded-lg whitespace-nowrap shadow-md pointer-events-none">
              WhatsApp Support (+91-8595025753)
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
