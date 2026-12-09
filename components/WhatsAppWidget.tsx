'use client'

import { useState, useEffect } from 'react'
import { UiIcon } from '@/components/UiIcon'

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  const whatsappUrl =
    'https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20would%20like%20to%20discuss%20a%20project.'

  if (!visible) return null

  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 left-3 sm:left-6 z-40 flex flex-col items-start gap-2 select-none scale-90 sm:scale-100 origin-bottom-left">
      {/* Tooltip Popup on Hover */}
      {showTooltip && (
        <div className="relative bg-white rounded-2xl shadow-xl p-3.5 max-w-[240px] border border-slate-200 text-left mb-1">
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 text-xs w-4 h-4 flex items-center justify-center rounded-full hover:bg-slate-100 cursor-pointer"
            aria-label="Close tooltip"
          >
            <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
          </button>
          <div className="flex items-center gap-2 mb-1.5 pr-4">
            <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white text-[10px] font-bold shrink-0">
              KS
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0B2545] leading-tight truncate">Karya Saarthi</p>
              <p className="text-[10px] text-emerald-600 font-semibold">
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
            className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-xl text-[11px] font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors"
          >
            <span>Chat on WhatsApp</span>
            <span>→</span>
          </a>
          {/* Pointer Arrow pointing to the button below */}
          <div className="absolute -bottom-1.5 left-5 w-3 h-3 bg-white rotate-45 border-b border-r border-slate-200" />
        </div>
      )}

      {/* Solid Flat Green Circle WhatsApp Button with Subtle Support Online Status Indicator */}
      <div className="relative group">
        {/* Subtle Green "Support Online" status pill */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-600 dark:bg-emerald-700 text-white text-[9.5px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1.5 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse" />
          <span>Support Online</span>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors cursor-pointer border-0 outline-none ring-0 shadow-none"
          title="Chat on WhatsApp (+91-8595025753)"
          aria-label="Chat with Karya Saarthi on WhatsApp - Support Online"
        >
          {/* WhatsApp SVG Icon */}
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.41a8.167 8.167 0 0 1 2.4 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23m-4.52 3.65c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.13-.57.12-.17.26-.66.82-.81.99-.15.17-.3.19-.55.07-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.24.25-.4.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.2-.49-.41-.43-.57-.43z" />
          </svg>
        </a>





      </div>
    </div>
  )
}
