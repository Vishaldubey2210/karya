'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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
            excerpt: b.excerpt || b.meta_description || 'Explore our comprehensive technical analysis and strategic roadmap.',
            featured_image: b.featured_image || FALLBACK_BLOGS[idx]?.featured_image || '/images/articles/academic-research-paper-guide-v2.jpg',
            content: b.content || '',
            views: b.views || 0,
            tags: b.tags || [],
            category: {
              name: b.category || 'Engineering',
              slug: (b.category || 'engineering').toLowerCase().replace(/\s+/g, '-'),
            },
            readingTime: b.reading_time ? `${b.reading_time} min read` : '6 min read',
            publishedAt: b.created_at || new Date().toISOString(),
            author: {
              fullname: b.author_name || 'Karya Saarthi Research Team',
              avatar: null,
            },
            is_featured: idx === 0,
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
      aria-label="Latest Insights, Articles and Podcasts"
      className="py-20 md:py-28 bg-white dark:bg-[#0B2545] border-b border-slate-200 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-3.5 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />
              <span>Editorial Insights &amp; Podcasts</span>
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-[#E2E8F0] mt-3 tracking-tight"
            >
              Insights &amp; Podcasts
            </h2>
            <p
              className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-xl leading-relaxed"
            >
              In-depth research papers, architectural deep dives, and expert podcast episodes authored by our leadership and specialists.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/podcasts"
              className="text-xs sm:text-sm font-semibold bg-amber-100 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 hover:bg-amber-200 dark:hover:bg-amber-500/25 px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-2xs"
            >
              <span>🎙️</span>
              <span>Podcasts</span>
            </Link>
            <Link
              href="/blogs"
              className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 flex items-center gap-1 transition-colors"
            >
              <span>All Articles</span>
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="w-full flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Main Featured Article (58% width on desktop) */}
          {featured && (
            <div className="w-full lg:w-[58%] flex">
              <Link
                href={`/blogs/${featured.slug}`}
                className="group relative w-full bg-gradient-to-br from-slate-50/90 via-white to-teal-50/30 hover:to-teal-50/50 dark:from-[#112D4E] dark:via-[#163864] dark:to-[#112D4E] rounded-2xl border border-slate-200/90 dark:border-slate-500/30 hover:border-emerald-500/50 dark:hover:border-emerald-400/50 p-6 sm:p-8 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Main Featured Article Poster Image with Official Logo */}
                  {featured.featured_image && (
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6 border border-slate-200/90 dark:border-slate-700/60 shadow-sm bg-slate-950">
                      <Image
                        src={featured.featured_image}
                        alt={featured.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 px-3 py-1 rounded-full shadow-2xs">
                      {featured.category.name}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {featured.readingTime}
                    </span>
                  </div>

                  <h3
                    className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#E2E8F0] mb-4 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors duration-200 leading-snug"
                  >
                    {featured.title}
                  </h3>

                  <p
                    className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-8"
                  >
                    {featured.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#0B2545] text-white font-bold flex items-center justify-center text-xs shadow-xs group-hover:scale-105 transition-transform">
                      {featured.author.fullname.charAt(0)}
                    </div>
                    <span
                      className="font-medium text-slate-900 dark:text-slate-200 text-xs sm:text-sm"
                    >
                      {featured.author.fullname}
                    </span>
                  </div>

                  <span className="font-semibold text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300 flex items-center gap-1.5 transition-colors">
                    <span>Read Full Article</span>
                    <span aria-hidden="true" className="group-hover:translate-x-1.5 transition-transform duration-200">&rarr;</span>
                  </span>
                </div>
              </Link>
            </div>
          )}

          {/* Secondary Articles & Featured Podcast List (42% width on desktop) */}
          <div className="w-full lg:w-[42%] flex flex-col gap-4">
            {recentPosts.map((post, idx) => {
              const isPodcast = idx === 2 || (post.category && post.category.name.toLowerCase().includes('podcast'))
              const targetHref = isPodcast ? '/podcasts' : `/blogs/${post.slug}`
              const displayCategory = isPodcast ? '🎙️ PODCAST • YouTube Series' : post.category.name
              const ctaText = isPodcast ? 'Watch' : 'Read'
              const authorText = isPodcast ? 'Huma Sheikh (The Sheikh Consulting)' : post.author.fullname
              const postImage = isPodcast
                ? '/images/podcasts/from-fear-to-confidence-huma-sheikh-v2.jpg'
                : (post.featured_image
                    ? (post.featured_image.includes('-v2') ? post.featured_image : post.featured_image.replace('.jpg', '-v2.jpg'))
                    : (idx === 0 ? '/images/articles/modern-fullstack-architecture-v2.jpg' : '/images/articles/international-technical-seo-v2.jpg'))

              return (
                <Link
                  key={post.id}
                  href={targetHref}
                  className="group w-full bg-white dark:bg-[#112D4E] hover:bg-slate-50/90 dark:hover:bg-[#183B6B] rounded-2xl border border-slate-200/90 dark:border-slate-500/30 hover:border-emerald-500/50 dark:hover:border-emerald-400/50 p-4 sm:p-5 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 flex flex-col sm:flex-row gap-4 justify-between flex-1 items-stretch"
                >
                  {/* Article Thumbnail with Brand Logo */}
                  <div className="relative w-full sm:w-44 md:w-52 aspect-[16/9] rounded-xl overflow-hidden shrink-0 border border-slate-200/90 dark:border-slate-700/60 bg-slate-950">
                    <Image
                      src={postImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 208px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {isPodcast ? (
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700/80 px-2.5 py-0.5 rounded-full shadow-2xs">
                            {displayCategory}
                          </span>
                        ) : (
                          <>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2 py-0.5 rounded-full">
                              {displayCategory}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">
                              {post.readingTime}
                            </span>
                          </>
                        )}
                      </div>

                      <h4
                        className="text-sm sm:text-base font-bold text-slate-900 dark:text-[#E2E8F0] group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors duration-200 line-clamp-2 leading-snug mb-1.5"
                      >
                        {isPodcast ? 'From Fear to Confidence: What Students Really Need to Succeed' : post.title}
                      </h4>

                      <p
                        className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-normal"
                      >
                        {isPodcast
                          ? 'Empowering dialogue on overcoming viva anxiety, building self-belief, and campus-to-career breakthroughs.'
                          : post.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300 truncate mr-2">
                        {authorText}
                      </span>
                      <span
                        className={`font-semibold flex items-center gap-1 transition-colors ${
                          isPodcast
                            ? 'text-amber-700 dark:text-amber-400 group-hover:text-amber-800 dark:group-hover:text-amber-300'
                            : 'text-emerald-700 dark:text-emerald-400 group-hover:text-emerald-800 dark:group-hover:text-emerald-300'
                        }`}
                      >
                        <span>{ctaText}</span>
                        <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
