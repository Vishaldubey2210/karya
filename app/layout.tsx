import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Geist } from 'next/font/google'
import localFont from 'next/font/local'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import SilenceWarnings from '@/components/SilenceWarnings'
import { cn } from "@/lib/utils";
import ChatbotLoader from '@/components/ChatbotLoader'
import { LanguageProvider } from '@/context/LanguageContext'
import { CurrencyProvider } from '@/context/CurrencyContext'
import { ThemeProvider } from '@/context/ThemeContext'
import ReferralTracker from '@/components/ReferralTracker'
import AutoSignupPopup from '@/components/AutoSignupPopup'
import OfferPopup from '@/components/OfferPopup'
import CookieConsentBanner from '@/components/CookieConsentBanner'
import SessionInactivityGuard from '@/components/SessionInactivityGuard'

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


/* ── Fonts ─────────────────────────────────────────────────── */
// Inter Variable: body typeface with full OpenType support
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  axes: ['opsz'],
})

// Sora: display / heading typeface (Hero headings, section titles) - self-hosted for high-reliability builds
const sora = localFont({
  src: './fonts/sora/sora-latin.woff2',
  variable: '--font-sora',
  display: 'swap',
  weight: '100 800',
})

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karyasaarthi.com'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#ffffff',
}

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Karya Saarthi - Your Trusted Work Companion',
    template: '%s | Karya Saarthi',
  },
  description:
    'From research and technical projects to modern web applications and digital solutions, Karya Saarthi helps individuals and businesses turn ideas into outcomes through structured execution and expert guidance.',
  keywords: [
    'technology solutions',
    'project execution',
    'web development services',
    'software engineering',
    'academic research support',
    'technical documentation',
    'thesis guidance',
    'digital growth and marketing',
    'saarthi xpress',
    'quick turnaround technical support',
    'karya saarthi',
    'international technology consulting',
  ],
  authors: [{ name: 'Karya Saarthi', url: BASE_URL }],
  creator: 'Karya Saarthi',
  publisher: 'Karya Saarthi',
  category: 'Technology Solutions & Education',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Karya Saarthi',
    title: 'Karya Saarthi - Your Trusted Work Companion',
    description:
      'From research and technical projects to modern web applications and digital solutions, Karya Saarthi helps individuals and businesses turn ideas into outcomes through structured execution and expert guidance.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Karya Saarthi - Your Trusted Work Companion',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Karya Saarthi - Your Trusted Work Companion',
    description:
      'From research and technical projects to modern web applications and digital solutions, Karya Saarthi helps individuals and businesses turn ideas into outcomes.',
    images: ['/og-image.png'],
    creator: '@karyasaarthi',
    site: '@karyasaarthi',
  },

  alternates: {
    canonical: BASE_URL,
    languages: {
      'en-US': `${BASE_URL}/?lang=en-US`,
      'en-GB': `${BASE_URL}/?lang=en-GB`,
      'en-CA': `${BASE_URL}/?lang=en-CA`,
      'en-AU': `${BASE_URL}/?lang=en-AU`,
      'en-IN': `${BASE_URL}/?lang=en-IN`,
      'x-default': BASE_URL,
    },
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || '',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(GeistSans.variable, inter.variable, sora.variable, "font-sans overflow-x-clip", geist.variable)}
    >
      <head>
        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/icon-16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* JSON-LD: Organization structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Karya Saarthi',
              url: BASE_URL,
              logo: `${BASE_URL}/logo.png`,
              sameAs: [
                'https://www.instagram.com/karyasaarthi/',
                'https://www.facebook.com/profile.php?id=61576877739779',
                'https://linkedin.com/in/karya-saarthi-693a01369',
                'https://x.com/karyasaarthi',
                'https://www.youtube.com/@KaryaSaarthi',
                'https://www.threads.com/@karyasaarthi',
                'https://t.me/karyasaarthi',
                'https://bsky.app/profile/karyasaarthi.bsky.social',
                'https://www.reddit.com/u/karyasaarthi/',
                'https://www.quora.com/profile/Karya-Saarthi',
                'https://www.tumblr.com/karyasaarthi',
                'https://www.twitch.tv/karyasaarthi',
                'https://pin.it/1GwGBkfOk',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-8595025753',
                contactType: 'customer support',
                areaServed: 'IN',
                availableLanguage: ['English', 'Hindi'],
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Gali No 1, Block A, Uttarakhand Enclave, Nathupura, Burari',
                addressLocality: 'North Delhi',
                addressRegion: 'Delhi',
                postalCode: '110084',
                addressCountry: 'IN',
              },
            }),
          }}
        />
      </head>
      <body
        className="antialiased bg-white dark:bg-[#0B2545] text-slate-900 dark:text-[#E2E8F0] overflow-x-clip w-full max-w-full min-h-screen"
        style={{
          fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)`,
        }}
        suppressHydrationWarning
      >
        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N2BL9SLZ8R"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N2BL9SLZ8R');
          `}
        </Script>
        <SilenceWarnings />
        <ThemeProvider>
          <LanguageProvider>
            <CurrencyProvider>
                <SessionInactivityGuard />
                <ReferralTracker />
                {children}
                <AutoSignupPopup />
                <OfferPopup />
                <CookieConsentBanner />
            </CurrencyProvider>
          </LanguageProvider>
        </ThemeProvider>
        <ChatbotLoader />
        {/* Automated Background Translation Engine */}
        <div id="google_translate_element" style={{ display: 'none' }} aria-hidden="true" />
        <Script id="google-translate-init" strategy="afterInteractive">
          {`
            function googleTranslateElementInit() {
              if (window.google && window.google.translate) {
                new window.google.translate.TranslateElement({
                  pageLanguage: 'en',
                  autoDisplay: false
                }, 'google_translate_element');
              }
            }
          `}
        </Script>
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
