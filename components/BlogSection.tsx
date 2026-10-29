'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FALLBACK_BLOGS, BlogPost } from '@/lib/blogData'

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>(FALLBACK_BLOGS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/blogs?public=true')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((data) => {
        if (data.blogs && Array.isArray(data.blogs) && data.blogs.length > 0) {
          // Format incoming database blogs
          const formatted: BlogPost[] = data.blogs.slice(0, 4).map((b: any, idx: number) => ({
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
        // Fallback gracefully to high quality curated articles
        setBlogs(FALLBACK_BLOGS)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const featured = blogs.find((b) => b.is_featured) || blogs[0]
  const recentPosts = blogs.filter((b) => b.id !== featured?.id).slice(0, 3)

  return (
    <section
      aria-label="Latest Insights and Articles"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1.5 rounded-full">
              Editorial & Engineering Insights
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 tracking-tight"
              style={{ color: '#0f172a' }}
            >
              Latest from the Blog
            </h2>
            <p
              className="text-sm sm:text-base text-slate-700 mt-2 max-w-xl"
              style={{ color: '#334155' }}
            >
              In-depth articles, architectural deep dives, and academic research strategies authored by our team.
            </p>
          </div>

          <Link
            href="/blogs"
            className="text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-800 font-semibold flex items-center gap-1"
          >
            <span>View All Articles</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Main Featured Article (58% width on desktop) */}
          {featured && (
            <div className="w-full lg:w-[58%] flex">
              <Link
                href={`/blogs/${featured.slug}`}
                className="group relative w-full bg-gradient-to-br from-slate-50/90 via-white to-indigo-50/30 hover:to-indigo-50/50 rounded-2xl border border-slate-200/90 hover:border-indigo-300 p-7 sm:p-9 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full shadow-2xs">
                      {featured.category.name}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {featured.readingTime}
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors duration-200 leading-snug"
                    style={{ color: '#0f172a' }}
                  >
                    {featured.title}
                  </h3>

                  <p
                    className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-8"
                    style={{ color: '#475569' }}
                  >
                    {featured.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs group-hover:scale-105 transition-transform">
                      {featured.author.fullname.charAt(0)}
                    </div>
                    <span
                      className="font-medium text-slate-900 text-xs sm:text-sm"
                      style={{ color: '#0f172a' }}
                    >
                      {featured.author.fullname}
                    </span>
                  </div>

                  <span className="font-semibold text-indigo-600 group-hover:text-indigo-700 flex items-center gap-1.5 transition-colors">
                    <span>Read Full Article</span>
                    <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </span>
                </div>
              </Link>
            </div>
          )}

          {/* Secondary Articles List (42% width on desktop) */}
          <div className="w-full lg:w-[42%] flex flex-col gap-4">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group w-full bg-white hover:bg-slate-50/90 rounded-2xl border border-slate-200/90 hover:border-indigo-200 p-5 sm:p-6 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between flex-1"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100/80 px-2 py-0.5 rounded-full">
                      {post.category.name}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {post.readingTime}
                    </span>
                  </div>

                  <h4
                    className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2 leading-snug mb-2"
                    style={{ color: '#0f172a' }}
                  >
                    {post.title}
                  </h4>

                  <p
                    className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-normal"
                    style={{ color: '#475569' }}
                  >
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span style={{ color: '#64748b' }}>{post.author.fullname}</span>
                  <span className="text-indigo-600 font-semibold flex items-center gap-1">
                    <span>Read</span>
                    <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
