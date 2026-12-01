import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  Image as ImageIcon,
  Heart,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import { fetchProducts, fetchMediaGallery } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatINR } from '../utils/currency.js';
import { getOptimizedImageUrl, getResponsiveSrcSet } from '../utils/imageOptimizer.js';

const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Digital Products',
  'Accessories',
];

export default function ShopSection({
  selectedCategory = 'All',
  onSelectCategory,
  onProductsLoaded,
}) {
  const { addToCart } = useCart();
  const { wishlistIds, toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [cloudMedia, setCloudMedia] = useState([]);
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('search') || '';
    } catch {
      return '';
    }
  });
  const [sortBy, setSortBy] = useState('newest');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewQty, setQuickViewQty] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory, searchQuery, sortBy, wishlistOnly]);

  useEffect(() => {
    let active = true;

    const loadStoreData = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const res = await fetchProducts({
          category: selectedCategory,
          search: searchQuery,
          sort: sortBy,
          page,
          limit: wishlistOnly ? 50 : 8,
        });
        if (active) {
          const fetched = res.data || [];
          const list = wishlistOnly
            ? fetched.filter((item) => wishlistIds.includes(item._id))
            : fetched;
          setProducts(list);
          onProductsLoaded?.(list);
          setPagination(
            wishlistOnly
              ? { page: 1, pages: 1, total: list.length }
              : res.pagination || { page: 1, pages: 1, total: list.length }
          );
        }
      } catch (err) {
        if (active) {
          setProducts([]);
          const status = err.response?.status;
          const serverMsg = err.response?.data?.message;
          const dbInfo = err.response?.data?.database;
          const target = `${err.config?.baseURL || ''}${err.config?.url || '/api/products'}`;
          const detail = dbInfo
            ? ` (uriConfigured: ${dbInfo.uriConfigured}, state: ${dbInfo.state}${dbInfo.lastError ? `, reason: ${dbInfo.lastError}` : ''})`
            : '';
          setErrorMsg(
            serverMsg
              ? `${serverMsg}${detail}`
              : `Unable to load products (${status ? `HTTP ${status}` : err.message} on ${target}).`
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    const timer = setTimeout(loadStoreData, searchQuery ? 250 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [selectedCategory, searchQuery, sortBy, page, reloadTick, wishlistOnly, wishlistIds]);

  const galleryRef = useRef(null);
  const [galleryRequested, setGalleryRequested] = useState(false);

  useEffect(() => {
    const node = galleryRef.current;
    if (!node || galleryRequested) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setGalleryRequested(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [galleryRequested]);

  useEffect(() => {
    if (!galleryRequested) return;
    fetchMediaGallery()
      .then((res) => setCloudMedia(res.data || []))
      .catch(() => setCloudMedia([]));
  }, [galleryRequested]);

  const handleAddToCart = (product, qty = 1) => {
    const added = addToCart(product, qty);
    if (added) {
      showToast(`Added "${product.name}" to bag`);
    } else {
      showToast('This item is currently out of stock', 'error');
    }
  };

  return (
    <section id="shop" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Catalogue Header */}
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#4B5563] uppercase">
            Curated Catalogue
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#111827] sm:text-4xl">
            Shop Catalogue
          </h2>
        </div>

        {/* Minimalist Olivienne-Style Filter Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E0] pb-4 text-xs text-[#4B5563]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#111827]">Shop</span>
            <span>·</span>
            <span>{wishlistOnly ? 'Saved Wishlist' : selectedCategory}</span>
            <span>·</span>
            <span>View All</span>
          </div>

          <div className="flex items-center gap-5">
            <span className="tabular-nums">{pagination.total} items</span>
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 font-medium text-[#111827] transition-opacity hover:opacity-70"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filter &amp; Sort
            </button>
          </div>
        </div>

        {/* Category Pills + Search + Sort Bar */}
        <div
          className={`mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between ${
            filtersOpen ? 'block' : 'flex'
          }`}
        >
          <div className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {CATEGORIES.map((cat) => {
              const active = !wishlistOnly && selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setWishlistOnly(false);
                    onSelectCategory?.(cat);
                  }}
                  className={`shrink-0 px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors ${
                    active
                      ? 'bg-[#111827] text-white'
                      : 'border border-[#E5E5E0] bg-white text-[#4B5563] hover:border-[#111827] hover:text-[#111827]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setWishlistOnly((prev) => !prev)}
              className={`inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors ${
                wishlistOnly
                  ? 'bg-[#16386D] text-white'
                  : 'border border-[#E5E5E0] bg-white text-[#4B5563] hover:border-[#111827] hover:text-[#111827]'
              }`}
            >
              <Heart className={`h-3 w-3 ${wishlistOnly ? 'fill-current' : ''}`} aria-hidden="true" />
              Saved ({wishlistIds.length})
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-56">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4B5563]"
                aria-hidden="true"
              />
              <input
                id="store-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items..."
                aria-label="Search products"
                className="w-full border border-[#E5E5E0] bg-[#F6F6F4] py-1.5 pl-8 pr-3 text-xs text-[#111827] placeholder:text-[#4B5563] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="border border-[#E5E5E0] bg-[#F6F6F4] px-3 py-1.5 text-xs text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="space-y-3">
                <div className="aspect-[3/4] animate-pulse bg-[#F3F3F0]" />
                <div className="mx-auto h-3.5 w-2/3 animate-pulse bg-[#F3F3F0]" />
                <div className="mx-auto h-3 w-1/3 animate-pulse bg-[#F3F3F0]" />
              </div>
            ))}
          </div>
        ) : errorMsg ? (
          <div className="mt-10 border border-amber-200 bg-amber-50 p-10 text-center">
            <p className="text-sm font-medium text-amber-900">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="mt-4 inline-flex items-center gap-1.5 bg-[#111827] px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:bg-[#16386D]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry Connection
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10 border border-[#E5E5E0] bg-[#F6F6F4] p-12 text-center">
            <p className="font-editorial text-xl font-semibold text-[#111827]">
              No products matched your selection.
            </p>
            <p className="mt-1.5 text-xs text-[#4B5563]">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setWishlistOnly(false);
                onSelectCategory?.('All');
              }}
              className="mt-5 bg-[#111827] px-6 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#16386D]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Olivienne-Inspired Clean Gallery Grid (2-col on mobile, 4-col on desktop) */}
            <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
              {products.map((product) => {
                const wishlisted = isWishlisted(product._id);
                const inStock = product.stock > 0;
                const discountPct =
                  product.compareAtPrice && product.compareAtPrice > product.price
                    ? Math.round(
                        ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
                      )
                    : 0;

                return (
                  <article key={product._id} className="group flex flex-col">
                    {/* Studio Image Frame */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#F3F3F0]">
                      <Link
                        to={`/product/${product.slug || product._id}`}
                        className="block h-full w-full"
                      >
                        <img
                          src={getOptimizedImageUrl(product.imageUrl, 320, 427)}
                          srcSet={getResponsiveSrcSet(product.imageUrl, [200, 320, 480], 4 / 3)}
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 44vw, 23vw"
                          alt={product.name}
                          width="320"
                          height="427"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>

                      {discountPct > 0 && (
                        <span className="absolute left-3 top-3 bg-[#111827] px-2 py-0.5 text-[10px] font-medium tracking-wider text-white uppercase">
                          -{discountPct}%
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          toggleWishlist(product._id);
                          showToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
                        }}
                        aria-label={
                          wishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 transition-all hover:scale-105 ${
                          wishlisted ? 'text-red-600' : 'text-[#4B5563] hover:text-[#111827]'
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
                      </button>

                      {/* Subtle Bottom Action Strip on Hover (Desktop) */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full items-center border-t border-[#E5E5E0] bg-white/95 backdrop-blur-xs transition-transform duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 lg:flex">
                        <button
                          type="button"
                          onClick={() => {
                            setQuickViewProduct(product);
                            setQuickViewQty(1);
                          }}
                          className="flex flex-1 items-center justify-center gap-1.5 border-r border-[#E5E5E0] py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#111827] uppercase hover:bg-[#F6F6F4]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Quick View
                        </button>
                        <button
                          type="button"
                          disabled={!inStock}
                          onClick={() => handleAddToCart(product, 1)}
                          className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#16386D] uppercase hover:bg-[#16386D] hover:text-white disabled:opacity-40"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          {inStock ? 'Add to Bag' : 'Sold Out'}
                        </button>
                      </div>
                    </div>

                    {/* Centered Minimalist Caption & Price (Olivienne Style) */}
                    <div className="mt-3.5 text-center">
                      <Link
                        to={`/product/${product.slug || product._id}`}
                        className="block text-[13px] font-medium text-[#111827] transition-colors hover:text-[#16386D] line-clamp-1"
                      >
                        {product.name}
                      </Link>

                      <div className="mt-1 flex items-center justify-center gap-2 text-xs tabular-nums">
                        <span className="font-medium text-[#111827]">
                          {formatINR(product.price)}
                        </span>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <span className="text-[#525866] line-through">
                            {formatINR(product.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      {/* Touch/Mobile Quick Add */}
                      <button
                        type="button"
                        disabled={!inStock}
                        onClick={() => handleAddToCart(product, 1)}
                        className="mt-2.5 inline-flex items-center gap-1 border border-[#E5E5E0] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.1em] text-[#111827] uppercase hover:border-[#111827] disabled:opacity-40 lg:hidden"
                      >
                        {inStock ? 'Add to Bag' : 'Out of Stock'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {pagination.pages > 1 && (
              <div className="mt-14 flex items-center justify-center gap-4 border-t border-[#E5E5E0] pt-8">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 border border-[#E5E5E0] px-4 py-2 text-xs font-medium text-[#111827] hover:border-[#111827] disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Prev
                </button>
                <span className="text-xs font-medium text-[#4B5563] tabular-nums">
                  {pagination.page} / {pagination.pages}
                </span>
                <button
                  type="button"
                  disabled={page >= pagination.pages}
                  onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
                  className="inline-flex items-center gap-1 border border-[#E5E5E0] px-4 py-2 text-xs font-medium text-[#111827] hover:border-[#111827] disabled:opacity-35"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Live Cloudinary Media Showcase (Deferred until near viewport) */}
        <div ref={galleryRef}>
          {cloudMedia.length > 0 && (
            <div className="mt-16 border border-[#E5E5E0] bg-[#F6F6F4] p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-[#16386D]" aria-hidden="true" />
                <h3 className="font-editorial text-xl font-semibold text-[#111827]">
                  Studio Media Archive (Cloudinary)
                </h3>
              </div>
              <p className="mt-1 text-xs text-[#4B5563]">
                Live photos uploaded from the Admin Portal and fetched directly from Cloudinary CDN.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {cloudMedia.map((img) => (
                  <div key={img.publicId} className="overflow-hidden border border-[#E5E5E0] bg-white">
                    <img
                      src={getOptimizedImageUrl(img.url, 200, 200)}
                      srcSet={getResponsiveSrcSet(img.url, [160, 200, 320], 1)}
                      sizes="(max-width: 640px) 44vw, 190px"
                      alt={`Product archive photo: ${img.publicId.split('/').pop()}`}
                      width="200"
                      height="200"
                      loading="lazy"
                      decoding="async"
                      className="aspect-square h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view for ${quickViewProduct.name}`}
        >
          <div className="animate-fade-in-up relative grid max-h-[90dvh] w-full max-w-2xl grid-cols-1 overflow-y-auto border border-[#E5E5E0] bg-white shadow-2xl sm:grid-cols-12">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111827] shadow-xs hover:bg-[#F6F6F4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="bg-[#F3F3F0] sm:col-span-6">
              <img
                src={getOptimizedImageUrl(quickViewProduct.imageUrl, 640, 640)}
                srcSet={getResponsiveSrcSet(quickViewProduct.imageUrl, [400, 640, 840], 1)}
                sizes="(max-width: 640px) 92vw, 340px"
                alt={quickViewProduct.name}
                width="640"
                height="640"
                decoding="async"
                className="h-72 w-full object-cover sm:h-full"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#4B5563] uppercase">
                  {quickViewProduct.category}
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#111827]">
                  {quickViewProduct.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-lg font-semibold text-[#111827]">
                    {formatINR(quickViewProduct.price)}
                  </span>
                  {quickViewProduct.compareAtPrice &&
                    quickViewProduct.compareAtPrice > quickViewProduct.price && (
                      <span className="text-xs text-[#525866] line-through">
                        {formatINR(quickViewProduct.compareAtPrice)}
                      </span>
                    )}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#4B5563]">
                  {quickViewProduct.description}
                </p>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {quickViewProduct.stock > 0
                      ? `${quickViewProduct.stock} units available`
                      : 'Out of stock'}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center border border-[#E5E5E0]">
                    <button
                      type="button"
                      onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                      className="px-3 py-2 text-xs font-semibold"
                    >
                      −
                    </button>
                    <span className="px-2.5 text-xs font-semibold tabular-nums">{quickViewQty}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuickViewQty((q) => Math.min(quickViewProduct.stock || 99, q + 1))
                      }
                      className="px-3 py-2 text-xs font-semibold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={quickViewProduct.stock <= 0}
                    onClick={() => {
                      handleAddToCart(quickViewProduct, quickViewQty);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 bg-[#111827] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#16386D] disabled:opacity-45"
                  >
                    Add to Bag
                  </button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug || quickViewProduct._id}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="block w-full border border-[#E5E5E0] py-2 text-center text-[11px] font-medium tracking-[0.1em] text-[#111827] uppercase hover:border-[#111827]"
                >
                  View Full Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
