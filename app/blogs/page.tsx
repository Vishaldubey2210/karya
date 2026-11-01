'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { FALLBACK_BLOGS, BlogPost } from '@/lib/blogData'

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
      <main className="min-h-screen bg-white pt-56 sm:pt-48 md:pt-52 lg:pt-56 pb-24" style={{ paddingTop: 'calc(var(--navbar-height, 195px) + 24px)' }}>
        {/* Header Banner */}
        <section className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 pt-2 sm:pt-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#0B2545] bg-teal-50 border border-teal-200/90 font-bold px-3.5 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E9E83] animate-pulse" />
              Knowledge Base &amp; Insights
            </span>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4"
              style={{ color: '#0f172a' }}
            >
              Engineering, Research &amp; Digital Growth Blog
            </h1>
            <p
              className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-2xl mx-auto"
              style={{ color: '#334155' }}
            >
              Practical methodologies, architectural guides, and technical walkthroughs authored by the Karya Saarthi engineering and academic teams.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full md:max-w-sm">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                🔍
              </span>
              <input
                type="text"
                placeholder="Search articles by title or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-[#0E9E83] focus:bg-white transition-all shadow-2xs"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#0B2545] text-white shadow-xs font-bold'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-slate-600 text-sm">No articles matched your search or category filter.</p>
              <button
                onClick={() => {
                  setActiveCategory('All')
                  setSearch('')
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-[#0B2545] text-white text-xs font-bold hover:bg-[#13315C]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured Top Card */}
              {featured && (
                <Link
                  href={`/blogs/${featured.slug}`}
                  className="group relative block rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white p-7 sm:p-10 transition-all duration-300 ease-out shadow-xs hover:shadow-xl hover:shadow-[#0B2545]/5 hover:-translate-y-1.5 hover:border-[#0E9E83]/60 overflow-hidden"
                >
                  {/* Subtle top edge shimmer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#0E9E83] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-900 bg-teal-50 border border-teal-200 font-semibold px-3 py-1 rounded-full shadow-xs">
                      {featured.category.name}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      ⏱ {featured.readingTime}
                    </span>
                    <span className="text-xs text-slate-700 font-semibold font-mono">
                      {new Date(featured.published_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <h2
                    className="text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors leading-snug mb-3"
                    style={{ color: '#0f172a' }}
                  >
                    {featured.title}
                  </h2>

                  <p
                    className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-6 max-w-3xl"
                    style={{ color: '#475569' }}
                  >
                    {featured.excerpt}
                  </p>

                  <div className="pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span
                      className="font-semibold text-slate-800"
                      style={{ color: '#0f172a' }}
                    >
                      Author: {featured.author.fullname}
                    </span>
                    <span className="font-semibold text-[#0E9E83] font-bold flex items-center gap-1.5 group-hover:text-[#0B826B]">
                      <span>Read Full Article</span>
                      <span aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
                    </span>
                  </div>
                </Link>
              )}

              {/* Grid of Other Articles */}
              {list.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                  {list.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blogs/${post.slug}`}
                      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-teal-300 p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:shadow-teal-500/5 hover:-translate-y-1.5 transition-all duration-300 ease-out text-left overflow-hidden"
                    >
                      {/* Subtle top edge shimmer */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#0E9E83] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-900 bg-teal-50 border border-teal-200 font-semibold px-2 py-0.5 rounded-full">
                            {post.category.name}
                          </span>
                          <span className="text-[11px] text-slate-700 font-semibold">
                            {post.readingTime}
                          </span>
                        </div>

                        <h3
                          className="text-base font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors leading-snug mb-2 line-clamp-2"
                          style={{ color: '#0f172a' }}
                        >
                          {post.title}
                        </h3>

                        <p
                          className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-normal mb-6"
                          style={{ color: '#475569' }}
                        >
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span>{post.author.fullname}</span>
                        <span className="text-[#0E9E83] font-bold flex items-center gap-1 group-hover:text-[#0B826B]">
                          <span>Read</span>
                          <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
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
