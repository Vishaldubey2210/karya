'use client'

import { useState, useMemo, useEffect, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import EstimateModal from '@/components/EstimateModal'
import { useLanguage } from '@/context/LanguageContext'
import { useCurrency } from '@/context/CurrencyContext'

export interface MarketplaceService {
  id: string
  title: string
  slug: string
  category: 'academic' | 'technical' | 'business' | 'government' | 'design' | 'marketing' | 'legal' | 'other'
  categoryLabel: string
  shortDescription: string
  audiences: ('all' | 'students' | 'professionals' | 'businesses' | 'government')[]
  deliveryDays: string
  deliveryDaysNum: number
  priceStarting?: string
  priceUSD: number
  isFeatured?: boolean
  rating: number
  totalOrders: number
  icon: string
  gradient: string
  coverTag: string
  deliverables: string[]
}

const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = [
  // ── 1. GOVERNMENT & LEGAL SERVICES (Seen in Image 1) ──
  {
    id: 'govt-drafting',
    title: 'Legislative Drafting & Policy Support',
    slug: 'legislative-drafting-support',
    category: 'government',
    categoryLabel: 'Government',
    shortDescription: 'Well-crafted laws, policy guidelines, and statutory amendment frameworks formulated for institutional precision and legislative rigor.',
    audiences: ['all', 'government', 'businesses'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$450',
    priceUSD: 450,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 184,
    icon: '🏛️',
    gradient: 'from-amber-700 via-yellow-600 to-amber-900',
    coverTag: 'LEGISLATIVE DRAFTING',
    deliverables: ['Statutory drafting matrix', 'Clause-by-clause commentary', 'Comparative jurisdiction audit', 'Legal scrutiny note'],
  },
  {
    id: 'acad-policy-brief',
    title: 'Policy Brief & Evidence-Based Research Writing',
    slug: 'policy-brief-writing',
    category: 'academic',
    categoryLabel: 'Academic',
    shortDescription: 'Clear, evidence-based policy briefs that synthesize empirical data into actionable recommendations for executives and decision-makers.',
    audiences: ['all', 'students', 'government', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$320',
    priceUSD: 320,
    isFeatured: true,
    rating: 5.0,
    totalOrders: 242,
    icon: '📜',
    gradient: 'from-blue-700 via-indigo-700 to-slate-900',
    coverTag: 'POLICY BRIEF WRITING',
    deliverables: ['Executive policy memo', 'Empirical literature evidence', 'Stakeholder impact matrix', 'Visual infographics'],
  },
  {
    id: 'mkt-seo-growth',
    title: 'Technical SEO, International Architecture & Growth',
    slug: 'digital-marketing-seo',
    category: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Data-driven search visibility strategies, Schema.org semantic data, Core Web Vitals optimization, and high-converting acquisition funnels.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '3d',
    deliveryDaysNum: 3,
    priceStarting: '$280',
    priceUSD: 280,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 310,
    icon: '📈',
    gradient: 'from-emerald-700 via-teal-700 to-slate-900',
    coverTag: 'DIGITAL MARKETING & SEO',
    deliverables: ['Technical SEO audit', 'Schema.org JSON-LD scripts', 'Hreflang global mapping', 'Topical authority clusters'],
  },
  {
    id: 'govt-compliance',
    title: 'Public Policy Impact Assessment & Compliance Audit',
    slug: 'public-policy-impact-assessment',
    category: 'government',
    categoryLabel: 'Government',
    shortDescription: 'Rigorous impact evaluation analyzing socio-economic outcomes, regulatory conformity, and risk mitigation for public sector programs.',
    audiences: ['all', 'government', 'businesses'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '$520',
    priceUSD: 520,
    isFeatured: false,
    rating: 4.8,
    totalOrders: 96,
    icon: '⚖️',
    gradient: 'from-amber-800 via-stone-800 to-slate-950',
    coverTag: 'POLICY IMPACT ASSESSMENT',
    deliverables: ['Socio-economic impact model', 'Regulatory compliance audit', 'Stakeholder risk analysis', 'Final evaluation report'],
  },
  {
    id: 'legal-contracts',
    title: 'Commercial Contracts & NDA Legal Drafting',
    slug: 'commercial-contracts-nda',
    category: 'legal',
    categoryLabel: 'Legal',
    shortDescription: 'Enterprise master service agreements (MSA), bilateral NDAs, vendor contracts, and IP assignment deeds crafted for full enforceability.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '3d',
    deliveryDaysNum: 3,
    priceStarting: '$240',
    priceUSD: 240,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 420,
    icon: '⚖️',
    gradient: 'from-slate-700 via-slate-800 to-zinc-950',
    coverTag: 'COMMERCIAL LEGAL CONTRACTS',
    deliverables: ['Custom tailored agreement', 'Mutual NDA clause pack', 'IP protection covenants', 'Revision walkthrough session'],
  },

  // ── 2. ACADEMIC & RESEARCH SUPPORT ──
  {
    id: 'acad-thesis-doctoral',
    title: 'Master’s & Doctoral Thesis Comprehensive Guidance',
    slug: 'doctoral-thesis-guidance',
    category: 'academic',
    categoryLabel: 'Academic',
    shortDescription: 'End-to-end academic advisory covering thesis chapter formulation, theoretical foundations, qualitative framing, and viva voce rehearsal.',
    audiences: ['all', 'students'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '$490',
    priceUSD: 490,
    isFeatured: true,
    rating: 5.0,
    totalOrders: 560,
    icon: '🎓',
    gradient: 'from-blue-800 via-indigo-900 to-slate-950',
    coverTag: 'THESIS & DISSERTATION',
    deliverables: ['Full chapter structuring', 'Theoretical & conceptual framework', 'Defense prep Q&A pack', '1-on-1 walkthrough session'],
  },
  {
    id: 'acad-research-paper',
    title: 'Research Paper Methodology & PRISMA Review',
    slug: 'research-paper-methodology',
    category: 'academic',
    categoryLabel: 'Academic',
    shortDescription: 'Methodologically verified literature review synthesis, statistical validation protocol, and citation formatting according to IEEE/APA/Harvard.',
    audiences: ['all', 'students', 'professionals'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '$290',
    priceUSD: 290,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 388,
    icon: '🔬',
    gradient: 'from-indigo-800 via-blue-900 to-slate-950',
    coverTag: 'RESEARCH METHODOLOGY',
    deliverables: ['PRISMA flow protocol', 'Citation matrix (Zotero/Mendeley)', 'Statistical justification note', 'LaTeX formatting'],
  },
  {
    id: 'acad-stats-modeling',
    title: 'Statistical Data Modeling & Simulation (SPSS, R, Python)',
    slug: 'statistical-data-modeling',
    category: 'academic',
    categoryLabel: 'Academic',
    shortDescription: 'Exploratory data analysis, hypothesis testing (ANOVA, regression, chi-square), SEM modeling, and reproducible computational notebooks.',
    audiences: ['all', 'students', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$260',
    priceUSD: 260,
    isFeatured: false,
    rating: 4.8,
    totalOrders: 295,
    icon: '📊',
    gradient: 'from-cyan-800 via-blue-900 to-slate-950',
    coverTag: 'DATA MODELING & SIMULATION',
    deliverables: ['Cleaned dataset & code', 'Reproducible Jupyter/R script', 'Statistical charts & tables', 'Interpretation narrative'],
  },
  {
    id: 'acad-assignment-help',
    title: 'Assignment Mentorship & Practical Projects',
    slug: 'assignment-mentorship-projects',
    category: 'academic',
    categoryLabel: 'Academic',
    shortDescription: 'Conceptual breakdowns, step-by-step problem-solving walkthroughs, and practical codebase demonstrations for engineering and business coursework.',
    audiences: ['all', 'students'],
    deliveryDays: '3d',
    deliveryDaysNum: 3,
    priceStarting: '$150',
    priceUSD: 150,
    isFeatured: false,
    rating: 4.7,
    totalOrders: 710,
    icon: '✍️',
    gradient: 'from-amber-700 via-orange-800 to-slate-950',
    coverTag: 'ACADEMIC MENTORSHIP',
    deliverables: ['Step-by-step walkthrough', 'Annotated source code / notes', 'Reference bibliography', 'Conceptual explanation'],
  },

  // ── 3. TECHNICAL & SOFTWARE DEVELOPMENT ──
  {
    id: 'tech-fullstack-web',
    title: 'Production Full-Stack Web Application Engineering',
    slug: 'fullstack-web-engineering',
    category: 'technical',
    categoryLabel: 'Technical',
    shortDescription: 'High-performance web applications built with Next.js 16, React 19, TypeScript, PostgreSQL databases, and modern cloud deployment architectures.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '$750',
    priceUSD: 750,
    isFeatured: true,
    rating: 5.0,
    totalOrders: 430,
    icon: '💻',
    gradient: 'from-cyan-700 via-blue-800 to-slate-950',
    coverTag: 'FULL-STACK WEB APPS',
    deliverables: ['Next.js 16 source repository', 'PostgreSQL database schema', 'Authentication & RBAC', 'Production cloud deployment'],
  },
  {
    id: 'tech-api-microservices',
    title: 'Custom REST & GraphQL API Architecture',
    slug: 'custom-api-architecture',
    category: 'technical',
    categoryLabel: 'Technical',
    shortDescription: 'Scalable backend endpoints, webhook integrations, payment gateways (Stripe/Razorpay), Redis caching, and automated Docker orchestration.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '$420',
    priceUSD: 420,
    isFeatured: false,
    rating: 4.9,
    totalOrders: 215,
    icon: '⚙️',
    gradient: 'from-purple-800 via-indigo-900 to-slate-950',
    coverTag: 'API & BACKEND ENGINES',
    deliverables: ['Documented REST/GraphQL API', 'Postman / Swagger collection', 'Rate limiting & Auth middleware', 'Docker compose setup'],
  },
  {
    id: 'tech-mobile-app',
    title: 'Cross-Platform Mobile App (React Native / Flutter)',
    slug: 'mobile-app-development',
    category: 'technical',
    categoryLabel: 'Technical',
    shortDescription: 'Native iOS & Android mobile applications engineered with seamless UI fluid animations, offline caching, and push notification sync.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '$950',
    priceUSD: 950,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 160,
    icon: '📱',
    gradient: 'from-blue-700 via-violet-800 to-slate-950',
    coverTag: 'MOBILE APP ENGINEERING',
    deliverables: ['iOS & Android codebase', 'App store submission build', 'API synchronization layer', 'UI component documentation'],
  },

  // ── 4. BUSINESS & STRATEGY ──
  {
    id: 'biz-plan-projections',
    title: 'Investor-Ready Business Plan & 5-Year Financials',
    slug: 'business-plan-financials',
    category: 'business',
    categoryLabel: 'Business',
    shortDescription: 'Institutional business plans featuring unit economics, cash-flow projections, break-even analysis, and market landscape benchmarking.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '$380',
    priceUSD: 380,
    isFeatured: true,
    rating: 4.9,
    totalOrders: 275,
    icon: '💼',
    gradient: 'from-emerald-800 via-teal-900 to-slate-950',
    coverTag: 'BUSINESS PLANNING',
    deliverables: ['Comprehensive business plan PDF', 'Dynamic Excel financial model', 'Executive summary memo', 'TAM/SAM/SOM market sizing'],
  },
  {
    id: 'biz-pitch-deck',
    title: 'Seed & Series-A Pitch Deck Design & Storytelling',
    slug: 'investor-pitch-deck',
    category: 'business',
    categoryLabel: 'Business',
    shortDescription: 'High-conviction slide decks engineered for venture capital and angel investor scrutiny, combining clean typography with sharp narratives.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$310',
    priceUSD: 310,
    isFeatured: false,
    rating: 5.0,
    totalOrders: 340,
    icon: '🎯',
    gradient: 'from-amber-700 via-yellow-800 to-slate-950',
    coverTag: 'INVESTOR PITCH DECKS',
    deliverables: ['12-16 slide investor deck', 'Editable Figma / Pitch file', 'Speaker script notes', 'One-pager teaser document'],
  },
  {
    id: 'biz-market-research',
    title: 'Global Market Intelligence & Competitor Landscaping',
    slug: 'market-intelligence-research',
    category: 'business',
    categoryLabel: 'Business',
    shortDescription: 'In-depth secondary research analyzing international industry trends, barrier to entry, pricing matrices, and customer acquisition channels.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '6d',
    deliveryDaysNum: 6,
    priceStarting: '$270',
    priceUSD: 270,
    isFeatured: false,
    rating: 4.8,
    totalOrders: 190,
    icon: '🌐',
    gradient: 'from-blue-900 via-slate-800 to-slate-950',
    coverTag: 'MARKET INTELLIGENCE',
    deliverables: ['Competitor benchmark matrix', 'Customer persona breakdown', 'Pricing landscape audit', 'Synthesis slide report'],
  },

  // ── 5. DESIGN & CREATIVE MEDIA ──
  {
    id: 'design-uiux-figma',
    title: 'Figma UI/UX Design System & Interactive Prototypes',
    slug: 'figma-uiux-design-system',
    category: 'design',
    categoryLabel: 'Design',
    shortDescription: 'Accessible digital product design complete with atomic design tokens, responsive auto-layout frames, and clickable developer handoff specs.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$340',
    priceUSD: 340,
    isFeatured: true,
    rating: 5.0,
    totalOrders: 290,
    icon: '🎨',
    gradient: 'from-pink-700 via-purple-800 to-slate-950',
    coverTag: 'UI/UX DESIGN SYSTEMS',
    deliverables: ['Figma design system file', 'Mobile & Desktop screen states', 'Interactive prototype link', 'Token specification sheet'],
  },
  {
    id: 'design-3d-video',
    title: '3D Product Rendering, Motion Graphics & Video Editing',
    slug: '3d-rendering-motion-graphics',
    category: 'design',
    categoryLabel: 'Design',
    shortDescription: 'Photorealistic 3D product visualizations, cinematic 4K promotional animations, and branded motion graphics for websites and social campaigns.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$290',
    priceUSD: 290,
    isFeatured: false,
    rating: 4.9,
    totalOrders: 210,
    icon: '🎬',
    gradient: 'from-fuchsia-800 via-rose-900 to-slate-950',
    coverTag: '3D VISUALIZATION & MOTION',
    deliverables: ['4K rendered animation video', 'High-res transparent renders', 'Source project files', 'Audio master track'],
  },

  // ── 6. MARKETING & CONTENT ──
  {
    id: 'mkt-content-authority',
    title: 'Technical Whitepapers & Content Authority Strategy',
    slug: 'technical-whitepapers-content',
    category: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Authoritative engineering whitepapers, in-depth documentation guides, and topical authority clusters designed for organic discoverability.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '$350',
    priceUSD: 350,
    isFeatured: false,
    rating: 4.9,
    totalOrders: 180,
    icon: '📝',
    gradient: 'from-teal-800 via-emerald-900 to-slate-950',
    coverTag: 'TECHNICAL WHITEPAPERS',
    deliverables: ['Comprehensive whitepaper PDF', 'Executive summary blog', 'Custom technical diagrams', 'Promotion snippet pack'],
  },
  {
    id: 'mkt-ads-campaigns',
    title: 'Google & Meta Conversion Ad Campaign Management',
    slug: 'google-meta-ad-campaigns',
    category: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Full-funnel paid acquisition architecture with conversion tracking setup, creative copy A/B tests, and negative keyword optimization.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '4d',
    deliveryDaysNum: 4,
    priceStarting: '$250',
    priceUSD: 250,
    isFeatured: false,
    rating: 4.8,
    totalOrders: 260,
    icon: '📣',
    gradient: 'from-orange-700 via-amber-800 to-slate-950',
    coverTag: 'PERFORMANCE MARKETING',
    deliverables: ['Audience targeting roadmap', 'Ad copy variations & creatives', 'Conversion pixel integration', 'Live dashboard setup'],
  },

  // ── 7. LEGAL & INTELLECTUAL PROPERTY ──
  {
    id: 'legal-terms-privacy',
    title: 'GDPR / DPDP Compliant Terms of Service & Privacy Policy',
    slug: 'gdpr-terms-privacy-compliance',
    category: 'legal',
    categoryLabel: 'Legal',
    shortDescription: 'Tailored legal agreements drafted to comply with Indian DPDP Act, EU GDPR, and California CCPA for web apps, platforms, and SaaS products.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '3d',
    deliveryDaysNum: 3,
    priceStarting: '$210',
    priceUSD: 210,
    isFeatured: false,
    rating: 4.9,
    totalOrders: 310,
    icon: '📜',
    gradient: 'from-slate-700 via-blue-900 to-slate-950',
    coverTag: 'PRIVACY & LEGAL COMPLIANCE',
    deliverables: ['Custom Terms of Service', 'Privacy Policy & Cookie notice', 'Data processing addendum (DPA)', 'Implementation guide'],
  },
  {
    id: 'legal-trademark-ip',
    title: 'Trademark Search & Intellectual Property Filing Guidance',
    slug: 'trademark-ip-filing-guidance',
    category: 'legal',
    categoryLabel: 'Legal',
    shortDescription: 'Comprehensive classification search across registries, conflict assessment, and formal application dossier preparation for brand names and logos.',
    audiences: ['all', 'businesses', 'professionals'],
    deliveryDays: '5d',
    deliveryDaysNum: 5,
    priceStarting: '$280',
    priceUSD: 280,
    isFeatured: false,
    rating: 4.8,
    totalOrders: 145,
    icon: '®️',
    gradient: 'from-indigo-900 via-slate-800 to-slate-950',
    coverTag: 'TRADEMARK & IP FILING',
    deliverables: ['Multi-class registry search report', 'Risk assessment evaluation', 'Application documentation dossier', 'Attorney filing roadmap'],
  },

  // ── 8. OTHER / ACCELERATED XPRESS ──
  {
    id: 'other-xpress-bugfix',
    title: 'Saarthi Xpress Emergency Code Debugging & Bug Fixes',
    slug: 'xpress-emergency-bug-fix',
    category: 'other',
    categoryLabel: 'Other',
    shortDescription: 'Fast-track emergency technical intervention for compilation failures, broken production deployments, database crashes, or urgent deadlines.',
    audiences: ['all', 'students', 'professionals', 'businesses'],
    deliveryDays: '24h',
    deliveryDaysNum: 1,
    priceStarting: '$120',
    priceUSD: 120,
    isFeatured: true,
    rating: 5.0,
    totalOrders: 820,
    icon: '⚡',
    gradient: 'from-amber-600 via-yellow-600 to-slate-950',
    coverTag: 'SAARTHI XPRESS 24H',
    deliverables: ['Root cause diagnosis', 'Tested Git patch / PR', 'Compilation verification', 'Follow-up debrief'],
  },
  {
    id: 'other-study-abroad',
    title: 'Study Abroad SOP, CV & Visa Portfolio Consulting',
    slug: 'study-abroad-visa-portfolio',
    category: 'other',
    categoryLabel: 'Other',
    shortDescription: 'Rigorous Statement of Purpose (SOP) refinement, academic CV formatting, and institutional recommendation letters for US, UK, and EU universities.',
    audiences: ['all', 'students'],
    deliveryDays: '4d',
    deliveryDaysNum: 4,
    priceStarting: '$190',
    priceUSD: 190,
    isFeatured: false,
    rating: 4.9,
    totalOrders: 490,
    icon: '✈️',
    gradient: 'from-cyan-700 via-teal-800 to-slate-950',
    coverTag: 'STUDY ABROAD & SOP',
    deliverables: ['Custom tailored SOP draft', 'Academic CV formatting', 'Letter of Recommendation (LOR) template', 'Revision review session'],
  },
]

const SIDEBAR_CATEGORIES = [
  { key: 'all', label: 'All Services', icon: '🏷️' },
  { key: 'academic', label: 'Academic', icon: '🎓' },
  { key: 'technical', label: 'Technical', icon: '💻' },
  { key: 'business', label: 'Business', icon: '💼' },
  { key: 'government', label: 'Government', icon: '🏛️' },
  { key: 'design', label: 'Design', icon: '🎨' },
  { key: 'marketing', label: 'Marketing', icon: '📣' },
  { key: 'legal', label: 'Legal', icon: '⚖️' },
  { key: 'other', label: 'Other', icon: '📦' },
]

const AUDIENCE_FILTERS = [
  { key: 'all', label: 'All Services', icon: '🏷️' },
  { key: 'students', label: 'For Students', icon: '🎓' },
  { key: 'professionals', label: 'For Professionals', icon: '👨‍💼' },
  { key: 'businesses', label: 'For Businesses', icon: '🏢' },
  { key: 'government', label: 'For Government', icon: '🏛️' },
]

const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured First' },
  { key: 'popular', label: 'Most Popular' },
  { key: 'speed', label: 'Fastest Delivery' },
  { key: 'rating', label: 'Highest Rated' },
  { key: 'price_asc', label: 'Price: Low to High' },
  { key: 'price_desc', label: 'Price: High to Low' },
]

// Dynamic PRICE_OPTIONS defined inside component

const DELIVERY_OPTIONS = [
  { key: 'all', label: 'All Timelines' },
  { key: 'urgent', label: '⚡ Urgent (≤ 48h)' },
  { key: 'standard', label: 'Standard (3 – 5d)' },
  { key: 'extended', label: 'Comprehensive (7d+)' },
]

function ServicesMarketplace() {
  const { t } = useLanguage()
  const { formatPrice, currencyCode, currencySymbol } = useCurrency()

  const PRICE_OPTIONS = useMemo(() => [
    { key: 'all', label: 'All Budgets' },
    { key: 'under200', label: `Under ${formatPrice(200)}` },
    { key: '200to400', label: `${formatPrice(200)} – ${formatPrice(400)}` },
    { key: '400plus', label: `${formatPrice(400)}+` },
  ], [formatPrice])
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [activeAudience, setActiveAudience] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<string>('featured')
  const [priceRange, setPriceRange] = useState<string>('all')
  const [deliveryFilter, setDeliveryFilter] = useState<string>('all')
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false)
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({})
  const [estimateOpen, setEstimateOpen] = useState(false)
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>('')

  // Handle URL hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase().replace(/#/g, '')
      if (['academic', 'technical', 'business', 'government', 'design', 'marketing', 'legal', 'other'].includes(hash)) {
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
    const counts: Record<string, number> = { all: ALL_MARKETPLACE_SERVICES.length }
    for (const cat of SIDEBAR_CATEGORIES) {
      if (cat.key !== 'all') {
        counts[cat.key] = ALL_MARKETPLACE_SERVICES.filter(s => s.category === cat.key).length
      }
    }
    return counts
  }, [])

  // Filtered & sorted services
  const displayedServices = useMemo(() => {
    let list = ALL_MARKETPLACE_SERVICES.filter((svc) => {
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
      const numPrice = svc.priceStarting ? parseInt(svc.priceStarting.replace(/[^0-9]/g, '')) || 0 : 0
      if (priceRange === 'under200') matchesPrice = numPrice > 0 && numPrice < 200
      else if (priceRange === '200to400') matchesPrice = numPrice >= 200 && numPrice <= 400
      else if (priceRange === '400plus') matchesPrice = numPrice > 400

      // Turnaround delivery
      let matchesDelivery = true
      if (deliveryFilter === 'urgent') matchesDelivery = svc.deliveryDaysNum <= 2
      else if (deliveryFilter === 'standard') matchesDelivery = svc.deliveryDaysNum >= 3 && svc.deliveryDaysNum <= 5
      else if (deliveryFilter === 'extended') matchesDelivery = svc.deliveryDaysNum >= 7

      return matchesCategory && matchesAudience && matchesSearch && matchesPrice && matchesDelivery
    })

    // Sorting
    list = [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.isFeatured && !b.isFeatured) return -1
        if (!a.isFeatured && b.isFeatured) return 1
        return b.totalOrders - a.totalOrders
      }
      if (sortBy === 'popular') return b.totalOrders - a.totalOrders
      if (sortBy === 'speed') return a.deliveryDaysNum - b.deliveryDaysNum
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'price_asc') {
        const pA = a.priceStarting ? parseInt(a.priceStarting.replace(/[^0-9]/g, '')) || 0 : 0
        const pB = b.priceStarting ? parseInt(b.priceStarting.replace(/[^0-9]/g, '')) || 0 : 0
        return pA - pB
      }
      if (sortBy === 'price_desc') {
        const pA = a.priceStarting ? parseInt(a.priceStarting.replace(/[^0-9]/g, '')) || 0 : 0
        const pB = b.priceStarting ? parseInt(b.priceStarting.replace(/[^0-9]/g, '')) || 0 : 0
        return pB - pA
      }
      return 0
    })

    return list
  }, [activeCategory, activeAudience, searchQuery, sortBy, priceRange, deliveryFilter])

  const openQuoteForService = (title: string) => {
    setSelectedServiceForQuote(title)
    setEstimateOpen(true)
  }

  const hasActiveFilters =
    activeCategory !== 'all' ||
    activeAudience !== 'all' ||
    searchQuery !== '' ||
    priceRange !== 'all' ||
    deliveryFilter !== 'all' ||
    sortBy !== 'featured'

  const resetAllFilters = () => {
    setActiveCategory('all')
    setActiveAudience('all')
    setSearchQuery('')
    setPriceRange('all')
    setDeliveryFilter('all')
    setSortBy('featured')
    history.replaceState(null, '', window.location.pathname)
  }

  // Sidebar filter controls (shared between sticky desktop sidebar and mobile drawer)
  const renderFilterControls = () => (
    <div className="space-y-5">
      {/* Categories Card with Count Badges */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3.5 px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Categories
          </h3>
          <span className="text-[11px] font-mono font-bold text-slate-400">
            {SIDEBAR_CATEGORIES.length - 1} Domains
          </span>
        </div>

        <nav className="space-y-1" aria-label="Service Categories">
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
                  setMobileFilterOpen(false)
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer group ${
                  isActive
                    ? 'bg-[#0B2545] text-white shadow-xs ring-1 ring-amber-400/40 font-bold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-base shrink-0">{cat.icon}</span>
                  <span className="truncate">{cat.label}</span>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold shrink-0 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Budget / Price Filter Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 px-1">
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
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-700'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Turnaround / Delivery Speed Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 px-1">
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
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-700'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <span className="text-amber-300 text-xs font-bold">✓</span>}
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
          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-semibold text-xs border border-slate-200 hover:border-rose-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <span>✕</span>
          <span>Reset All Active Filters</span>
        </button>
      )}

      {/* Pinned Need a Custom Quote Card (Navy Blue #0B2545 with Gold #FFB828 button) */}
      <div className="bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#0B2545] border border-amber-400/35 rounded-2xl p-5 shadow-md text-center relative overflow-hidden group text-white">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#0E9E83]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-[#FFB828] border border-amber-400/35 flex items-center justify-center text-xl mx-auto mb-3 shadow-2xs">
          ⚡
        </div>
        <h4 className="text-sm font-bold text-white mb-1.5">
          Need a Custom Quote?
        </h4>
        <p className="text-xs text-slate-200 leading-relaxed mb-4">
          Have unique or cross-disciplinary requirements? Get a transparent milestone quote in hours.
        </p>
        <button
          type="button"
          onClick={() => openQuoteForService('Custom Requirement')}
          className="w-full py-2.5 px-4 rounded-xl bg-[#FFB828] hover:bg-[#F59E0B] text-slate-950 font-bold text-xs shadow-md transition-all hover:scale-[1.02] cursor-pointer"
        >
          Get Free Quote →
        </button>
      </div>

      {/* Live Production Portal Verification Card */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 text-xs text-slate-600 shadow-xs">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-slate-800">Live Production Portal</span>
          <span className="text-[#0E9E83]">🌐</span>
        </div>
        <p className="text-[11px] text-slate-500 mb-2.5">
          Browse live catalog &amp; client reviews on our official domain.
        </p>
        <a
          href="https://www.karyasaarthi.com/services"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0E9E83] hover:text-[#0B856E] font-semibold inline-flex items-center gap-1 hover:underline"
        >
          <span>Open karyasaarthi.com/services</span>
          <span>↗</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50/60 text-slate-900 pt-28 md:pt-36 pb-24 relative overflow-x-clip font-sans">
        {/* Subtle dot-pattern grid matching Home Hero */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none -z-10"
        />
        {/* Ambient atmospheric backdrop lighting */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-teal-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none -z-10"
        />

        {/* ── TOP HERO HEADER SECTION ── */}
        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
          <div className="bg-gradient-to-b from-white via-slate-50/70 to-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs relative overflow-hidden text-center">
            {/* Ambient inner glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-50 border border-teal-200/90 text-teal-800 shadow-2xs mb-4 relative z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] animate-pulse" />
              <span className="tracking-wider uppercase text-[11px]">SERVICE MARKETPLACE • 100% VERIFIED SOLUTIONS</span>
            </div>

            {/* Main title: Professional Services */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-3 leading-tight relative z-10">
              Professional <span className="text-[#0E9E83]">Services</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed mb-6 relative z-10">
              Thesis Writing, Web Development, Digital Marketing &amp; Research Support - All Under One Platform
            </p>

            {/* Audience Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-6 relative z-10">
              {AUDIENCE_FILTERS.map((aud) => {
                const isActive = activeAudience === aud.key
                return (
                  <button
                    key={aud.key}
                    type="button"
                    onClick={() => setActiveAudience(aud.key)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                      isActive
                        ? 'bg-[#0B2545] text-white shadow-sm ring-2 ring-amber-400/50 scale-105'
                        : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <span>{aud.icon}</span>
                    <span>{aud.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative z-10">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none">
                🔍
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 100+ services - thesis, web development, legal drafting, marketing..."
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 focus:bg-white text-slate-900 text-sm sm:text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-sm p-1 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── TWO-COLUMN MARKETPLACE BODY (STICKY SIDEBAR + RESPONSIVE GRID) ── */}
        <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start w-full">
            {/* ── DESKTOP STICKY SIDEBAR (Never leaves empty gap, sticky at top-36 below navbar) ── */}
            <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-36 self-start max-h-[calc(100vh-10rem)] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-slate-200">
              {renderFilterControls()}
            </aside>

            {/* ── RIGHT MAIN MARKETPLACE CONTENT ── */}
            <div className="flex-1 min-w-0 w-full space-y-6">
              {/* Mobile Filter Toggle Button Bar (< lg) */}
              <div className="flex lg:hidden items-center justify-between p-3.5 bg-white border border-slate-200/90 rounded-2xl shadow-xs">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    {displayedServices.length} Services
                  </span>
                  {activeCategory !== 'all' && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 capitalize">
                      {activeCategory}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B2545] text-white text-xs font-bold shadow-xs cursor-pointer"
                >
                  <span>⚙️</span>
                  <span>Filter &amp; Categories</span>
                  {hasActiveFilters && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  )}
                </button>
              </div>

              {/* Desktop Header Bar: Results Count + Active Tags + Sort Dropdown */}
              <div className="hidden sm:flex items-center justify-between gap-4 pb-4 border-b border-slate-200/90 flex-wrap">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-lg font-extrabold text-slate-900">
                    {displayedServices.length} Services
                  </span>
                  <span className="text-xs text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full font-mono">
                    Showing catalog
                  </span>
                  {/* Active filter chips */}
                  {activeCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory('all')}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0B2545] text-white cursor-pointer hover:bg-slate-800 transition-colors"
                      title="Clear category filter"
                    >
                      <span className="capitalize">{activeCategory}</span>
                      <span>✕</span>
                    </button>
                  )}
                  {priceRange !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setPriceRange('all')}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-800 text-white cursor-pointer hover:bg-teal-900 transition-colors"
                      title="Clear price filter"
                    >
                      <span>{PRICE_OPTIONS.find(p => p.key === priceRange)?.label}</span>
                      <span>✕</span>
                    </button>
                  )}
                  {deliveryFilter !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setDeliveryFilter('all')}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-600 text-white cursor-pointer hover:bg-amber-700 transition-colors"
                      title="Clear turnaround filter"
                    >
                      <span>{DELIVERY_OPTIONS.find(d => d.key === deliveryFilter)?.label}</span>
                      <span>✕</span>
                    </button>
                  )}
                </div>

                {/* Sort Selector */}
                <div className="flex items-center gap-2 ml-auto">
                  <label htmlFor="desktop-sort" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Sort:
                  </label>
                  <select
                    id="desktop-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 cursor-pointer shadow-2xs"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Horizontal Category Chips Row (Quick-filter banner) */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none w-full min-w-0">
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
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-[#0B2545] border-[#0B2545] text-white ring-1 ring-amber-400/40 shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Empty State */}
              {displayedServices.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto shadow-xs">
                  <span className="text-4xl block mb-3">🔍</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">No matching services found</h3>
                  <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                    Try adjusting your category, price range, or search terms. We also create bespoke solutions for specific technical and academic requirements.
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
                /* Services Cards Grid - Fully Responsive Grid (1-col mobile, 2-col laptops/desktops, 3-col wide monitors) */
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 w-full">
                  {displayedServices.map((svc) => {
                    const isFavorited = Boolean(wishlist[svc.id])

                    return (
                      <div
                        key={svc.id}
                        className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-[#0E9E83]/80 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 hover:-translate-y-1.5 w-full"
                      >
                        {/* Top Banner Cover Visual */}
                        <div className={`relative h-44 w-full bg-gradient-to-br ${svc.gradient} p-4 flex flex-col justify-between overflow-hidden`}>
                          <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

                          {/* Top row: Featured badge + Heart wishlist toggle */}
                          <div className="flex items-center justify-between relative z-10">
                            {svc.isFeatured ? (
                              <span className="inline-flex items-center gap-1 bg-[#FFB828] text-slate-950 font-extrabold text-[10px] tracking-wide uppercase px-2.5 py-0.5 rounded-md shadow-2xs">
                                <span>★</span>
                                <span>Featured</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 bg-black/40 backdrop-blur-md text-white/95 text-[10px] font-semibold px-2 py-0.5 rounded-md">
                                {svc.icon} {svc.categoryLabel}
                              </span>
                            )}

                            {/* Wishlist Heart Button */}
                            <button
                              type="button"
                              onClick={(e) => toggleWishlist(svc.id, e)}
                              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm ${
                                isFavorited
                                  ? 'bg-rose-500 text-white scale-110'
                                  : 'bg-black/40 hover:bg-black/60 text-white/90 hover:text-white backdrop-blur-xs'
                              }`}
                              title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                              aria-label="Wishlist"
                            >
                              <span className="text-xs">{isFavorited ? '❤️' : '🤍'}</span>
                            </button>
                          </div>

                          {/* Center Poster Title & Brand Watermark */}
                          <div className="relative z-10">
                            <span className="text-[9px] uppercase font-mono tracking-widest text-white/80 block mb-0.5">
                              KARYA SAARTHI • OFFICIAL
                            </span>
                            <h4 className="text-base sm:text-lg font-black text-white leading-tight drop-shadow-md">
                              {svc.coverTag}
                            </h4>
                          </div>

                          {/* Bottom strip in poster */}
                          <div className="relative z-10 flex items-center justify-between text-[10px] text-white/90 font-medium pt-2 border-t border-white/15">
                            <span>⭐ {svc.rating} ({svc.totalOrders} verified)</span>
                            <span className="font-semibold">{svc.priceStarting ? `Starts ${svc.priceStarting}` : 'Milestone Quote'}</span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0E9E83] transition-colors mb-2 leading-snug">
                              {svc.title}
                            </h3>

                            <p className="text-xs text-slate-600 leading-relaxed font-normal mb-4 line-clamp-3">
                              {svc.shortDescription}
                            </p>

                            {/* Deliverables snippet */}
                            <div className="space-y-1.5 mb-5">
                              {svc.deliverables.slice(0, 2).map((del, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700 truncate">
                                  <span className="text-[#0E9E83] font-bold">✓</span>
                                  <span className="truncate">{del}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Card Footer: Category pill + delivery badge + CTA button */}
                          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md capitalize">
                                {svc.categoryLabel}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-0.5">
                                <span>⏱️</span>
                                <span>{svc.deliveryDays}</span>
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => openQuoteForService(svc.title)}
                              className="px-3.5 py-1.5 rounded-lg bg-[#0B2545] hover:bg-[#13315C] text-white font-bold text-xs shadow-2xs border border-amber-400/30 transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
                            >
                              Get Started →
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Slide-Over Filter Drawer (< lg) */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-slate-950/60 backdrop-blur-sm flex justify-end"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-full max-w-xs sm:max-w-sm bg-slate-50 h-full p-5 overflow-y-auto shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="text-base">⚙️</span>
                  <span className="font-bold text-sm text-slate-900">Filters &amp; Categories</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-7 h-7 rounded-full bg-slate-200/80 text-slate-600 hover:text-slate-900 flex items-center justify-center text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {renderFilterControls()}
            </div>

            <div className="pt-4 mt-6 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-[#0B2545] text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Apply Filters ({displayedServices.length} Results)
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />

      {/* Structured Estimate Modal */}
      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
      />
    </>
  )
}

export default function ServicesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent animate-spin rounded-full" />
      </div>
    }>
      <ServicesMarketplace />
    </Suspense>
  )
}
