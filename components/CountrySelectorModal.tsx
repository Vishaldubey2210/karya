'use client'

import React, { useState, useEffect, useRef, useMemo } from 'react'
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
    { id: 'Popular', label: '⭐ Popular' },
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
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh] text-slate-900"
      >
        {/* Header */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🌐</span>
              <h3 id="country-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
                {t('modal.selectCountry', 'Select Country & Currency (195 Countries Supported)')}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Website language and prices automatically update in real time based on your selected region.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold"
            aria-label={t('modal.close', 'Close')}
          >
            ✕
          </button>
        </div>

        {/* ── Quick Currency Switcher Bar ──────────────────────── */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-50/70 border-b border-slate-100">
          <div className="flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <span>💱</span>
              <span>Quick Currency:</span>
            </span>
            <span className="text-[10.5px] font-mono text-teal-800 font-bold bg-teal-50 border border-teal-200/80 px-2 py-0.5 rounded">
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

        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-white">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
              🔍
            </span>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('modal.searchPlaceholder', 'Search 195 countries or cities (e.g. India, USA, UK, Canada, London, Dubai)...')}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-[#0E9E83] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
              >
                ✕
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
                      ? 'bg-[#0B2545] text-white font-bold shadow-2xs ring-1 ring-amber-400/50'
                      : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Quick Filter Badges */}
          {!searchQuery && activeRegion === 'All' && (
            <div className="mt-3 flex items-center gap-1.5 flex-wrap pt-2 border-t border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 mr-1">Popular:</span>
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
                        ? 'bg-teal-50 border-teal-300 text-teal-800 font-bold'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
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
        <div ref={listRef} className="flex-1 overflow-y-auto p-3 sm:p-5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-2 px-2">
            <span>
              {searchResults.length} {searchResults.length === 1 ? 'Country' : 'Countries'} Found
            </span>
            <span>Currency &amp; Regional Formatting</span>
          </div>

          {searchResults.length === 0 ? (
            <div className="text-center py-12 px-4">
              <span className="text-4xl block mb-2">🌍</span>
              <p className="text-sm font-semibold text-slate-700">
                {t('modal.noResults', 'No matching countries or cities found')}
              </p>
              <p className="text-xs text-slate-400 mt-1">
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
                        ? 'bg-teal-50 border-teal-300 text-teal-950 font-semibold ring-1 ring-teal-500/20'
                        : 'bg-white hover:bg-slate-50 border-slate-100 hover:border-teal-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-2xl shrink-0 group-hover:scale-110 transition-transform">
                        {country.flag}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-medium block truncate group-hover:text-[#0E9E83] transition-colors">
                          {country.name}
                        </span>
                        {matchedCity && (
                          <span className="text-[10px] text-emerald-600 block truncate font-medium">
                            📍 {matchedCity}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-100/80 text-[10.5px]">
                      <span className="font-mono text-slate-500 font-semibold">
                        {country.currency}
                      </span>
                      {isSelected ? (
                        <span className="w-4 h-4 rounded-full bg-[#0E9E83] text-white flex items-center justify-center text-[10px] font-bold">
                          ✓
                        </span>
                      ) : (
                        <span className="text-slate-300 group-hover:text-teal-600 font-mono">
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
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1 font-medium text-slate-700">
            <span>Active Selection:</span>
            <span className="font-bold text-[#0E9E83]">{activeCountry.flag} {activeCountry.name}</span>
            <span className="text-slate-500 font-mono font-semibold">({currencySymbol.trim()} {currencyCode})</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#0B2545] hover:bg-[#13315C] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
