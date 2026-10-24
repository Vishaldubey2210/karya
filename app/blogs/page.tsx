'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageCTABanner from '@/components/PageCTABanner'

interface Blog {
  id: number
  title: string
  slug: string
  excerpt: string
  featured_image: string | null
  is_featured: boolean
  views: number
  created_at: string
  published_at: string | null
  category: { id: number; name: string; slug: string } | null
  author: { id: number; fullname: string; avatar_url?: string | null } | null
  tags?: string[]
  content?: string
}

interface Category {
  id: number
  name: string
  slug: string
}

// Category → gradient
const CAT_GRADIENTS: Record<string, string> = {
  Technology:   'from-blue-600 to-indigo-700',
  Academic:     'from-violet-600 to-purple-700',
  Business:     'from-emerald-600 to-teal-700',
  Marketing:    'from-rose-600 to-pink-700',
  Career:       'from-orange-500 to-amber-600',
  Design:       'from-pink-500 to-fuchsia-600',
  Government:   'from-yellow-600 to-orange-600',
  Legal:        'from-slate-600 to-gray-700',
  Educational:  'from-cyan-600 to-blue-700',
  General:      'from-[#6a4cf5] to-[#d44df0]',
}

const CAT_COLORS: Record<string, string> = {
  Technology: '#3B82F6', Academic: '#8B5CF6', Business: '#10B981',
  Marketing: '#EF4444', Career: '#FF6B35', Design: '#EC4899',
  Government: '#F59E0B', Legal: '#6B7280', Educational: '#0EA5E9', General: '#6a4cf5',
}

function getCatGradient(name?: string | null) {
  return CAT_GRADIENTS[name || ''] || 'from-[#6a4cf5] to-[#d44df0]'
}
function getCatColor(name?: string | null) {
  return CAT_COLORS[name || ''] || '#6a4cf5'
}

// Estimate reading time from excerpt/content
function readingTime(text?: string | null) {
  if (!text) return '1 min read'
  const words = text.trim().split(/\s+/).length
  const mins = Math.max(1, Math.ceil(words / 200))
  return `${mins} min read`
}

function AuthorAvatar({ name, size = 28 }: { name: string; size?: number }) {
  return (
    <div
      className="rounded-full flex items-center justify-center font-bold text-white flex-shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.4, background: 'linear-gradient(135deg,#6a4cf5,#d44df0)' }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  )
}

/* ──────────────────────────────────────────────
   FEATURED HERO CARD (large, top of page)
────────────────────────────────────────────── */
function HeroCard({ blog }: { blog: Blog }) {
  const catColor = getCatColor(blog.category?.name)
  const gradient = getCatGradient(blog.category?.name)

  return (
    <Link href={`/blogs/${blog.slug}`}>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="group relative rounded-3xl overflow-hidden cursor-pointer mb-12 shadow-2xl card-colorful-border"
        style={{ minHeight: 440, padding: 2 }}
      >
        <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 436, borderRadius: 'calc(var(--radius-3xl, 24px) - 2px)', overflow: 'hidden' }}>
          {/* Background: image or gradient */}
          {blog.featured_image ? (
            <div className="absolute inset-0">
              <Image src={blog.featured_image} alt={blog.title} fill sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-transparent" />
            </div>
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`}>
              <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent" />
            </div>
          )}

          {/* Content overlay */}
          <div className="relative z-10 p-8 sm:p-12 flex flex-col justify-end h-full min-h-[436px]">
            <div className="mt-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg" style={{ background: `${catColor}`, boxShadow: `0 0 15px ${catColor}80` }}>
                  {blog.category?.name || 'Featured'}
                </span>
                <span className="text-white/80 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                  ⭐ Featured Guide
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading leading-tight mb-3 group-hover:text-[#06b6d4] transition-colors max-w-3xl">
                {blog.title}
              </h2>
              {blog.excerpt && (
                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl line-clamp-2">{blog.excerpt}</p>
              )}
              <div className="flex items-center gap-3">
                {blog.author && <AuthorAvatar name={blog.author.fullname} size={34} />}
                <div className="text-white/80 text-sm" suppressHydrationWarning>
                  {blog.author && <span className="font-semibold text-white mr-2">{blog.author.fullname}</span>}
                  <span>{new Date(blog.published_at || blog.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  <span className="mx-2">·</span>
                  <span>{readingTime(blog.excerpt)}</span>
                  <span className="mx-2">·</span>
                  <span>{blog.views} views</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

/* ──────────────────────────────────────────────
   STANDARD BLOG CARD
────────────────────────────────────────────── */
function BlogCard({ blog, index }: { blog: Blog; index: number }) {
  const catColor = getCatColor(blog.category?.name)
  const gradient = getCatGradient(blog.category?.name)

  return (
    <Link href={`/blogs/${blog.slug}`}>
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group flex flex-col rounded-2xl overflow-hidden cursor-pointer glass-card border border-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:-translate-y-1.5 transition-all duration-300"
        style={{
          background: 'linear-gradient(145deg, rgba(20, 22, 32, 0.85) 0%, rgba(10, 11, 16, 0.95) 100%)',
        }}
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          {blog.featured_image ? (
            <>
              <Image src={blog.featured_image} alt={blog.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
            </>
          ) : (
            /* Stylish gradient placeholder */
            <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
              <div className="text-center relative z-10">
                <span className="text-5xl opacity-40 block drop-shadow-md">✍️</span>
              </div>
              <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            </div>
          )}
          {/* Category pill over image */}
          <div className="absolute bottom-3 left-3">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg"
              style={{ background: `${catColor}ee`, backdropFilter: 'blur(4px)', boxShadow: `0 0 10px ${catColor}60` }}>
              {blog.category?.name || 'General'}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-bold text-white text-base leading-snug font-heading line-clamp-2 group-hover:text-[#06b6d4] transition-colors mb-2.5">
            {blog.title}
          </h3>
          {blog.excerpt && (
            <p className="text-white/65 text-xs leading-relaxed line-clamp-2 mb-4 flex-1">
              {blog.excerpt}
            </p>
          )}
          {/* Footer */}
          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-white/10">
            {blog.author && <AuthorAvatar name={blog.author.fullname} size={26} />}
            <div className="flex-1 min-w-0">
              {blog.author && (
                <p className="text-white text-[11px] font-semibold truncate">{blog.author.fullname}</p>
              )}
              <p className="text-white/50 text-[10px]" suppressHydrationWarning>
                {new Date(blog.published_at || blog.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                {' · '}{readingTime(blog.excerpt)}
                {' · '}{blog.views} views
              </p>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="text-white/50 group-hover:text-[#06b6d4] group-hover:translate-x-1 transition-all flex-shrink-0">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

const FALLBACK_BLOGS: Blog[] = [
  {
    id: 101, slug: 'winning-research-paper-guide', is_featured: true, views: 1250, featured_image: null,
    created_at: '2025-01-15T00:00:00.000Z', published_at: '2025-01-15T00:00:00.000Z',
    title: 'How to Write a Winning Research Paper: Complete Step-by-Step Guide',
    excerpt: 'From selecting a high-impact topic and formulating hypotheses to structuring IEEE/Scopus formatting and Turnitin verification.',
    category: { id: 1, name: 'Academic', slug: 'academic' },
    author: { id: 1, fullname: 'Dr. Mukhopadhyay (PhD, IITD)', avatar_url: null },
    tags: ['Academic', 'Research', 'Thesis'],
  },
  {
    id: 102, slug: 'digital-marketing-trends-2025', is_featured: false, views: 980, featured_image: null,
    created_at: '2025-02-01T00:00:00.000Z', published_at: '2025-02-01T00:00:00.000Z',
    title: 'Top 10 Digital Marketing & SEO Growth Strategies in 2025',
    excerpt: 'Stay ahead of algorithmic updates with entity-based SEO, AI-driven programmatic ad bidding, and high-converting video funnels.',
    category: { id: 2, name: 'Marketing', slug: 'marketing' },
    author: { id: 2, fullname: 'Marketing & SEO Squad', avatar_url: null },
    tags: ['Marketing', 'SEO', 'Growth'],
  },
  {
    id: 103, slug: 'campus-ambassador-networking-benefits', is_featured: false, views: 820, featured_image: null,
    created_at: '2025-02-10T00:00:00.000Z', published_at: '2025-02-10T00:00:00.000Z',
    title: 'Why Every College Student Needs a Campus Ambassador Experience',
    excerpt: 'Uncover corporate networking, stipend opportunities, leadership credentials, and direct mentorship from industry veterans.',
    category: { id: 3, name: 'Career', slug: 'career' },
    author: { id: 3, fullname: 'Campus Mentorship Lead', avatar_url: null },
    tags: ['Career', 'Students', 'Leadership'],
  },
  {
    id: 104, slug: 'web-development-small-business-guide', is_featured: false, views: 1100, featured_image: null,
    created_at: '2025-02-18T00:00:00.000Z', published_at: '2025-02-18T00:00:00.000Z',
    title: 'Modern Web Development Architecture for Scaling Startups',
    excerpt: 'Why Next.js, Edge compute, and headless architectures outpace legacy systems in speed, Core Web Vitals, and conversions.',
    category: { id: 4, name: 'Technology', slug: 'technology' },
    author: { id: 4, fullname: 'Karya Engineering Team', avatar_url: null },
    tags: ['Technology', 'WebDev', 'Nextjs'],
  },
  {
    id: 105, slug: 'scopus-ieee-plagiarism-standards', is_featured: false, views: 1450, featured_image: null,
    created_at: '2025-02-25T00:00:00.000Z', published_at: '2025-02-25T00:00:00.000Z',
    title: 'Passing Turnitin with Under 5% Similarity: The Ethical Research Protocol',
    excerpt: 'How our academic specialists ensure 100% original prose, authentic citation indexing, and peer review clearance.',
    category: { id: 1, name: 'Academic', slug: 'academic' },
    author: { id: 1, fullname: 'Academic Review Board', avatar_url: null },
    tags: ['Academic', 'Plagiarism', 'Publishing'],
  },
  {
    id: 106, slug: 'ai-agents-workflow-automation-2025', is_featured: false, views: 760, featured_image: null,
    created_at: '2025-03-01T00:00:00.000Z', published_at: '2025-03-01T00:00:00.000Z',
    title: 'Building Production AI Agents: From Prototype to Enterprise Scale',
    excerpt: 'Practical insights into context retrieval, function calling, and self-correcting agentic workflows in business operations.',
    category: { id: 4, name: 'Technology', slug: 'technology' },
    author: { id: 4, fullname: 'AI Innovations Lab', avatar_url: null },
    tags: ['Technology', 'AI', 'Automation'],
  },
]

const FALLBACK_CATEGORIES: Category[] = [
  { id: 1, name: 'Academic', slug: 'academic' },
  { id: 2, name: 'Marketing', slug: 'marketing' },
  { id: 3, name: 'Career', slug: 'career' },
  { id: 4, name: 'Technology', slug: 'technology' },
]

/* ──────────────────────────────────────────────
   MAIN PAGE
────────────────────────────────────────────── */
export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>(FALLBACK_BLOGS)
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/blogs?public=true').then(r => r.json()),
      fetch('/api/blogs/categories').then(r => r.json()),
    ]).then(([blogData, catData]) => {
      const realBlogs = Array.isArray(blogData.blogs) && blogData.blogs.length > 0 ? blogData.blogs : FALLBACK_BLOGS
      const realCats = Array.isArray(catData.categories) && catData.categories.length > 0 ? catData.categories : FALLBACK_CATEGORIES
      setBlogs(realBlogs)
      setCategories(realCats)
      setLoading(false)
    }).catch(() => {
      setBlogs(FALLBACK_BLOGS)
      setCategories(FALLBACK_CATEGORIES)
      setLoading(false)
    })
  }, [])

  const featured = useMemo(() => blogs.find(b => b.is_featured), [blogs])

  const filtered = useMemo(() => {
    let result = blogs.filter(b => !b.is_featured || activeCategory !== 'All' || search.trim())
    if (activeCategory !== 'All') result = blogs.filter(b => b.category?.name === activeCategory)
    if (search.trim()) {
      const q = search.toLowerCase()
      result = blogs.filter(b => b.title.toLowerCase().includes(q) || b.excerpt?.toLowerCase().includes(q))
    }
    return result
  }, [blogs, activeCategory, search])

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-20 relative overflow-hidden" style={{ background: 'var(--color-canvas)' }}>

        {/* High-density cyber grid overlay */}
        <div
          className="bg-grid-cyber-dense"
          aria-hidden="true"
          suppressHydrationWarning
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.45,
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 95%)',
            pointerEvents: 'none',
          }}
        />

        {/* Ambient Aurora Orbs */}
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-cyan" style={{ position: 'absolute', top: '50px', left: '-10%', width: '550px', height: '550px', pointerEvents: 'none' }} />
        <div aria-hidden="true" suppressHydrationWarning className="aurora-orb-magenta" style={{ position: 'absolute', top: '500px', right: '-10%', width: '600px', height: '600px', pointerEvents: 'none' }} />

        {/* Hero Header */}
        <div className="pt-28 pb-12 px-4 border-b border-white/10 relative z-10 text-center"
          style={{ background: 'linear-gradient(180deg, rgba(17, 19, 28, 0.7) 0%, transparent 100%)' }}>
          <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="badge-color-flow" style={{ width: 'fit-content', margin: '0 auto 20px' }}>
                <span>✍️</span>
                <span>BLOG &amp; RESOURCES</span>
              </div>
              <h1 className="text-3xl lg:text-6xl font-extrabold font-heading mb-4 text-white tracking-tight">
                Insights &amp; <span className="text-gradient-hyperdrive">Expert Guides</span>
              </h1>
              <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Practical tips, in-depth technical guides, and industry insights curated by the Karya Saarthi leadership and specialist team.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">

          {/* Search + Category filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10 items-start sm:items-center justify-between">
            <div className="relative w-full sm:max-w-sm">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search articles, topics, keywords…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all text-sm backdrop-blur-md"
              />
            </div>
            <div className="flex flex-wrap gap-2.5">
              {['All', ...(categories.length > 0 ? categories.map(c => c.name) : ['Academic', 'Technology', 'Marketing', 'Career', 'Business'])].map(cat => {
                const isActive = activeCategory === cat
                const cColor = getCatColor(cat === 'All' ? null : cat)
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-white shadow-lg'
                        : 'bg-white/[0.04] text-white/70 border border-white/10 hover:border-cyan-400/40 hover:text-white backdrop-blur-sm'
                    }`}
                    style={isActive ? {
                      background: cat === 'All' ? 'linear-gradient(135deg, #06b6d4, #8b5cf6)' : cColor,
                      boxShadow: `0 0 16px ${cat === 'All' ? 'rgba(6, 182, 212, 0.6)' : `${cColor}80`}`,
                    } : {}}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          {loading ? (
            <div className="space-y-8">
              {/* Skeleton hero */}
              <div className="rounded-3xl bg-white/[0.04] animate-pulse border border-white/10" style={{ height: 420 }} />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-2xl bg-white/[0.04] animate-pulse border border-white/10" style={{ height: 320 }} />
                ))}
              </div>
            </div>

          ) : filtered.length === 0 && !featured ? (
            <div className="py-24 text-center max-w-xl mx-auto">
              <div className="card-colorful-border" style={{ padding: '48px 32px', borderRadius: 'var(--radius-xl)' }}>
                <span className="text-6xl block mb-5" style={{ filter: 'drop-shadow(0 0 16px rgba(6, 182, 212, 0.4))' }}>
                  {blogs.length === 0 ? '✍️' : '🔍'}
                </span>
                {blogs.length === 0 ? (
                  <>
                    <h3 className="font-extrabold text-white text-2xl font-heading mb-3">
                      Blog Articles <span className="text-color-changing">Coming Soon!</span>
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto mb-6">
                      Our specialist team is crafting insightful playbooks on academics, software engineering, digital marketing &amp; startup growth.
                    </p>
                    <Link href="/services" className="btn-neon-glow" style={{ display: 'inline-flex', padding: '12px 28px', fontSize: 14 }}>
                      Explore Services Meanwhile →
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-white text-lg mb-3">No articles match &ldquo;{search}&rdquo;</p>
                    <p className="text-white/60 text-sm mb-6">Try searching with a different term or select another category filter.</p>
                    <button onClick={() => { setSearch(''); setActiveCategory('All') }}
                      className="btn-neon-glow"
                      style={{ padding: '10px 24px', fontSize: 13 }}>
                      Clear All Filters
                    </button>
                  </>
                )}
              </div>
            </div>

          ) : (
            <>
              {/* Article count */}
              <p className="text-sm text-white/60 mb-6 font-medium">
                {activeCategory === 'All' && !search.trim() ? `${blogs.length} article${blogs.length !== 1 ? 's' : ''}` : `${filtered.length} result${filtered.length !== 1 ? 's' : ''}`}
              </p>

              {/* Featured Hero — only on "All" with no search */}
              {featured && activeCategory === 'All' && !search.trim() && (
                <HeroCard blog={featured} />
              )}

              {/* Grid */}
              {filtered.length > 0 && (
                <>
                  {activeCategory === 'All' && !search.trim() && filtered.length > 0 && (
                    <h2 className="text-xl font-bold text-white mb-6 font-heading flex items-center gap-2.5">
                      <span className="w-1.5 h-6 rounded-full inline-block bg-gradient-to-b from-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                      Latest Articles
                    </h2>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((blog, i) => (
                      <BlogCard key={blog.id} blog={blog} index={i} />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </main>

      <PageCTABanner
        headline="Have a Project in Mind?"
        subtext="From academic writing to website development — our experts are ready. Get a free quote within 30 minutes!"
        primaryLabel="Get Free Quote →"
        primaryHref="/contact"
        secondaryLabel="💬 WhatsApp Us"
        secondaryHref="https://wa.me/918595025753"
        variant="violet"
      />
      <Footer />
    </>
  )
}
