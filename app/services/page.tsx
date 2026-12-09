'use client'

import { useState, useMemo, useEffect, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FolderOpen,
  Heart,
  Palette,
  Search,
  SlidersHorizontal,
  Star,
  X,
  Zap,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SaarthiCraftCatalog from '@/components/SaarthiCraftCatalog'
import DivisionGuidelinesCard from '@/components/DivisionGuidelinesCard'
import { CategoryIcon } from '@/components/CategoryIcon'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'
import { ALL_MARKETPLACE_SERVICES, MarketplaceService } from '@/lib/servicesData'
import { ALL_SAARTHI_CRAFT_ITEMS } from '@/lib/saarthiCraftData'

export type { MarketplaceService }

const SIDEBAR_CATEGORIES = [
  { key: 'all', label: 'All Services', icon: '' },
  { key: 'ai', label: 'AI & Machine Learning', icon: '' },
  { key: 'datascience', label: 'Data Science & Analytics', icon: '' },
  { key: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '' },
  { key: 'quantum', label: 'Quantum Computing', icon: '' },
  { key: 'web3', label: 'Web3 & Blockchain', icon: '' },
  { key: 'software', label: 'Software & Web Development', icon: '' },
  { key: 'academic', label: 'Academic & Research', icon: '' },
  { key: 'technical', label: 'Engineering & Technology', icon: '' },
  { key: 'business', label: 'Business & Enterprise', icon: '' },
  { key: 'marketing', label: 'Marketing & Media', icon: '' },
  { key: 'legal', label: 'Legal & HR Advisory', icon: '' },
  { key: 'design', label: 'Creative & Design', icon: '' },
  { key: 'government', label: 'Government & Public Sector', icon: '' },
  { key: 'other', label: 'Handmade Crafts & Specialized', icon: '' },
]

const AUDIENCE_FILTERS = [
  { key: 'all', label: 'All Services', icon: '' },
  { key: 'students', label: 'For Students', icon: '' },
  { key: 'professionals', label: 'For Professionals', icon: '' },
  { key: 'businesses', label: 'For Businesses', icon: '' },
  { key: 'government', label: 'For Government', icon: '' },
]

const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured First' },
  { key: 'popular', label: 'Most Popular' },
  { key: 'speed', label: 'Fastest Delivery' },
  { key: 'rating', label: 'Highest Rated' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc', label: 'Price: High to Low' },
]

const DELIVERY_OPTIONS = [
  { key: 'all', label: 'All Timelines' },
  { key: 'urgent', label: 'Urgent (<= 48h)' },
  { key: 'standard', label: 'Standard (3 - 5d)' },
  { key: 'extended', label: 'Comprehensive (7d+)' },
]

function mapCategoryToKey(cat?: string | null): MarketplaceService['category'] {
  if (!cat) return 'other'
  const c = cat.toLowerCase()
  if (c.includes('art') || c.includes('design') || c.includes('creative') || c.includes('mep') || c.includes('interior') || c.includes('architect') || c.includes('ui/ux') || c.includes('3d')) return 'design'
  if (c.includes('craft') || c.includes('handmade') || c.includes('candle') || c.includes('pottery') || c.includes('macrame') || c.includes('embroidery') || c.includes('amigurumi') || c.includes('soap')) return 'other'
  if (c.includes('cyber') || c.includes('hack') || c.includes('security') || c.includes('soc') || c.includes('pentest')) return 'cybersecurity'
  if (c.includes('data') || c.includes('analytics') || c.includes('bi ') || c.includes('mining')) return 'datascience'
  if (c.includes('quantum')) return 'quantum'
  if (c.includes('web3') || c.includes('crypto') || c.includes('blockchain') || c.includes('smart contract') || c.includes('nft') || c.includes('dapp') || c.includes('token')) return 'web3'
  if (c.includes('academic') || c.includes('thesis') || c.includes('dissertation') || c.includes('research') || c.includes('paper') || c.includes('phd') || c.includes('synopsis') || c.includes('lit rev')) return 'academic'
  if (c.includes('business') || c.includes('pitch') || c.includes('consulting') || c.includes('strategy') || c.includes('financial') || c.includes('valuation') || c.includes('plan')) return 'business'
  if (c.includes('market') || c.includes('seo') || c.includes('pr') || c.includes('brand') || c.includes('social') || c.includes('advertising') || c.includes('lead')) return 'marketing'
  if (c.includes('government') || c.includes('governance') || c.includes('public sector') || c.includes('municipal') || c.includes('panchayat') || c.includes('parliament') || c.includes('rti') || c.includes('citizen') || c.includes('digital india') || c.includes('smart city')) return 'government'
  if (c.includes('legal') || c.includes('hr') || c.includes('contract') || c.includes('compliance') || c.includes('recruitment') || c.includes('handbook') || c.includes('policy')) return 'legal'
  if (c.includes('software') || c.includes('web ') || c.includes('app') || c.includes('mobile') || c.includes('cloud') || c.includes('devops') || c.includes('api') || c.includes('full-stack')) return 'software'
  if (c.includes('technical') || c.includes('engineer') || c.includes('robot') || c.includes('cad') || c.includes('matlab') || c.includes('simulink') || c.includes('hardware') || c.includes('vlsi') || c.includes('embedded') || c.includes('iot')) return 'technical'
  if (c.includes('ai') || c.includes('machine learning') || c.includes('neural') || c.includes('nlp') || c.includes('computer vision') || c.includes('llm') || c.includes('deep learning')) return 'ai'
  return 'other'
}

function ServicesMarketplace() {
  const { t } = useLanguage()
  const { formatPrice, currencyCode, currencySymbol } = useCurrency()
  const searchParams = useSearchParams()
  const router = useRouter()

  const [activeDivision, setActiveDivision] = useState<'solution' | 'craft'>(() =>
    searchParams.get('tab') === 'craft' ? 'craft' : 'solution'
  )
  const [dbServices, setDbServices] = useState<MarketplaceService[] | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [activeAudience, setActiveAudience] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<string>('featured')
  const [priceRange, setPriceRange] = useState<string>('all')
  const [deliveryFilter, setDeliveryFilter] = useState<string>('all')
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false)
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({})

  // Pagination state (Compact 3-column responsive: 6, 9, or 12 cards per page)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [cardsPerPage, setCardsPerPage] = useState<number>(9)
  const servicesTopRef = useRef<HTMLDivElement>(null)
  const categoryChipsRef = useRef<HTMLDivElement>(null)
  const [canScrollCatsLeft, setCanScrollCatsLeft] = useState(false)
  const [canScrollCatsRight, setCanScrollCatsRight] = useState(true)

  const checkCategoryChipsScroll = () => {
    const el = categoryChipsRef.current
    if (!el) return
    setCanScrollCatsLeft(el.scrollLeft > 4)
    setCanScrollCatsRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }

  useEffect(() => {
    checkCategoryChipsScroll()
    const el = categoryChipsRef.current
    if (!el) return
    el.addEventListener('scroll', checkCategoryChipsScroll, { passive: true })
    window.addEventListener('resize', checkCategoryChipsScroll)
    return () => {
      el.removeEventListener('scroll', checkCategoryChipsScroll)
      window.removeEventListener('resize', checkCategoryChipsScroll)
    }
  }, [activeDivision])

  const scrollCategoryChips = (direction: 'left' | 'right') => {
    const el = categoryChipsRef.current
    if (!el) return
    el.scrollBy({ left: direction === 'left' ? -300 : 300, behavior: 'smooth' })
    setTimeout(checkCategoryChipsScroll, 320)
  }

  // Reset page when any filter or query changes
  useEffect(() => {
    setCurrentPage(1)
  }, [activeCategory, activeAudience, searchQuery, sortBy, priceRange, deliveryFilter])

  // Fetch live services from Supabase if connected
  useEffect(() => {
    fetch('/api/services?limit=2000')
      .then(res => res.json())
      .then(data => {
        if (data.services && data.services.length > 0) {
          const mapped: MarketplaceService[] = data.services.map((s: any) => {
            const catKey = mapCategoryToKey(s.category)
            return {
              id: String(s.id),
              title: s.title,
              slug: s.slug,
              category: catKey,
              categoryLabel: s.category || 'Specialized Service',
              shortDescription: s.short_description || s.description || 'Production-grade delivery with milestone walkthrough.',
              audiences: ['all', 'students', 'professionals', 'businesses'],
              deliveryDays: (s.delivery_days || 5) + 'd',
              deliveryDaysNum: s.delivery_days || 5,
              priceStarting: s.price_min ? '₹' + Number(s.price_min).toLocaleString('en-IN') : '₹15,000',
              priceRange: s.price_min && s.price_max ? `₹${Number(s.price_min).toLocaleString('en-IN')} - ₹${Number(s.price_max).toLocaleString('en-IN')}` : undefined,
              priceINR_Min: s.price_min ? Number(s.price_min) : undefined,
              priceINR_Max: s.price_max ? Number(s.price_max) : undefined,
              priceUSD: Math.round((s.price_min || 15000) / 83),
              isFeatured: !!s.is_featured,
              rating: s.rating || 4.9,
              totalOrders: s.total_orders || 160,
              icon: s.category || 'ai',
              gradient: 'from-[#0B2545] via-[#13315C] to-[#0A1F38]',
              coverTag: (s.category || 'OFFICIAL SERVICE').toUpperCase(),
              deliverables: ['Milestone project planning', 'Verified source artifacts & deliverables', 'Expert peer review & testing', 'Revision & walkthrough support'],
              featuredImage: s.featured_image || s.image_url || s.imageUrl || s.thumbnail || null,
            }
          })
          setDbServices(mapped)
        }
      })
      .catch(() => {})
  }, [])

  const currentServices = useMemo(() => {
    if (!dbServices || dbServices.length === 0) return ALL_MARKETPLACE_SERVICES

    const dbBySlug = new Map<string, MarketplaceService>()
    const dbByTitle = new Map<string, MarketplaceService>()
    for (const s of dbServices) {
      if (s.slug) dbBySlug.set(s.slug.toLowerCase(), s)
      if (s.title) dbByTitle.set(s.title.toLowerCase().trim(), s)
    }

    const merged: MarketplaceService[] = ALL_MARKETPLACE_SERVICES.map(base => {
      const match = (base.slug && dbBySlug.get(base.slug.toLowerCase())) || dbByTitle.get(base.title.toLowerCase().trim())
      if (match) {
        const resolvedImage = match.featuredImage || (match as any).imageUrl || base.featuredImage || (base as any).imageUrl || null
        return {
          ...base,
          ...match,
          isFeatured: base.isFeatured || match.isFeatured,
          totalOrders: Math.max(base.totalOrders || 0, match.totalOrders || 0),
          featuredImage: resolvedImage,
          imageUrl: resolvedImage,
          thumbnail: resolvedImage,
          icon: base.icon,
          gradient: base.gradient,
          coverTag: base.coverTag,
          deliverables: (base.deliverables && base.deliverables.length > 0) ? base.deliverables : match.deliverables,
        }
      }
      return base
    })

    const staticSlugs = new Set(ALL_MARKETPLACE_SERVICES.map(s => s.slug.toLowerCase()))
    const staticTitles = new Set(ALL_MARKETPLACE_SERVICES.map(s => s.title.toLowerCase().trim()))
    const categoryFallbackPoster: Record<string, string> = {
      cybersecurity: '/images/services/poster-148.jpg',
      software: '/images/services/poster-255.jpg',
      marketing: '/images/services/poster-580.jpg',
      legal: '/images/services/poster-581.jpg',
      academic: '/images/services/poster-885.jpg',
      business: '/images/services/poster-892.jpg',
      government: '/images/services/poster-921.jpg',
      technical: '/images/services/poster-965.jpg',
      datascience: '/images/services/poster-905.jpg',
      ai: '/images/services/poster-906.jpg',
      web3: '/images/services/poster-910.jpg',
      quantum: '/images/services/poster-911.jpg',
    }
    for (const d of dbServices) {
      if (!staticSlugs.has(d.slug.toLowerCase()) && !staticTitles.has(d.title.toLowerCase().trim())) {
        const guaranteedImg = d.featuredImage || categoryFallbackPoster[d.category] || '/images/services/poster-255.jpg'
        merged.unshift({ ...d, featuredImage: guaranteedImg, imageUrl: guaranteedImg })
      }
    }

    return merged
  }, [dbServices])

  const PRICE_OPTIONS = useMemo(() => [
    { key: 'all', label: 'All Budgets' },
    { key: 'under25k', label: currencyCode === 'INR' ? 'Under ₹25,000' : `Under ${formatPrice(300)}` },
    { key: '25kto100k', label: currencyCode === 'INR' ? '₹25,000 – ₹1,00,000' : `${formatPrice(300)} – ${formatPrice(1200)}` },
    { key: '100kplus', label: currencyCode === 'INR' ? '₹1,00,000+' : `${formatPrice(1200)}+` },
  ], [formatPrice, currencyCode])

  // Handle URL hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase().replace(/#/g, '')
      if (['ai', 'datascience', 'cybersecurity', 'quantum', 'web3', 'software', 'academic', 'technical', 'business', 'government', 'marketing', 'legal', 'design', 'other'].includes(hash)) {
        setActiveCategory(hash)
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setWishlist(prev => ({ ...prev, [id]: !prev[id] }))
  }

  // Dynamic Category Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: currentServices.length }
    for (const cat of SIDEBAR_CATEGORIES) {
      if (cat.key !== 'all') {
        counts[cat.key] = currentServices.filter(s => s.category === cat.key).length
      }
    }
    return counts
  }, [currentServices])

  // Filtered & sorted services
  const displayedServices = useMemo(() => {
    let list = currentServices.filter((svc) => {
      // Category filter
      const matchesCategory = activeCategory === 'all' || svc.category === activeCategory
      // Audience filter
      const matchesAudience = activeAudience === 'all' || svc.audiences.includes(activeAudience as any)
      // Search query
      const q = searchQuery.toLowerCase().trim()
      const matchesSearch =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        svc.categoryLabel.toLowerCase().includes(q) ||
        svc.coverTag.toLowerCase().includes(q) ||
        svc.deliverables.some(d => d.toLowerCase().includes(q))

      // Price range
      let matchesPrice = true
      const numPrice = svc.priceINR_Min || (svc.priceUSD ? svc.priceUSD * 83 : 0)
      if (priceRange === 'under25k') matchesPrice = numPrice < 25000
      else if (priceRange === '25kto100k') matchesPrice = numPrice >= 25000 && numPrice <= 100000
      else if (priceRange === '100kplus') matchesPrice = numPrice > 100000

      // Turnaround delivery
      let matchesDelivery = true
      if (deliveryFilter === 'urgent') matchesDelivery = svc.deliveryDaysNum <= 2
      else if (deliveryFilter === 'standard') matchesDelivery = svc.deliveryDaysNum >= 3 && svc.deliveryDaysNum <= 5
      else if (deliveryFilter === 'extended') matchesDelivery = svc.deliveryDaysNum >= 7

      return matchesCategory && matchesAudience && matchesSearch && matchesPrice && matchesDelivery
    })

    // Sorting
    list = [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.totalOrders - a.totalOrders
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'speed') return a.deliveryDaysNum - b.deliveryDaysNum
      if (sortBy === 'price_asc') {
        const pa = a.priceINR_Min || a.priceUSD * 83
        const pb = b.priceINR_Min || b.priceUSD * 83
        return pa - pb
      }
      if (sortBy === 'price_desc') {
        const pa = a.priceINR_Min || a.priceUSD * 83
        const pb = b.priceINR_Min || b.priceUSD * 83
        return pb - pa
      }
      // default: 'featured'
      if (a.isFeatured && !b.isFeatured) return -1
      if (!a.isFeatured && b.isFeatured) return 1
      return b.totalOrders - a.totalOrders
    })

    return list
  }, [currentServices, activeCategory, activeAudience, searchQuery, sortBy, priceRange, deliveryFilter])

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(displayedServices.length / cardsPerPage))
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages)

  const currentPageServices = useMemo(() => {
    const start = (safeCurrentPage - 1) * cardsPerPage
    return displayedServices.slice(start, start + cardsPerPage)
  }, [displayedServices, safeCurrentPage, cardsPerPage])

  const scrollToServicesTop = () => {
    if (servicesTopRef.current) {
      const yOffset = -90
      const y = servicesTopRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
  }

  const handlePageChange = (newPage: number) => {
    const clamped = Math.min(Math.max(1, newPage), totalPages)
    setCurrentPage(clamped)
    scrollToServicesTop()
  }

  const getPaginationNumbers = () => {
    const pages: (number | string)[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (safeCurrentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages)
      } else if (safeCurrentPage >= totalPages - 3) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, '...', safeCurrentPage - 1, safeCurrentPage, safeCurrentPage + 1, '...', totalPages)
      }
    }
    return pages
  }

  const resetAllFilters = () => {
    setActiveCategory('all')
    setActiveAudience('all')
    setPriceRange('all')
    setDeliveryFilter('all')
    setSearchQuery('')
    setSortBy('featured')
    history.replaceState(null, '', window.location.pathname)
  }

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeAudience !== 'all' ||
    priceRange !== 'all' ||
    deliveryFilter !== 'all' ||
    searchQuery.trim().length > 0

  const openQuoteForService = (serviceTitle: string) => {
    router.push(`/estimate?service=${encodeURIComponent(serviceTitle)}`)
  }

  const renderSidebarFilters = () => (
    <div className="space-y-6">
      {/* Categories Card */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Categories
          </h3>
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            {SIDEBAR_CATEGORIES.length - 1} Domains
          </span>
        </div>
        <div className="space-y-1">
          {SIDEBAR_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.key
            const count = categoryCounts[cat.key] ?? 0
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.key)
                  setMobileFilterOpen(false)
                  if (cat.key !== 'all') {
                    window.location.hash = cat.key
                  } else {
                    history.replaceState(null, '', window.location.pathname)
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B2545] text-white shadow-xs font-bold ring-1 ring-amber-400/40'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CategoryIcon category={cat.key} className="w-4 h-4 shrink-0" />
                  <span>{cat.label}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-medium ${
                    isSelected
                      ? 'bg-white/20 text-white font-bold'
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

      {/* Starting Budget Filter */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 px-1">
          Starting Budget
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_OPTIONS.map((opt) => {
            const isSelected = priceRange === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setPriceRange(opt.key)
                  setMobileFilterOpen(false)
                }}
                className={`px-2.5 py-2 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-2xs font-bold ring-1 ring-amber-400/30'
                    : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Turnaround / Delivery Speed Card */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 px-1">
          Turnaround Time
        </h3>
        <div className="space-y-1.5">
          {DELIVERY_OPTIONS.map((opt) => {
            const isSelected = deliveryFilter === opt.key
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setDeliveryFilter(opt.key)
                  setMobileFilterOpen(false)
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-2xs font-bold ring-1 ring-amber-400/30'
                    : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Active Filters Reset Button */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 font-semibold text-xs border border-slate-200 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset All Active Filters</span>
        </button>
      )}

      {/* Pinned Need a Custom Quote Card */}
      <div className="bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#0B2545] border border-amber-400/35 rounded-2xl p-5 shadow-md text-center relative overflow-hidden group text-white">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#0E9E83]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-[#FFB828] border border-amber-400/35 flex items-center justify-center mx-auto mb-3 shadow-2xs">
          <Zap className="w-5 h-5" aria-hidden="true" />
        </div>
        <h4 className="text-sm font-bold text-white mb-1.5">
          Need a Custom Quote?
        </h4>
        <p className="text-xs text-slate-200 leading-relaxed mb-4">
          Have unique or cross-disciplinary requirements? Get a transparent milestone quote in hours.
        </p>
        <Link
          href="/estimate?service=Custom%20Requirement"
          className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-[#FFB828] hover:bg-[#F59E0B] text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-[1.02]"
        >
          <span>Get Free Quote</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white dark:bg-[#070d19] text-slate-900 dark:text-slate-100 pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-24 relative overflow-x-clip font-sans" style={{ paddingTop: 'calc(var(--navbar-height, 195px) + 24px)' }}>
        {/* Signature Home Dot-Dot Background Pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
            backgroundSize: '24px 24px',
            opacity: 0.16,
          }}
        />
        {/* Soft atmospheric radial glow matching Home Hero */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-teal-100/40 via-sky-50/20 to-transparent blur-3xl pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back to Dashboard Navigation Banner when clicked from Dashboard */}
          {searchParams.get('from') === 'dashboard' && (
            <div className="mb-4 sm:mb-6 flex items-center justify-between flex-wrap gap-3 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-[#172B45] dark:text-white bg-white dark:bg-slate-900 border border-[#CBD5E1] dark:border-slate-700 shadow-[0_2px_10px_rgba(23,43,69,0.06)] hover:bg-[#159B83] hover:text-white hover:border-[#159B83] hover:shadow-[0_4px_16px_rgba(21,155,131,0.28)] transition-all duration-200 group cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </Link>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#159B83] dark:text-emerald-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800 px-3.5 py-1.5 rounded-full">
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Client Workspace Active</span>
              </span>
            </div>
          )}

          {/* Header Banner (Centered like Home Hero) */}
          <div className="mb-8 md:mb-10 text-center max-w-4xl mx-auto pt-4 sm:pt-6">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/60 px-3.5 py-1.5 rounded-full shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] dark:bg-emerald-400" />
                <span>Verified Technical Services Catalog</span>
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                • {currentServices.length} Services Available
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Explore <span className="text-[#0E9E83] dark:text-emerald-400">Specialized Services</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 mt-3 max-w-3xl mx-auto leading-relaxed">
              Browse transparent, milestone-protected solutions across Artificial Intelligence, Data Science, Engineering, Academic Research, Business Consulting, Creative Design, and Legal Advisory.
            </p>

            {/* Two-Division Switcher: Saarthi Solution | Saarthi Craft */}
            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 p-1.5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_8px_24px_rgba(23,43,69,0.07)]">
              <button
                type="button"
                onClick={() => setActiveDivision('solution')}
                className={`inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  activeDivision === 'solution'
                    ? 'bg-[#172B45] text-white shadow-md shadow-[#172B45]/20 ring-1 ring-[#F2A900]/40'
                    : 'bg-transparent text-[#172B45] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[#159B83] dark:hover:text-emerald-400'
                }`}
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>Saarthi Solution</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveDivision('craft')}
                className={`inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  activeDivision === 'craft'
                    ? 'bg-[#159B83] text-white shadow-md shadow-[#159B83]/25 ring-1 ring-[#F2A900]/50'
                    : 'bg-transparent text-[#172B45] dark:text-slate-200 hover:bg-teal-50/70 dark:hover:bg-slate-800 hover:text-[#159B83] dark:hover:text-emerald-400'
                }`}
              >
                <Palette className="w-4 h-4" aria-hidden="true" />
                <span>Saarthi Craft</span>
              </button>
            </div>
          </div>

          {activeDivision === 'craft' ? (
            <SaarthiCraftCatalog onSelectCraftForQuote={openQuoteForService} />
          ) : (
          <>
          {/* Saarthi Solution Official Guidelines Banner (Expandable + Always Available) */}
          <DivisionGuidelinesCard
            division="solutions"
            variant="strip"
            className="mb-5"
          />

          {/* Search and Audience Top Bar */}
          <div className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across 1,209+ services, technologies, models, or deliverables..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 border border-slate-200 dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder:text-slate-400 dark:border-slate-700 text-sm focus:outline-none focus:border-[#0E9E83] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#0E9E83]/15 transition-all shadow-2xs"
              />
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                <Search className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Audience Tabs & Mobile Filter Button */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none w-full md:w-auto justify-between md:justify-start">
              {/* Mobile Filter Trigger Button (< lg only) */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#172B45] hover:bg-[#159B83] text-white text-xs font-bold transition-all shadow-xs cursor-pointer shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Filters &amp; Budget</span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-[#F2A900] animate-pulse" />
                )}
              </button>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {AUDIENCE_FILTERS.map((aud) => {
                  const isSelected = activeAudience === aud.key
                  return (
                    <button
                      key={aud.key}
                      type="button"
                      onClick={() => setActiveAudience(aud.key)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 border-transparent shadow-2xs'
                          : 'bg-white text-slate-700 border-slate-200 dark:bg-slate-800/60 dark:text-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{aud.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Anchor for smooth scrolling back to top */}
          <div ref={servicesTopRef} className="scroll-mt-28" />

          {/* Layout: Sidebar Filter (< lg drawer, >= lg sticky column) + Grid */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-7 items-start w-full">
            {/* Desktop Sticky Sidebar */}
            <aside
              className="hidden lg:block w-64 xl:w-72 shrink-0 sticky space-y-5 overflow-y-auto pr-1 scrollbar-thin"
              style={{
                top: 'calc(var(--navbar-height, 148px) + 16px)',
                maxHeight: 'calc(100vh - var(--navbar-height, 148px) - 32px)',
              }}
            >
              {renderSidebarFilters()}
            </aside>

            {/* Main Listing Area */}
            <div className="flex-1 w-full min-w-0 space-y-5">
              {/* Controls bar: Results Count + Page info + Per-page selector + Sort */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {displayedServices.length} Services
                  </span>
                  {displayedServices.length > 0 && (
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      • Showing {(safeCurrentPage - 1) * cardsPerPage + 1}–{Math.min(safeCurrentPage * cardsPerPage, displayedServices.length)} (Page {safeCurrentPage}/{totalPages})
                    </span>
                  )}
                  {activeCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory('all')}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0B2545] text-white cursor-pointer hover:bg-slate-800 transition-colors"
                    >
                      <span className="capitalize">{activeCategory}</span>
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-3 ml-auto flex-wrap">
                  {/* Per-Page Selector (Quick 3-column control) */}
                  <div className="hidden sm:flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Per page:</span>
                    {[6, 9, 12].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => {
                          setCardsPerPage(num)
                          setCurrentPage(1)
                          scrollToServicesTop()
                        }}
                        className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                          cardsPerPage === num
                            ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-2xs'
                            : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>

                  {/* Sort Selector */}
                  <div className="flex items-center gap-1.5">
                    <label htmlFor="desktop-sort" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Sort:
                    </label>
                    <select
                      id="desktop-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 cursor-pointer shadow-2xs"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Horizontal Category Chips Row with Left / Right Scroll Arrows */}
              <div className="flex items-center gap-2 w-full min-w-0">
                <button
                  type="button"
                  onClick={() => scrollCategoryChips('left')}
                  disabled={!canScrollCatsLeft}
                  aria-label="Scroll categories left"
                  title="Scroll Left"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#159B83] dark:hover:bg-emerald-600 text-[#172B45] dark:text-slate-200 hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#159B83] dark:hover:border-emerald-600 shadow-xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <div
                  ref={categoryChipsRef}
                  className="flex-1 flex items-center gap-1.5 overflow-x-auto py-0.5 scrollbar-none min-w-0 scroll-smooth"
                >
                  {SIDEBAR_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.key
                    const count = categoryCounts[cat.key] ?? 0
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.key)
                          if (cat.key !== 'all') {
                            window.location.hash = cat.key
                          } else {
                            history.replaceState(null, '', window.location.pathname)
                          }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border flex items-center gap-1.5 shrink-0 ${
                          isActive
                            ? 'bg-[#0B2545] border-[#0B2545] text-white ring-1 ring-amber-400/40 shadow-2xs'
                            : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <CategoryIcon category={cat.key} className="w-3.5 h-3.5 shrink-0" />
                        <span>{cat.label}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'}`}>
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => scrollCategoryChips('right')}
                  disabled={!canScrollCatsRight}
                  aria-label="Scroll categories right"
                  title="Scroll Right"
                  className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 hover:bg-[#159B83] dark:hover:bg-emerald-600 text-[#172B45] dark:text-slate-200 hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#159B83] dark:hover:border-emerald-600 shadow-xs flex items-center justify-center shrink-0 transition-all active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>

              {/* Empty State */}
              {displayedServices.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-900/90 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-lg mx-auto shadow-xs">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <Search className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No matching services found</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 leading-relaxed">
                    Try adjusting your category, price range, or search terms. We also create bespoke solutions for specific technical requirements.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                /* Services Cards Grid (Compact 3-Column Layout) */
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 w-full">
                    {currentPageServices.map((svc) => {
                      const isFavorited = Boolean(wishlist[svc.id])

                      return (
                        <div
                          key={svc.id}
                          className="group relative rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#0E9E83]/80 dark:hover:border-emerald-500/80 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-black/50 transition-all duration-300 hover:-translate-y-1 w-full text-left"
                        >
                        {/* 1:1 Aspect Ratio Square Image Container linking to Service Detail Page */}
                        <div className="relative w-full aspect-square bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800 group-hover:border-[#0E9E83]/40 transition-colors">
                          <Link
                            href={`/services/${svc.slug}`}
                            aria-label={`View full details for ${svc.title}`}
                            className="block w-full h-full relative"
                          >
                            {/* Graceful brand poster fallback (shown immediately while loading or if poster unavailable) */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#0A1F38] flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none">
                              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-2.5 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                <CategoryIcon category={svc.category} className="w-7 h-7" />
                              </div>
                              <span className="text-[8px] sm:text-[9px] uppercase font-mono tracking-widest text-teal-300/90 font-semibold mb-1">
                                KARYA SAARTHI • OFFICIAL
                              </span>
                              <h4 className="text-xs sm:text-sm font-black text-white leading-tight drop-shadow-sm line-clamp-2 px-2">
                                {svc.coverTag || svc.title}
                              </h4>
                              <div className="absolute -top-12 -right-12 w-32 h-32 bg-teal-400/10 rounded-full blur-2xl" />
                            </div>

                            {/* 1:1 Square Image (object-cover prevents stretching; no-referrer ensures Google Drive CDN loads reliably) */}
                            {svc.featuredImage && (
                              <img
                                src={svc.featuredImage}
                                alt={svc.title}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="relative z-[1] w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => { e.currentTarget.style.display = 'none' }}
                              />
                            )}
                          </Link>

                          {/* Top row: Featured badge + Heart wishlist toggle */}
                          <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between z-10 pointer-events-none">
                            {svc.isFeatured ? (
                              <span className="inline-flex items-center gap-1 bg-[#FFB828] text-slate-950 font-extrabold text-[9px] tracking-wide uppercase px-2 py-0.5 rounded-sm shadow-md">
                                <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                                <span>Featured</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-md text-white/95 text-[9px] font-semibold px-2 py-0.5 rounded-sm border border-white/15">
                                <CategoryIcon category={svc.category} className="w-2.5 h-2.5" />
                                <span>{svc.categoryLabel}</span>
                              </span>
                            )}

                            {/* Wishlist Heart Button */}
                            <button
                              type="button"
                              onClick={(e) => toggleWishlist(svc.id, e)}
                              className={`pointer-events-auto w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
                                isFavorited
                                  ? 'bg-rose-500 text-white scale-110'
                                  : 'bg-black/55 hover:bg-black/75 text-white/90 hover:text-white backdrop-blur-md border border-white/15'
                              }`}
                              title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                              aria-label="Wishlist"
                            >
                              <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Compact Card Body */}
                        <div className="p-3.5 flex-1 flex flex-col justify-between">
                          <div>
                            {/* Rating and Price Header */}
                            <div className="flex items-center justify-between text-xs mb-2">
                              <span className="flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200">
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" /> {svc.rating} <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">({svc.totalOrders})</span>
                              </span>
                              <span className="font-extrabold text-[#0E9E83] dark:text-emerald-400 text-xs">
                                {currencyCode === 'INR'
                                  ? (svc.priceRange ? svc.priceRange : `Starts ${svc.priceStarting || '₹10,000'}`)
                                  : `Starts ${formatPrice(svc.priceUSD)}`}
                              </span>
                            </div>

                            <Link href={`/services/${svc.slug}`} className="block group/title">
                              <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white group-hover:text-[#0E9E83] group-hover/title:text-[#0E9E83] dark:group-hover:text-emerald-400 transition-colors mb-1.5 leading-snug line-clamp-2 min-h-[2.1rem]" title={svc.title}>
                                {svc.title}
                              </h3>
                            </Link>

                            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-2.5 line-clamp-2">
                              {svc.shortDescription}
                            </p>

                            {/* Deliverables snippet */}
                            <div className="space-y-1 mb-3">
                              {svc.deliverables.slice(0, 2).map((del, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[10px] text-slate-600 dark:text-slate-300 truncate">
                                  <Check className="w-3 h-3 text-[#0E9E83] dark:text-emerald-400 shrink-0" aria-hidden="true" />
                                  <span className="truncate">{del}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Card Footer: Category pill + delivery badge + Detailed View CTA */}
                          <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1.5">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded capitalize truncate max-w-[95px] sm:max-w-[110px]">
                                {svc.categoryLabel}
                              </span>
                              <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-0.5 shrink-0">
                                <Clock className="w-3 h-3" aria-hidden="true" />
                                <span>{svc.deliveryDays}</span>
                              </span>
                            </div>

                            <Link
                              href={`/services/${svc.slug}`}
                              className="group/btn inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ff7a3d] hover:bg-[#159B83] active:bg-[#172B45] text-white font-bold text-xs shadow-2xs hover:shadow-md hover:shadow-[#159B83]/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                            >
                              <span>View Details</span>
                              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Modern Pagination Controls (Option 1) */}
                {totalPages > 1 && (
                  <div className="mt-8 pt-6 border-t border-slate-200/90 dark:border-slate-800 flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      {/* Summary & Per-Page Selector */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                        <span>
                          Showing <strong className="text-slate-900 dark:text-white font-bold">{(safeCurrentPage - 1) * cardsPerPage + 1}–{Math.min(safeCurrentPage * cardsPerPage, displayedServices.length)}</strong> of <strong className="text-slate-900 dark:text-white font-bold">{displayedServices.length.toLocaleString('en-IN')}</strong> services
                        </span>
                        <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">•</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-500 dark:text-slate-400 font-semibold">Per page:</span>
                          {[6, 9, 12].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => {
                                setCardsPerPage(num)
                                setCurrentPage(1)
                                scrollToServicesTop()
                              }}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                                cardsPerPage === num
                                  ? 'bg-[#0B2545] border-[#0B2545] text-white shadow-2xs'
                                  : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Pagination Numbers with Previous / Next */}
                      <nav aria-label="Services pagination" className="flex items-center gap-1.5 flex-wrap justify-center">
                        {/* Previous Button */}
                        <button
                          type="button"
                          onClick={() => handlePageChange(safeCurrentPage - 1)}
                          disabled={safeCurrentPage === 1}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer shadow-2xs hover:border-[#0E9E83] dark:hover:border-emerald-500"
                          aria-label="Previous Page"
                        >
                          <span>←</span>
                          <span className="hidden sm:inline">Previous</span>
                        </button>

                        {/* Page Numbers */}
                        {getPaginationNumbers().map((p, idx) => {
                          if (p === '...') {
                            return (
                              <span key={`ellipsis-${idx}`} className="px-2 py-1 text-slate-400 dark:text-slate-500 text-xs font-bold select-none">
                                ...
                              </span>
                            )
                          }
                          const isCurrent = p === safeCurrentPage
                          return (
                            <button
                              key={`page-${p}`}
                              type="button"
                              onClick={() => handlePageChange(Number(p))}
                              className={`min-w-8 h-8 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center justify-center ${
                                isCurrent
                                  ? 'bg-[#0B2545] border-[#0B2545] text-white ring-1 ring-amber-400/40 shadow-xs'
                                  : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white shadow-2xs'
                              }`}
                              aria-current={isCurrent ? 'page' : undefined}
                            >
                              {p}
                            </button>
                          )
                        })}

                        {/* Next Button */}
                        <button
                          type="button"
                          onClick={() => handlePageChange(safeCurrentPage + 1)}
                          disabled={safeCurrentPage === totalPages}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer shadow-2xs hover:border-[#0E9E83] dark:hover:border-emerald-500"
                          aria-label="Next Page"
                        >
                          <span className="hidden sm:inline">Next</span>
                          <span>→</span>
                        </button>
                      </nav>

                      {/* Quick Jump to Page */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <span>Go to:</span>
                        <input
                          type="number"
                          min={1}
                          max={totalPages}
                          defaultValue={safeCurrentPage}
                          key={safeCurrentPage}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const val = parseInt((e.target as HTMLInputElement).value)
                              if (!isNaN(val)) handlePageChange(val)
                            }
                          }}
                          className="w-14 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs text-center font-bold focus:outline-none focus:border-[#0E9E83] dark:focus:border-emerald-500 focus:ring-1 focus:ring-[#0E9E83] dark:focus:ring-emerald-500"
                        />
                        <span className="text-slate-400 dark:text-slate-500 font-mono">/ {totalPages}</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            </div>
          </div>

          {/* Complete Saarthi Solutions Official Guidelines (Section 2) */}
          <DivisionGuidelinesCard
            division="solutions"
            variant="full"
            className="mt-10"
          />
          </>
          )}
        </div>
      </main>

      {/* ── Mobile Filters Slide-Over Drawer (< lg) ────────────────────────── */}
      {mobileFilterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden bg-slate-900/60 backdrop-blur-sm flex justify-end"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-full max-w-xs sm:max-w-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-full shadow-2xl flex flex-col p-5 overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
              <h2 className="text-base font-bold text-[#172B45] dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#159B83]" aria-hidden="true" />
                <span>Filters &amp; Budget</span>
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-sm cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              {renderSidebarFilters()}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={resetAllFilters}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-center cursor-pointer"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#159B83] hover:bg-[#172B45] text-xs font-bold text-white text-center shadow-xs cursor-pointer"
              >
                Apply Filters ({displayedServices.length})
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white dark:bg-[#070d19]" />}>
      <ServicesMarketplace />
    </Suspense>
  )
}
