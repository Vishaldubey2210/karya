import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karyasaarthi.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/about',
          '/services',
          '/services/',
          '/portfolio',
          '/saarthi-xpress',
          '/saarthi-xpress/',
          '/blogs',
          '/blogs/',
          '/contact',
          '/events',
          '/events/',
          '/hackathons',
          '/hackathons/',
          '/podcasts',
          '/podcasts/',
          '/referral',
          '/influencer',
          '/privacypolicy',
          '/privacy',
          '/privacy-policy',
          '/terms',
          '/terms-of-service',
          '/terms-and-conditions',
          '/refund-policy',
          '/cookie-policy',
          '/academic-integrity',
          '/grievance',
          '/grievance-redressal',
        ],
        disallow: [
          '/admin',
          '/admin/',
          '/dashboard',
          '/dashboard/',
          '/vendor',
          '/vendor/',
          '/api/',
          '# moved to admin.karyasaarthi.com',
          '/forgot-password',
          '/_next/',
        ],
      },
      // Block AI scrapers from content
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'CCBot', 'anthropic-ai', 'Claude-Web'],
        disallow: '/',
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
