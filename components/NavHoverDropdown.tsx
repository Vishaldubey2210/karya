'use client'

import Link from 'next/link'
import { useState, useRef } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

export interface NavSubOption {
  label: string
  href: string
  description?: string
}

export interface NavDropdownItem {
  label: string
  href: string
  description?: string
  subOptions?: NavSubOption[]
}

interface NavHoverDropdownProps {
  label: string
  href: string
  active?: boolean
  items: NavDropdownItem[]
}

export default function NavHoverDropdown({ label, href, active, items }: NavHoverDropdownProps) {
  const [open, setOpen] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const closeTimer = useRef<NodeJS.Timeout | null>(null)

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(true)
  }

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpen(false)
      setHoveredIdx(null)
    }, 120)
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        href={href}
        aria-expanded={open}
        className={`desktop-nav-link relative px-1.5 xl:px-1.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13.5px] 2xl:text-[14px] font-medium transition-all duration-300 ease-out inline-flex items-center gap-1 hover:-translate-y-0.5 hover:text-[#10b981] dark:hover:text-teal-300 group ${
          active
            ? 'active text-[#0E9E83] dark:text-teal-400 font-bold bg-teal-50/80 dark:bg-teal-950/70 shadow-2xs'
            : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50/70 dark:hover:bg-slate-800/80'
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180 text-[#10b981]' : ''}`}
        />
        <span
          className={`absolute bottom-0.5 left-1.5 right-1.5 xl:left-2.5 xl:right-2.5 h-[2px] bg-[#10b981] dark:bg-teal-400 rounded-full transition-all duration-300 transform origin-left ${
            active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
          }`}
        />
      </Link>

      {open && (
        <div
          className="absolute left-0 top-full pt-2 z-50 min-w-[240px]"
          role="menu"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1.5">
            {items.map((item, idx) => {
              const hasSub = item.subOptions && item.subOptions.length > 0
              const isSubOpen = hoveredIdx === idx
              return (
                <div
                  key={item.href + item.label}
                  className="relative"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => { setOpen(false); setHoveredIdx(null) }}
                    className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-slate-800 hover:text-[#0E9E83] dark:hover:text-teal-300 transition-colors"
                  >
                    <div>
                      <div className="font-semibold">{item.label}</div>
                      {item.description && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">
                          {item.description}
                        </div>
                      )}
                    </div>
                    {hasSub && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
                  </Link>

                  {hasSub && isSubOpen && (
                    <div className="absolute left-full top-0 pl-1.5 z-50 min-w-[230px]">
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1.5">
                        {item.subOptions!.map((sub) => (
                          <Link
                            key={sub.href + sub.label}
                            href={sub.href}
                            onClick={() => { setOpen(false); setHoveredIdx(null) }}
                            className="block px-3.5 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-slate-800 hover:text-[#0E9E83] dark:hover:text-teal-300 transition-colors"
                          >
                            <div className="font-semibold">{sub.label}</div>
                            {sub.description && (
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {sub.description}
                              </div>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

