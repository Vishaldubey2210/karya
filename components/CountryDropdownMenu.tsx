'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import { Check, Coins, Globe, MapPin, Search, X } from 'lucide-react'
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
    { id: 'Popular', label: 'Popular' },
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
        <Globe className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
        <span className="font-semibold text-white tracking-tight flex items-center gap-1">
          <span className="text-[10px] font-mono font-bold px-1 py-0.2 rounded bg-slate-800 text-teal-300 border border-slate-700">{activeCountry.flag}</span>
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
          className="absolute right-0 top-full mt-2 w-[92vw] sm:w-[520px] md:w-[600px] lg:w-[660px] max-w-[96vw] bg-white text-slate-900 border border-slate-200 shadow-2xl dark:bg-[#0f172a] dark:text-slate-100 dark:border-slate-700/80 rounded-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150"
          style={{ boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.35)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/95 flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#0E9E83] shrink-0" aria-hidden="true" />
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  {t('modal.selectCountry', 'Select Country & Currency (195 Countries Supported)')}
                </h4>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                Prices and language automatically convert in real time across the website.
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/50 px-2 py-0.5 rounded-full whitespace-nowrap">
                {searchResults.length} / 195
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-6 h-6 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                aria-label="Close menu"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* ── Quick Currency Switcher Bar ──────────────────────── */}
          <div className="px-3 sm:px-4 py-2.5 bg-slate-50/60 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-1.5 px-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Coins className="w-3 h-3 text-[#0E9E83]" aria-hidden="true" />
                <span>Quick Currency:</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-700/50 px-2 py-0.5 rounded">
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
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-xs ring-1 ring-amber-400/50 font-bold'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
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
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('modal.searchPlaceholder', 'Search 195 countries or cities (e.g. India, USA, UK, Canada, London, Dubai)...')}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-200 dark:bg-slate-800/90 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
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
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-2xs'
                        : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Countries Scrollable Grid */}
          <div className="max-h-[320px] sm:max-h-[360px] overflow-y-auto p-2 sm:p-3 divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-[#0f172a] overscroll-contain">
            {searchResults.length === 0 ? (
              <div className="text-center py-10 px-4">
                <Globe className="w-8 h-8 text-slate-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t('modal.noResults', 'No matching countries or cities found')}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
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
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100 font-semibold ring-1 ring-emerald-500/20'
                          : 'bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800/70 border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-teal-300 border border-slate-200 dark:border-slate-700 shrink-0 group-hover:scale-105 transition-transform">
                          {country.flag}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs sm:text-[13px] font-medium truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                              {country.name}
                            </span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                              ({country.code})
                            </span>
                          </div>

                          {matchedCity && (
                            <div className="flex items-center gap-1 text-[9px] text-emerald-600 dark:text-emerald-400 font-medium">
                              <MapPin className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                              <span>City:</span>
                              <span className="font-semibold">{matchedCity}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-emerald-300 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded text-xs font-mono">
                          {country.currency}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#0E9E83] dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" aria-hidden="true" />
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
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-200">
            <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200 truncate">
              <span>Selected:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{activeCountry.flag} {activeCountry.name}</span>
              <span className="text-slate-600 dark:text-slate-300 font-mono font-semibold">({currencySymbol.trim()} {currencyCode})</span>
            </span>

            {onOpenFullModal && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  onOpenFullModal()
                }}
                className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold hover:underline cursor-pointer shrink-0 ml-2 text-[10px] sm:text-[11px]"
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
