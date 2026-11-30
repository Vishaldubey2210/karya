import { Helmet } from 'react-helmet-async';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://nexorastore.example.com').replace(/\/$/, '');

export const STORE_FAQS = [
  {
    question: 'How fast does Nexora Store ship across India?',
    answer:
      'In-stock orders are packed and dispatched within 24 hours from our Bengaluru fulfillment center with tracked delivery across India.',
  },
  {
    question: 'Are all prices displayed in Indian Rupees (INR)?',
    answer:
      'Yes. All product prices, discounts, and order subtotals across Nexora Store are listed in Indian Rupees (₹ / INR).',
  },
  {
    question: 'What is Nexora Store’s return policy?',
    answer:
      'Eligible unused items in original packaging can be returned or exchanged within 30 days of delivery.',
  },
  {
    question: 'How do I contact customer care or request bulk orders?',
    answer:
      'You can reach our Bengaluru customer support desk at support@nexorastore.example.com, call +91 80 4123 9876, or submit the Customer Support form on our website.',
  },
];

export default function SeoHead({
  title = 'Nexora Store | Curated Electronics, Fashion & Home Essentials',
  description = 'Shop curated electronics, fashion, home essentials and accessories at Nexora Store. Discover quality products and an effortless shopping experience.',
  path = '/',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1',
  includeSchemas = false,
  products = [],
}) {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const ogImageUrl = `${SITE_URL}/favicon.svg`;

  const onlineStoreSchema = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Nexora Store',
    url: SITE_URL,
    logo: ogImageUrl,
    image: ogImageUrl,
    description,
    currenciesAccepted: 'INR',
    priceRange: '₹₹',
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '24, 100 Feet Road, Indiranagar',
      addressLocality: 'Bengaluru',
      addressRegion: 'KA',
      postalCode: '560038',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 12.9784,
      longitude: 77.6408,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+91-80-4123-9876',
      email: 'support@nexorastore.example.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Nexora Store',
    url: SITE_URL,
    description,
    inLanguage: 'en-IN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?search={search_term_string}#shop`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: STORE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const itemListSchema =
    products.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Nexora Store Featured Products',
          numberOfItems: products.length,
          itemListElement: products.map((p, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE_URL}/product/${p.slug || p._id}`,
            item: {
              '@type': 'Product',
              name: p.name,
              image: p.imageUrl,
              description: p.description,
              category: p.category,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: Number(p.price).toFixed(2),
                availability:
                  p.stock > 0
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/OutOfStock',
                url: `${SITE_URL}/product/${p.slug || p._id}`,
              },
            },
          })),
        }
      : null;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="theme-color" content="#101828" />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      {/* Geo Meta Tags */}
      <meta name="geo.region" content="IN-KA" />
      <meta name="geo.placename" content="Bengaluru, Karnataka, India" />
      <meta name="geo.position" content="12.9784;77.6408" />
      <meta name="ICBM" content="12.9784, 77.6408" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content="Nexora Store" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {includeSchemas && (
        <script type="application/ld+json">{JSON.stringify(onlineStoreSchema)}</script>
      )}
      {includeSchemas && (
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      )}
      {includeSchemas && (
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      )}
      {includeSchemas && itemListSchema && (
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      )}
    </Helmet>
  );
}
