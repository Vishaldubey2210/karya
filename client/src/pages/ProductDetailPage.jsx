import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Heart, ShoppingCart, CheckCircle2, Truck, ShieldCheck, Loader2 } from 'lucide-react';
import { fetchProductBySlug } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatINR } from '../utils/currency.js';
import { getOptimizedImageUrl, getResponsiveSrcSet } from '../utils/imageOptimizer.js';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://nexorastore.example.com').replace(/\/$/, '');

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchProductBySlug(slug)
      .then((res) => {
        if (active) setProduct(res.data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Product not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#3867F5]" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-[#111827]">Product unavailable</h1>
        <p className="mt-2 text-sm text-[#667085]">{error}</p>
        <Link
          to="/#shop"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3867F5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Store
        </Link>
      </section>
    );
  }

  const wishlisted = isWishlisted(product._id);
  const inStock = product.stock > 0;
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const canonicalUrl = `${SITE_URL}/product/${product.slug}`;

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.imageUrl,
    description: product.description,
    category: product.category,
    sku: product._id,
    brand: {
      '@type': 'Brand',
      name: 'Nexora Store',
    },
    offers: {
      '@type': 'Offer',
      url: canonicalUrl,
      priceCurrency: 'INR',
      price: Number(product.price).toFixed(2),
      itemCondition: 'https://schema.org/NewCondition',
      availability: inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Nexora Store',
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.category,
        item: `${SITE_URL}/#shop`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <Helmet>
        <html lang="en-IN" />
        <title>{`${product.name} (${formatINR(product.price)}) | Nexora Store`}</title>
        <meta name="description" content={product.description.slice(0, 155)} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${product.name} | Nexora Store`} />
        <meta property="og:description" content={product.description.slice(0, 155)} />
        <meta property="og:image" content={product.imageUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="product:price:amount" content={Number(product.price).toFixed(2)} />
        <meta property="product:price:currency" content="INR" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.name} | Nexora Store`} />
        <meta name="twitter:description" content={product.description.slice(0, 155)} />
        <meta name="twitter:image" content={product.imageUrl} />
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#667085]">
          <Link to="/" className="hover:text-[#111827]">
            Home
          </Link>
          <span>/</span>
          <Link to="/#shop" className="hover:text-[#111827]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="font-medium text-[#111827]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC]">
              <img
                src={getOptimizedImageUrl(product.imageUrl, 800, 600)}
                srcSet={getResponsiveSrcSet(product.imageUrl, [480, 800, 1100], 0.75)}
                sizes="(max-width: 1024px) 92vw, 46vw"
                alt={product.name}
                width="800"
                height="600"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-md bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 text-xs font-semibold text-[#3867F5]">
              {product.category}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#111827]">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-lg text-[#667085] line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#667085]">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm">
              <CheckCircle2
                className={`h-4 w-4 ${inStock ? 'text-emerald-600' : 'text-red-600'}`}
                aria-hidden="true"
              />
              <span className={inStock ? 'font-medium text-emerald-700' : 'font-medium text-red-700'}>
                {inStock ? `In stock (${product.stock} available)` : 'Out of stock'}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                >
                  -
                </button>
                <span className="px-4 text-sm font-bold text-[#111827]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  className="px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F8FAFC]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!inStock}
                onClick={() => {
                  addToCart(product, quantity);
                  showToast(`Added ${product.name} to cart`);
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3867F5] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2952D9] disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product._id);
                  showToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
                }}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`rounded-full border p-3 transition-colors ${
                  wishlisted
                    ? 'border-red-200 bg-red-50 text-red-600'
                    : 'border-[#E5E7EB] text-[#667085] hover:text-[#111827]'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E5E7EB] pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 text-xs text-[#667085]">
                <Truck className="h-4 w-4 text-[#3867F5]" aria-hidden="true" />
                <span>Fast tracked dispatch across India within 24h</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#667085]">
                <ShieldCheck className="h-4 w-4 text-[#3867F5]" aria-hidden="true" />
                <span>30-day quality guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
