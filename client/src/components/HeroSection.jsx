import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getOptimizedImageUrl, getResponsiveSrcSet } from '../utils/imageOptimizer.js';

const HERO_SLIDES = [
  {
    headline: 'Shop Curated Products Crafted for Everyday Living.',
    eyebrow: 'ESSENTIALS  ·  CRAFTED FOR EVERYDAY LIVING.',
    description:
      'Discover electronics, fashion, home essentials, and accessories — backed by fast delivery across India and transparent pricing.',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#shop',
    image:
      'https://res.cloudinary.com/dwuoqlv4c/image/upload/f_auto,q_auto/nexora-store/products/nexora-pro-wireless-headphones',
    imageAlt: 'Studio wireless headphones featured in Nexora Store editorial collection',
  },
  {
    headline: 'Minimalist Form. Everyday Utility.',
    eyebrow: 'NEW SEASON  ·  CURATED HARDWARE & AUDIO.',
    description:
      'Precision-built desk accessories, wireless audio, and smart companions selected for clarity and durability.',
    ctaLabel: 'EXPLORE COLLECTION',
    ctaHref: '#shop',
    image:
      'https://res.cloudinary.com/dwuoqlv4c/image/upload/f_auto,q_auto/nexora-store/products/minimalist-smart-watch-series-x',
    imageAlt: 'Minimalist smart watch featured in Nexora Store collection',
  },
  {
    headline: 'Designed for Calm Spaces & Modern Wardrobes.',
    eyebrow: 'HOME & FASHION  ·  THOUGHTFUL MATERIALS.',
    description:
      'Organic cotton staples, architectural lighting, and hand-glazed stoneware shipped within 24 hours across India.',
    ctaLabel: 'BROWSE CATEGORIES',
    ctaHref: '#categories',
    image:
      'https://res.cloudinary.com/dwuoqlv4c/image/upload/f_auto,q_auto/nexora-store/banners/boutique-showcase',
    imageAlt: 'Curated Nexora Store boutique apparel and living showcase',
  },
];

export default function HeroSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = HERO_SLIDES[slideIndex];

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section id="home" className="bg-white pt-2 pb-12 sm:pt-6 sm:pb-20">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Framed Editorial Studio Canvas */}
        <div className="relative overflow-hidden bg-[#F6F6F4] px-5 py-9 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="animate-fade-in-up lg:col-span-6">
              <h1 className="font-editorial text-[2rem] font-bold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem]">
                {current.headline}
              </h1>

              <p className="mt-4 text-[10px] font-medium tracking-[0.18em] text-[#4B5563] uppercase sm:mt-5 sm:text-[11px]">
                {current.eyebrow}
              </p>

              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#6B7280] sm:mt-4 sm:text-base">
                {current.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={current.ctaHref}
                  className="inline-flex w-full items-center justify-center bg-[#16386D] px-8 py-3.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#111827] sm:w-auto"
                >
                  {current.ctaLabel}
                </a>
                <a
                  href="#categories"
                  className="inline-flex w-full items-center justify-center border border-[#D1D5DB] bg-transparent px-6 py-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#111827] uppercase transition-colors hover:border-[#111827] sm:w-auto"
                >
                  Browse Categories
                </a>
              </div>
            </div>

            {/* Right Column: Clean Studio Product Visual */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg overflow-hidden bg-[#ECECE8]">
                <img
                  key={current.image}
                  src={getOptimizedImageUrl(current.image, 900)}
                  srcSet={getResponsiveSrcSet(current.image, [480, 800, 1100])}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={current.imageAlt}
                  width="1100"
                  height="825"
                  fetchPriority="high"
                  decoding="sync"
                  className="animate-fade-in aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>

          {/* Minimalist Bottom-Right Pagination Control (← 1 / 3 →) */}
          <div className="mt-10 flex items-center justify-between border-t border-[#E5E5E0] pt-5 sm:mt-12">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.08em] text-[#6B7280] uppercase">
              <span>Express Dispatch Across India</span>
              <span>·</span>
              <span>INR Transparent Pricing</span>
              <span>·</span>
              <span>30-Day Returns</span>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-[#111827] tabular-nums">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous showcase slide"
                className="p-1 text-[#6B7280] transition-colors hover:text-[#111827]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span>
                {slideIndex + 1} / {HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next showcase slide"
                className="p-1 text-[#6B7280] transition-colors hover:text-[#111827]"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
