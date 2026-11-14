'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import { CountryInfo, searchCountries, CountrySearchResult, COUNTRIES_DATA } from '@/lib/countriesData'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'

interface CountryDropdownMenuProps {
  onOpenFullModal?: () => void
}

export default function CountryDropdownMenu({ onOpenFullModal }: CountryDropdownMenuProps) {
  const { country: currentCountry, setCountry: setLangCountry, t } = useLanguage()
  const {
    country: currencyCountry,
    currencyCode,
    currencySymbol,
    setCountry: setCurrCountry,
    setCurrency,
    popularCurrencies,
    formatPrice,
  } = useCurrency()

  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeRegion, setActiveRegion] = useState<string>('All')
  
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Clear hover timer
  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  // Hover handlers with smooth delay
  const handleMouseEnter = () => {
    clearCloseTimer()
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 280) // 280ms threshold for smooth cursor movement
  }

  // Focus input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus()
      }, 120)
      return () => clearTimeout(timer)
    } else {
      setSearchQuery('')
    }
  }, [isOpen])

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Filter countries by query and region
  const searchResults: CountrySearchResult[] = useMemo(() => {
    return searchCountries(searchQuery, activeRegion)
  }, [searchQuery, activeRegion])

  const handleSelectCountry = (c: CountryInfo) => {
    setLangCountry(c.code)
    setCurrCountry(c.code)
    setIsOpen(false)
  }

  const handleSelectCurrency = (code: string) => {
    setCurrency(code)
  }

  const regionTabs = [
    { id: 'All', label: 'All 195' },
    { id: 'Popular', label: '⭐ Popular' },
    { id: 'Asia', label: 'Asia' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Americas', label: 'Americas' },
    { id: 'Middle East & Africa', label: 'MEA' },
  ]

  const activeCountry = currencyCountry || currentCountry

  return (
    <div
      ref={containerRef}
      className="relative inline-block text-left"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Trigger Button (Top Bar) ─────────────────────────── */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-md text-[10.5px] sm:text-[11px] font-medium transition-all cursor-pointer border shadow-2xs ${
          isOpen
            ? 'bg-slate-800 border-teal-400 text-white shadow-teal-500/20'
            : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700/80 hover:border-teal-400/50 text-slate-200'
        }`}
        title="195 Sovereign Countries & Multi-Currency Conversion Supported"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Select Country & Currency"
      >
        <span className="text-xs">🌐</span>
        <span className="font-semibold text-white tracking-tight flex items-center gap-1">
          <span>{activeCountry.flag}</span>
          <span className="max-w-[70px] xs:max-w-[100px] sm:max-w-none truncate">{activeCountry.name}</span>
        </span>
        <span className="text-amber-300 font-mono text-[10px] sm:text-[10.5px] font-bold">
          ({currencySymbol.trim()} {currencyCode})
        </span>
        <span className="hidden sm:inline text-[10px] text-teal-400 font-bold ml-0.5">
          195 Countries ▾
        </span>
        <span className="sm:hidden text-[10px] text-teal-400 font-bold">
          ▾
        </span>
      </button>

      {/* ── 195-Country & Currency Mega Dropdown Menu ─────────── */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 top-full mt-2 w-[92vw] sm:w-[520px] md:w-[600px] lg:w-[660px] max-w-[96vw] bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden z-50 text-slate-900 animate-in fade-in zoom-in-95 duration-150"
          style={{ boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.35)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-100 bg-slate-50/90 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-lg">🌐</span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {t('modal.selectCountry', 'Select Country & Currency (195 Countries Supported)')}
                </h4>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 truncate">
                Prices and language automatically convert in real time across the website.
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-200/70 px-2 py-0.5 rounded-full whitespace-nowrap">
                {searchResults.length} / 195
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-6 h-6 rounded-full bg-white hover:bg-slate-200 text-slate-400 hover:text-slate-700 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
          </div>

          {/* ── Quick Currency Switcher Bar ──────────────────────── */}
          <div className="px-3 sm:px-4 py-2.5 bg-slate-50/60 border-b border-slate-100">
            <div className="flex items-center justify-between mb-1.5 px-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <span>💱</span>
                <span>Quick Currency:</span>
              </span>
              <span className="text-[10px] font-mono text-teal-700 font-bold bg-teal-50 border border-teal-200/60 px-2 py-0.5 rounded">
                Active: {currencySymbol.trim()} {currencyCode}
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {popularCurrencies.map((curr) => {
                const isCurrActive = currencyCode === curr.code
                return (
                  <button
                    key={curr.code}
                    type="button"
                    onClick={() => handleSelectCurrency(curr.code)}
                    className={`px-2.5 py-1 rounded-lg text-[10.5px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                      isCurrActive
                        ? 'bg-[#0B2545] text-white shadow-xs ring-1 ring-amber-400/50 font-bold'
                        : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <span>{curr.flag}</span>
                    <span>{curr.code}</span>
                    <span className="text-[10px] opacity-75 font-mono">({curr.symbol.trim()})</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="p-3 border-b border-slate-100 bg-white">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs sm:text-sm pointer-events-none">
                🔍
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('modal.searchPlaceholder', 'Search 195 countries or cities (e.g. India, USA, UK, Canada, London, Dubai)...')}
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0E9E83] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Region Filter Tabs */}
            <div className="mt-2.5 flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
              {regionTabs.map((tab) => {
                const isActive = activeRegion === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveRegion(tab.id)}
                    className={`px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0B2545] text-white shadow-2xs ring-1 ring-amber-400/50'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Countries Scrollable Grid */}
          <div className="max-h-[320px] sm:max-h-[360px] overflow-y-auto p-2 sm:p-3 divide-y divide-slate-50 overscroll-contain">
            {searchResults.length === 0 ? (
              <div className="text-center py-10 px-4">
                <span className="text-3xl block mb-2">🌍</span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  {t('modal.noResults', 'No matching countries or cities found')}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Try searching by sovereign country name, country code, or major city.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {searchResults.map(({ country, matchedCity }) => {
                  const isSelected = activeCountry.code === country.code
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => handleSelectCountry(country)}
                      className={`w-full text-left p-2 rounded-xl flex items-center justify-between gap-2.5 border transition-all cursor-pointer group ${
                        isSelected
                          ? 'bg-teal-50/90 border-teal-300 text-teal-950 font-semibold ring-1 ring-teal-500/20'
                          : 'bg-white hover:bg-slate-50 border-slate-100 hover:border-teal-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-lg sm:text-xl shrink-0 group-hover:scale-110 transition-transform">
                          {country.flag}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs sm:text-[13px] font-medium truncate group-hover:text-teal-700 transition-colors">
                              {country.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              ({country.code})
                            </span>
                          </div>

                          {matchedCity && (
                            <div className="flex items-center gap-1 text-[9px] text-emerald-600 font-medium">
                              <span>📍 City:</span>
                              <span className="font-semibold">{matchedCity}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 group-hover:bg-teal-100/70 group-hover:text-teal-800 px-1.5 py-0.5 rounded transition-colors">
                          {country.currency}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#0E9E83] text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500">
            <span className="flex items-center gap-1 font-medium text-slate-700 truncate">
              <span>Selected:</span>
              <span className="font-bold text-[#0E9E83]">{activeCountry.flag} {activeCountry.name}</span>
              <span className="text-slate-500 font-mono font-semibold">({currencySymbol.trim()} {currencyCode})</span>
            </span>

            {onOpenFullModal && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  onOpenFullModal()
                }}
                className="text-[#0E9E83] hover:text-teal-800 font-bold hover:underline cursor-pointer shrink-0 ml-2 text-[10px] sm:text-[11px]"
              >
                Expand View ↗
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
