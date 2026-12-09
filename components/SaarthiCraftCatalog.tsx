'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { useCurrency } from '@/context/CurrencyContext'
import { Check, Clock, Palette, Search, SlidersHorizontal, Wrench, X } from 'lucide-react'
import { UiIcon } from '@/components/UiIcon'
import {
  ALL_SAARTHI_CRAFT_ITEMS,
  CRAFT_CATEGORIES,
  type CraftCategoryKey,
} from '@/lib/saarthiCraftData'
import DivisionGuidelinesCard from '@/components/DivisionGuidelinesCard'

interface SaarthiCraftCatalogProps {
  onSelectCraftForQuote: (serviceTitle: string) => void
  onOpenAllPolicies?: () => void
}

const CRAFT_SORT_OPTIONS = [
  { key: 'serial', label: 'Catalog Order (1–500)' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc', label: 'Price: High to Low' },
  { key: 'alpha', label: 'Name: A to Z' },
]

const CRAFT_BUDGET_OPTIONS = [
  { key: 'all', label: 'All Budgets' },
  { key: 'under_500', label: 'Up to ₹500' },
  { key: '500_1000', label: '₹500 – ₹1,000' },
  { key: '1000_2500', label: '₹1,000 – ₹2,500' },
  { key: 'above_2500', label: '₹2,500+' },
]

export default function SaarthiCraftCatalog({
  onSelectCraftForQuote,
  onOpenAllPolicies,
}: SaarthiCraftCatalogProps) {
  const { formatPrice, currencyCode } = useCurrency()

  const [activeCategory, setActiveCategory] = useState<CraftCategoryKey>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('serial')
  const [budgetFilter, setBudgetFilter] = useState('all')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [cardsPerPage, setCardsPerPage] = useState(9)

  const craftTopRef = useRef<HTMLDivElement>(null)
  const craftPillsRef = useRef<HTMLDivElement>(null)
  const [canScrollCraftLeft, setCanScrollCraftLeft] = useState(false)
  const [canScrollCraftRight, setCanScrollCraftRight] = useState(true)

  const checkCraftPillsScroll = () => {
    const el = craftPillsRef.current
    if (!el) return
    setCanScrollCraftLeft(el.scrollLeft > 4)
    setCanScrollCraftRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    checkCraftPillsScroll()
    const el = craftPillsRef.current
    if (!el) return
    el.addEventListener('scroll', checkCraftPillsScroll, { passive: true })
    window.addEventListener('resize', checkCraftPillsScroll)
    return () => {
      el.removeEventListener('scroll', checkCraftPillsScroll)
      window.removeEventListener('resize', checkCraftPillsScroll)
    }
  }, [])

  const scrollCraftPills = (direction: 'left' | 'right') => {
    const el = craftPillsRef.current
    if (!el) return
    el.scrollBy({ left: direction === 'left' ? -260 : 260, behavior: 'smooth' })
    setTimeout(checkCraftPillsScroll, 320)
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [activeCategory, searchQuery, sortBy, budgetFilter])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_SAARTHI_CRAFT_ITEMS.length }
    for (const item of ALL_SAARTHI_CRAFT_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    let list = [...ALL_SAARTHI_CRAFT_ITEMS]

    if (activeCategory !== 'all') {
      list = list.filter((item) => item.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          String(item.id) === q
      )
    }

    if (budgetFilter !== 'all') {
      list = list.filter((item) => {
        if (budgetFilter === 'under_500') return item.minPrice <= 500
        if (budgetFilter === '500_1000') return item.minPrice >= 500 && item.minPrice <= 1000
        if (budgetFilter === '1000_2500') return item.minPrice > 1000 && item.minPrice <= 2500
        if (budgetFilter === 'above_2500') return item.maxPrice >= 2500
        return true
      })
    }

    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.minPrice - b.minPrice || a.maxPrice - b.maxPrice)
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.maxPrice - a.maxPrice || b.minPrice - a.minPrice)
    } else if (sortBy === 'alpha') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    } else {
      list.sort((a, b) => a.id - b.id)
    }

    return list
  }, [activeCategory, searchQuery, sortBy, budgetFilter])

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / cardsPerPage))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * cardsPerPage
    return filteredItems.slice(start, start + cardsPerPage)
  }, [filteredItems, safePage, cardsPerPage])

  const hasActiveFilters =
    activeCategory !== 'all' || searchQuery.trim() !== '' || budgetFilter !== 'all'

  const resetFilters = () => {
    setActiveCategory('all')
    setSearchQuery('')
    setBudgetFilter('all')
    setSortBy('serial')
    setCurrentPage(1)
  }

  const scrollToTop = () => {
    craftTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const formatCraftRange = (minINR: number, maxINR: number) => {
    if (currencyCode === 'INR') {
      return `₹${minINR.toLocaleString('en-IN')} – ₹${maxINR.toLocaleString('en-IN')}`
    }
    return `${formatPrice(minINR)} – ${formatPrice(maxINR)}`
  }

  const getPageNumbers = () => {
    const pages: (number | '...')[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (safePage > 3) pages.push('...')
      const start = Math.max(2, safePage - 1)
      const end = Math.min(totalPages - 1, safePage + 1)
      for (let i = start; i <= end; i++) pages.push(i)
      if (safePage < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  const renderSidebar = () => (
    <div className="space-y-5">
      {/* Craft Categories */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B45] dark:text-white">
            Craft Categories
          </h3>
          <span className="text-[10px] font-bold text-[#159B83] dark:text-emerald-300 bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-full">
            6 Domains
          </span>
        </div>

        <div className="space-y-1">
          {CRAFT_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.key
            const count = categoryCounts[cat.key] ?? 0
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.key)
                  setMobileFilterOpen(false)
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer text-left ${
                  isSelected
                    ? 'bg-[#172B45] text-white shadow-xs font-bold ring-1 ring-[#F2A900]/45'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-[#172B45] dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <UiIcon name={cat.icon} className="w-4 h-4 shrink-0" />
                  <span className="truncate">{cat.shortLabel}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold shrink-0 ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Budget Filter */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 px-1">
          Min Price Range
        </h3>
        <div className="space-y-1.5">
          {CRAFT_BUDGET_OPTIONS.map((opt) => {
            const isSelected = budgetFilter === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setBudgetFilter(opt.key)
                  setMobileFilterOpen(false)
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#172B45] border-[#172B45] text-white font-bold'
                    : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#F2A900] shrink-0" aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 font-semibold text-xs border border-slate-200 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Craft Filters</span>
        </button>
      )}

      {/* Custom Model / Bulk Order Card */}
      <div className="bg-gradient-to-br from-[#172B45] via-[#1E3A5F] to-[#172B45] border border-[#F2A900]/35 rounded-2xl p-5 shadow-md text-center relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#159B83]/20 rounded-full blur-2xl pointer-events-none" />
        <div className="w-10 h-10 rounded-xl bg-[#F2A900]/20 text-[#F2A900] border border-[#F2A900]/35 flex items-center justify-center mx-auto mb-3">
          <Wrench className="w-5 h-5" aria-hidden="true" />
        </div>
        <h4 className="text-sm font-bold text-white mb-1.5">
          Need a Custom Handmade Model?
        </h4>
        <p className="text-xs text-slate-200 leading-relaxed mb-4">
          Share your college syllabus, diagram list, or exhibition theme for a custom handmade quote.
        </p>
        <button
          type="button"
          onClick={() => onSelectCraftForQuote('Saarthi Craft — Custom Handmade Model / File')}
          className="w-full py-2.5 px-4 rounded-xl bg-[#F2A900] hover:bg-amber-400 text-[#172B45] font-extrabold text-xs shadow-md transition-all hover:scale-[1.02] cursor-pointer"
        >
          Request Custom Craft →
        </button>
      </div>
    </div>
  )

  return (
    <div ref={craftTopRef} className="scroll-mt-32">
      {/* Saarthi Craft Official Guidelines Banner */}
      <DivisionGuidelinesCard
        division="craft"
        variant="strip"
        onOpenAllPolicies={onOpenAllPolicies}
        className="mb-5"
      />

      {/* Search Bar & Mobile Filter Trigger */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-3 sm:p-4 shadow-sm mb-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" aria-hidden="true" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 500+ Saarthi Craft files, TLM aids, MBBS models, Arduino robots, gifts..."
            className="w-full h-10 pl-10 pr-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 focus:bg-white dark:focus:bg-slate-900 text-xs sm:text-sm text-[#172B45] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-xs font-bold cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileFilterOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#172B45] text-white text-xs font-bold cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{mobileFilterOpen ? 'Hide Filters' : 'Filters & Categories'}</span>
        </button>
      </div>

      {/* Mobile Collapsible Filters */}
      {mobileFilterOpen && (
        <div className="lg:hidden mb-6">{renderSidebar()}</div>
      )}

      {/* Main Layout: Sticky Sidebar + Craft Grid */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-7 items-start w-full">
        {/* Desktop Sticky Sidebar */}
        <aside
          className="hidden lg:block w-64 xl:w-72 shrink-0 sticky space-y-5 overflow-y-auto pr-1 scrollbar-thin"
          style={{
            top: 'calc(var(--navbar-height, 148px) + 16px)',
            maxHeight: 'calc(100vh - var(--navbar-height, 148px) - 32px)',
          }}
        >
          {renderSidebar()}
        </aside>

        {/* Right Catalog Content */}
        <div className="flex-1 w-full min-w-0 space-y-5">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                500+ Saarthi Craft (Models &amp; Files)
              </span>
              {filteredItems.length > 0 && (
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  • Showing {(safePage - 1) * cardsPerPage + 1}–
                  {Math.min(safePage * cardsPerPage, filteredItems.length)} (Page {safePage}/{totalPages})
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 ml-auto flex-wrap">
              <div className="hidden sm:flex items-center gap-1 text-xs text-slate-500">
                <span className="font-semibold text-slate-500">Per page:</span>
                {[9, 12, 18].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setCardsPerPage(num)
                      setCurrentPage(1)
                      scrollToTop()
                    }}
                    className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      cardsPerPage === num
                        ? 'bg-[#172B45] border-[#172B45] text-white shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <label htmlFor="craft-sort" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Sort:
                </label>
                <select
                  id="craft-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] cursor-pointer shadow-2xs"
                >
                  {CRAFT_SORT_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Horizontal Category Pills with Left / Right Scroll Arrows */}
          <div className="flex items-center gap-2 w-full min-w-0">
            <button
              type="button"
              onClick={() => scrollCraftPills('left')}
              disabled={!canScrollCraftLeft}
              aria-label="Scroll craft categories left"
              title="Scroll Left"
              className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#159B83] dark:hover:bg-emerald-600 text-[#172B45] dark:text-slate-200 hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#159B83] dark:hover:border-emerald-600 shadow-xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div
              ref={craftPillsRef}
              className="flex-1 flex items-center gap-1.5 overflow-x-auto py-0.5 scrollbar-none min-w-0 scroll-smooth"
            >
              {CRAFT_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.key
                const count = categoryCounts[cat.key] ?? 0
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveCategory(cat.key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer border shrink-0 ${
                      isActive
                        ? 'bg-[#172B45] border-[#172B45] text-white shadow-xs'
                        : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#159B83]/50 hover:text-[#159B83] dark:hover:text-white'
                    }`}
                  >
                    <UiIcon name={cat.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.shortLabel}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollCraftPills('right')}
              disabled={!canScrollCraftRight}
              aria-label="Scroll craft categories right"
              title="Scroll Right"
              className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#159B83] dark:hover:bg-emerald-600 text-[#172B45] dark:text-slate-200 hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#159B83] dark:hover:border-emerald-600 shadow-xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* 3-Column Branded Saarthi Craft Cards */}
          {paginatedItems.length === 0 ? (
            <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[#159B83] flex items-center justify-center mx-auto mb-3">
                <Palette className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#172B45] dark:text-white mb-1">
                No matching Saarthi Craft items found
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Try a different keyword or reset filters to browse all 500 models &amp; handmade files.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#159B83] hover:bg-[#172B45] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {paginatedItems.map((item) => {
                const priceRangeStr = formatCraftRange(item.minPrice, item.maxPrice)
                return (
                  <div
                    key={item.id}
                    className="group bg-white dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-[#159B83]/50 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-250 overflow-hidden flex flex-col"
                  >
                    {/* Branded 16:9 Studio Image with Official Karya Saarthi Logo Baked In */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800">
                      <img
                        src={item.image}
                        alt={`${item.title} — Karya Saarthi Craft`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                      {/* Serial Number Pill Top-Right */}
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#172B45]/85 backdrop-blur-xs text-white text-[10px] font-mono font-bold border border-white/20 shadow-xs">
                        #{String(item.id).padStart(3, '0')}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        {/* Price Row: Prominent Min – Max Price Range */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#286A9B] dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-sky-200/70 dark:border-sky-800 px-2 py-0.5 rounded-md">
                            Min – Max Price
                          </span>
                          <span className="text-xs sm:text-[13px] font-extrabold text-[#159B83] dark:text-emerald-400 whitespace-nowrap">
                            {priceRangeStr}
                          </span>
                        </div>

                        <h3
                          className="text-sm font-extrabold text-[#172B45] dark:text-white group-hover:text-[#159B83] dark:group-hover:text-emerald-400 transition-colors leading-snug line-clamp-2 min-h-[2.4rem] mb-1.5"
                          title={item.title}
                        >
                          {item.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-3">
                          {item.description}
                        </p>

                        {/* Craft Highlights */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                            <Check className="w-3.5 h-3.5 text-[#159B83] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            <span className="truncate">100% handcrafted &amp; syllabus-aligned</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                            <Check className="w-3.5 h-3.5 text-[#159B83] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                            <span className="truncate">Protective packaging &amp; custom labelling</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[9.5px] font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded truncate max-w-[115px]">
                            {item.categoryLabel}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-0.5 shrink-0">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>{item.deliveryDays}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            onSelectCraftForQuote(
                              `Saarthi Craft #${item.id}: ${item.title} (${priceRangeStr})`
                            )
                          }
                          className="group/btn inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ff7a3d] hover:bg-[#159B83] active:bg-[#172B45] text-white font-bold text-xs shadow-2xs hover:shadow-md hover:shadow-[#159B83]/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Order Now</span>
                          <span className="transition-transform duration-200 group-hover/btn:translate-x-0.5">
                            →
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 pt-5 border-t border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Showing{' '}
                <strong className="text-[#172B45] dark:text-white font-bold">
                  {(safePage - 1) * cardsPerPage + 1}–
                  {Math.min(safePage * cardsPerPage, filteredItems.length)}
                </strong>{' '}
                of <strong className="text-[#172B45] dark:text-white font-bold">{filteredItems.length}</strong>{' '}
                Saarthi Craft items
              </p>

              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1))
                    scrollToTop()
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-[#172B45] dark:text-slate-200 hover:border-[#159B83] hover:text-[#159B83] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  ← Prev
                </button>

                {getPageNumbers().map((pg, idx) =>
                  pg === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-2 text-xs text-slate-400 dark:text-slate-500">
                      …
                    </span>
                  ) : (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => {
                        setCurrentPage(pg)
                        scrollToTop()
                      }}
                      className={`w-8 h-8 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        safePage === pg
                          ? 'bg-[#172B45] border-[#172B45] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#159B83] hover:text-[#159B83]'
                      }`}
                    >
                      {pg}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                    scrollToTop()
                  }}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-[#172B45] dark:text-slate-200 hover:border-[#159B83] hover:text-[#159B83] disabled:opacity-40 disabled:pointer-events-none cursor-pointer transition-colors"
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* Complete Saarthi Craft Official Guidelines (Section 4) */}
          <DivisionGuidelinesCard
            division="craft"
            variant="full"
            onOpenAllPolicies={onOpenAllPolicies}
            className="mt-8"
          />
        </div>
      </div>
    </div>
  )
}
