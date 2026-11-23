import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { FALLBACK_BLOGS, BlogPost } from '@/lib/blogData'

// ISR: Revalidate every 30 minutes for blog content
export const revalidate = 1800

async function getBlog(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('blogs')
      .select('id, title, content, excerpt, tags, views, created_at, published_at, featured_image, meta_title, meta_description, category:blog_categories(id, name, slug), author:users!blogs_author_id_fkey(id, fullname, avatar_url)')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()

    if (data) {
      return {
        id: data.id,
        title: data.title,
        slug: slug,
        excerpt: data.excerpt || '',
        content: data.content || '',
        tags: data.tags || [],
        views: data.views || 0,
        created_at: data.created_at,
        published_at: data.published_at || data.created_at,
        featured_image: data.featured_image,
        category: (Array.isArray(data.category) ? data.category[0] : (data.category as any)) || { id: 1, name: 'Technology', slug: 'tech' },
        author: (Array.isArray(data.author) ? data.author[0] : (data.author as any)) || { id: 1, fullname: 'Karya Saarthi Editorial' },
        is_featured: false,
        readingTime: `${Math.max(1, Math.ceil((data.content?.split(/\s+/).length || 200) / 200))} min read`,
      }
    }
  } catch {
    // If Supabase is unconfigured or throws, fallback to static articles
  }

  // Fallback to verified local articles
  const localMatch = FALLBACK_BLOGS.find((b) => b.slug === slug)
  return localMatch || null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) return { title: 'Article Not Found | Karya Saarthi' }

  return {
    title: `${blog.title} | Karya Saarthi`,
    description: blog.excerpt,
    openGraph: {
      title: `${blog.title} | Karya Saarthi`,
      description: blog.excerpt,
      type: 'article',
      publishedTime: blog.published_at,
      images: blog.featured_image ? [blog.featured_image] : ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
    },
    alternates: {
      canonical: `https://karyasaarthi.vercel.app/blogs/${slug}`,
    },
  }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blog = await getBlog(slug)

  if (!blog) {
    notFound()
  }

  const related = FALLBACK_BLOGS.filter((b) => b.slug !== slug).slice(0, 3)

  // JSON-LD structured data for Article and Breadcrumbs
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    datePublished: blog.published_at,
    dateModified: blog.updated_at || blog.published_at,
    author: {
      '@type': 'Person',
      name: blog.author.fullname,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Karya Saarthi',
      logo: {
        '@type': 'ImageObject',
        url: 'https://karyasaarthi.vercel.app/images/karyasaarthi.png',
      },
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://karyasaarthi.vercel.app',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://karyasaarthi.vercel.app/blogs',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: blog.title,
        item: `https://karyasaarthi.vercel.app/blogs/${slug}`,
      },
    ],
  }

  return (
    <>
      <Navbar />
      <main className="pt-40 sm:pt-44 md:pt-48 lg:pt-52 pb-20 bg-white dark:bg-[#07101E] min-h-screen text-slate-900 dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <article className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb nav */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
            <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blogs" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-xs">{blog.category.name}</span>
          </nav>

          {/* Category Pill */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 rounded-full">
              {blog.category.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {blog.readingTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6">
            {blog.title}
          </h1>

          {/* Meta Author & Date */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold flex items-center justify-center text-xs">
                {blog.author.fullname.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{blog.author.fullname}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Karya Saarthi Research & Technical Division</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
              <time dateTime={blog.published_at}>
                {new Date(blog.published_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>{blog.views} reads</span>
            </div>
          </div>

          {/* Featured Image if present */}
          {blog.featured_image && (
            <div className="mb-10 rounded-2xl overflow-hidden relative aspect-video border border-slate-200 dark:border-slate-800 shadow-sm">
              <Image
                src={blog.featured_image}
                alt={blog.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Lead Excerpt */}
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-normal mb-8 pb-6 border-b border-slate-100 dark:border-slate-800 italic">
            &ldquo;{blog.excerpt}&rdquo;
          </p>

          {/* Article HTML Content */}
          <div
            className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-base leading-relaxed
              prose-headings:text-slate-900 dark:prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
              prose-p:mb-5 prose-p:leading-relaxed
              prose-a:text-emerald-600 dark:prose-a:text-emerald-400 prose-a:underline hover:prose-a:text-emerald-700
              prose-strong:text-slate-900 dark:prose-strong:text-white
              prose-ul:list-disc prose-ul:pl-5 prose-li:mb-2"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-3">
                Related Topics
              </span>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="mt-8 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Share this guide with colleagues & peers:
            </span>
            <div className="flex items-center gap-2">
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(`https://karyasaarthi.vercel.app/blogs/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
              >
                Share on X
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://karyasaarthi.vercel.app/blogs/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
              >
                Share on LinkedIn
              </a>
            </div>
          </div>
        </article>

        {/* Related Articles Section */}
        {related.length > 0 && (
          <section className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-20 pt-16 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Related Articles & Guides
              </h3>
              <Link
                href="/blogs"
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                View all articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blogs/${item.slug}`}
                  className="group bg-slate-50 dark:bg-[#0A1424] hover:bg-slate-100/80 dark:hover:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between transition-all"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded-full inline-block mb-3">
                      {item.category.name}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2 line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-200/60 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span>{item.readingTime}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold group-hover:underline">Read →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
