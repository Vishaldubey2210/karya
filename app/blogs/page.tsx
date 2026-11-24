'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { FALLBACK_BLOGS, BlogPost } from '@/lib/blogData'

function SearchOutlineIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function ClockOutlineIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>(FALLBACK_BLOGS)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/blogs?public=true')
      .then((r) => {
        if (!r.ok) throw new Error('API offline')
        return r.json()
      })
      .then((data) => {
        if (data.blogs && Array.isArray(data.blogs) && data.blogs.length > 0) {
          const formatted: BlogPost[] = data.blogs.map((b: any, idx: number) => ({
            id: b.id || idx,
            title: b.title,
            slug: b.slug,
            excerpt: b.excerpt || '',
            content: b.content || '',
            featured_image: b.featured_image || null,
            is_featured: !!b.is_featured,
            views: b.views || 0,
            created_at: b.created_at || new Date().toISOString(),
            published_at: b.published_at || b.created_at || new Date().toISOString(),
            category: b.category || { id: 1, name: 'Technology', slug: 'tech' },
            author: b.author || { id: 1, fullname: 'Karya Saarthi Editorial' },
            tags: b.tags || ['Technology'],
            readingTime: `${Math.max(1, Math.ceil((b.content?.split(/\s+/).length || 200) / 200))} min read`,
          }))
          setBlogs(formatted)
        }
      })
      .catch(() => {
        setBlogs(FALLBACK_BLOGS)
      })
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(() => {
    const set = new Set<string>()
    blogs.forEach((b) => {
      if (b.category?.name) set.add(b.category.name)
    })
    return ['All', ...Array.from(set)]
  }, [blogs])

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchCat = activeCategory === 'All' || b.category?.name === activeCategory
      const matchQuery =
        !search.trim() ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.excerpt.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchQuery
    })
  }, [blogs, activeCategory, search])

  const featured = filteredBlogs.find((b) => b.is_featured) || filteredBlogs[0]
  const list = filteredBlogs.filter((b) => b.id !== featured?.id)

  return (
    <>
      <Navbar />
      <main
        className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B2545] text-slate-900 dark:text-[#E2E8F0] pb-24"
        style={{
          paddingTop: 'calc(var(--navbar-height, 148px))',
          fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
        }}
      >
        {/* ── 1. Editorial Hero Section (Consistent with Influencer & Referral Reference) ── */}
        <section className="relative overflow-hidden bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-slate-800">
          {/* Signature Subtle Dotted Pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#159B83 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
              opacity: 0.14,
            }}
          />

          <div className="relative max-w-4xl mx-auto text-center">
            {/* Pill Badge */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 font-bold text-xs uppercase tracking-wider mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span>Knowledge Base &amp; Insights</span>
            </span>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-5 leading-[1.15]">
              Engineering, Research &amp;{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                Digital Growth Blog
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              Practical methodologies, architectural guides, and technical walkthroughs authored by the Karya Saarthi engineering and academic teams.
            </p>
          </div>
        </section>

        {/* ── 2. Elevated Floating Search & Category Filter Toolbar ── */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 sm:-mt-8 relative z-20 mb-10 sm:mb-12">
          <div className="bg-white dark:bg-slate-900/95 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-md shadow-[#172B45]/[0.05] p-3.5 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm shrink-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                <SearchOutlineIcon className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search articles by title or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── 3. Editorial Blog Grid ── */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span>
              Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredBlogs.length}</strong>{' '}
              article{filteredBlogs.length !== 1 ? 's' : ''}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </span>
            {loading && <span className="text-emerald-700 dark:text-emerald-400">Syncing latest posts…</span>}
          </div>

          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-[#0A1424] rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-xs max-w-xl mx-auto px-6">
              <p className="text-slate-900 dark:text-white text-base font-bold mb-1.5">No matching articles found</p>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-6">
                No articles matched your search or category filter. Try another keyword or view all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All')
                  setSearch('')
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured Top Editorial Card */}
              {featured && (
                <Link
                  href={`/blogs/${featured.slug}`}
                  className="group relative block rounded-3xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 bg-white dark:bg-[#0A1424] p-6 sm:p-9 transition-all duration-200 shadow-xs hover:shadow-xl hover:shadow-emerald-950/20 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Top Brand Accent Hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500"
                  />

                  {/* Featured Article Poster Image with Brand Logo */}
                  {featured.featured_image && (
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-200/90 dark:border-slate-800 shadow-sm bg-slate-950">
                      <Image
                        src={featured.featured_image}
                        alt={featured.title}
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
                      {featured.category.name}
                    </span>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 px-2.5 py-0.5 rounded-full">
                      Featured Insight
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <ClockOutlineIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {featured.readingTime}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold font-mono">
                      {new Date(featured.published_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-3.5">
                    {featured.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-7 max-w-3xl">
                    {featured.excerpt}
                  </p>

                  <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 font-bold flex items-center justify-center text-xs shrink-0">
                        {featured.author.fullname.charAt(0)}
                      </span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Author: {featured.author.fullname}
                      </span>
                    </div>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5 group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                      <span>Read Full Article</span>
                      <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              )}

              {/* Grid of Other Articles */}
              {list.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {list.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blogs/${post.slug}`}
                      className="group relative bg-white dark:bg-[#0A1424] rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:shadow-lg hover:shadow-emerald-950/20 hover:-translate-y-1 transition-all duration-200 text-left overflow-hidden"
                    >
                      {/* Subtle top accent reveal on hover */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      />

                      <div>
                        {/* Article Poster Thumbnail with Logo */}
                        {post.featured_image && (
                          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-4 border border-slate-200/90 dark:border-slate-800 shadow-xs bg-slate-950">
                            <Image
                              src={post.featured_image}
                              alt={post.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 mb-3.5">
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                            {post.category.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                            <ClockOutlineIcon className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            {post.readingTime}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug mb-2.5 line-clamp-2">
                          {post.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 font-normal mb-6">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-[11.5px] text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                          {post.author.fullname}
                        </span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-bold inline-flex items-center gap-1 shrink-0 group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
                          <span>Read Full Article</span>
                          <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                            →
                          </span>
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
