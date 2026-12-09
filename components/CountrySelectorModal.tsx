'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
import { Check, Coins, Globe, MapPin, Search, X } from 'lucide-react'
import { CountryInfo, searchCountries, CountrySearchResult, COUNTRIES_DATA } from '@/lib/countriesData'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'

interface CountrySelectorModalProps {
  isOpen: boolean
  onClose: () => void
}

const FEATURED_COUNTRY_CODES = ['IN', 'US', 'PK', 'CN', 'GB', 'CA', 'AU', 'AE', 'DE', 'FR', 'NP', 'SA', 'JP', 'BR']

export default function CountrySelectorModal({ isOpen, onClose }: CountrySelectorModalProps) {
  const { country: currentCountry, setCountry: setLangCountry, t } = useLanguage()
  const {
    country: currencyCountry,
    currencyCode,
    currencySymbol,
    setCountry: setCurrCountry,
    setCurrency,
    popularCurrencies,
  } = useCurrency()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeRegion, setActiveRegion] = useState<string>('All')
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // Auto focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Search results
  const searchResults: CountrySearchResult[] = useMemo(() => {
    return searchCountries(searchQuery, activeRegion)
  }, [searchQuery, activeRegion])

  if (!isOpen) return null

  const handleSelectCountry = (country: CountryInfo) => {
    setLangCountry(country.code)
    setCurrCountry(country.code)
    onClose()
  }

  const handleSelectCurrency = (code: string) => {
    setCurrency(code)
  }

  const regionTabs = [
    { id: 'All', label: 'All 195 Countries' },
    { id: 'Popular', label: 'Popular' },
    { id: 'Asia', label: 'Asia' },
    { id: 'Europe', label: 'Europe' },
    { id: 'Americas', label: 'Americas' },
    { id: 'Middle East & Africa', label: 'Middle East & Africa' },
  ]

  const activeCountry = currencyCountry || currentCountry

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="country-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[94vw] sm:w-full max-w-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl dark:bg-[#0f172a] dark:text-slate-100 dark:border-slate-700/80 rounded-2xl overflow-hidden flex flex-col max-h-[88vh]"
      >
        {/* Header */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/95">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#0E9E83] shrink-0" aria-hidden="true" />
              <h3 id="country-modal-title" className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {t('modal.selectCountry', 'Select Country & Currency (195 Countries Supported)')}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Website language and prices automatically update in real time based on your selected region.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/50 px-2.5 py-1 rounded-full whitespace-nowrap">
              195 Countries
            </span>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
              aria-label={t('modal.close', 'Close')}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Quick Currency Switcher Bar ──────────────────────── */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-50/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Coins className="w-3 h-3 text-[#0E9E83]" aria-hidden="true" />
              <span>Quick Currency:</span>
            </span>
            <span className="text-[10.5px] font-mono text-emerald-800 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/80 dark:border-emerald-700/50 px-2 py-0.5 rounded">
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
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                    isCurrActive
                      ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-xs ring-1 ring-amber-400/50 font-bold'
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

        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
              <Search className="w-4 h-4" aria-hidden="true" />
            </span>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('modal.searchPlaceholder', 'Search 195 countries or cities (e.g. India, USA, UK, Canada, London, Dubai)...')}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-xs font-bold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Region Filter Tabs */}
          <div className="mt-3 flex items-center gap-1.5 flex-wrap">
            {regionTabs.map((tab) => {
              const isActive = activeRegion === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveRegion(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-2xs'
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Quick Filter Badges */}
          {!searchQuery && activeRegion === 'All' && (
            <div className="mt-3 flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mr-1">Popular:</span>
              {FEATURED_COUNTRY_CODES.map((code) => {
                const c = COUNTRIES_DATA.find((x) => x.code === code)
                if (!c) return null
                const isCurrent = activeCountry.code === c.code
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => handleSelectCountry(c)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300 font-bold'
                        : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Countries List */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-3 sm:p-5 bg-white dark:bg-[#0f172a]">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-2 px-2">
            <span>
              {searchResults.length} {searchResults.length === 1 ? 'Country' : 'Countries'} Found
            </span>
            <span>Currency &amp; Regional Formatting</span>
          </div>

          {searchResults.length === 0 ? (
            <div className="text-center py-12 px-4">
              <Globe className="w-10 h-10 text-slate-400 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {t('modal.noResults', 'No matching countries or cities found')}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Try searching by sovereign country name, country code, or major city name.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {searchResults.map(({ country, matchedCity }) => {
                const isSelected = activeCountry.code === country.code
                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${
                      isSelected
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100 font-semibold ring-1 ring-emerald-500/20'
                        : 'bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800/70 border-slate-100 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-700 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-teal-300 border border-slate-200 dark:border-slate-700 shrink-0">
                        {country.flag}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-medium block truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                          {country.name}
                        </span>
                        {matchedCity && (
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 truncate font-medium">
                            <MapPin className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                            <span>{matchedCity}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-100/80 dark:border-slate-800/80 text-[10.5px]">
                      <span className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-emerald-300 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded text-xs font-mono">
                        {country.currency}
                      </span>
                      {isSelected ? (
                        <span className="w-4 h-4 rounded-full bg-[#0E9E83] dark:bg-emerald-500 text-white dark:text-slate-950 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 font-mono">
                          {country.code}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between text-xs text-slate-700 dark:text-slate-200">
          <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200">
            <span>Active Selection:</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">{activeCountry.flag} {activeCountry.name}</span>
            <span className="text-slate-600 dark:text-slate-300 font-mono font-semibold">({currencySymbol.trim()} {currencyCode})</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-xs cursor-pointer transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
