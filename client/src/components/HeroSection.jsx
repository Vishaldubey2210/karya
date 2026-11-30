import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    headline: 'Shop Curated Products Crafted for Everyday Living.',
    eyebrow: 'ESSENTIALS  ·  CRAFTED FOR EVERYDAY LIVING.',
    description:
      'Discover electronics, fashion, home essentials, and accessories — backed by fast delivery across India and transparent pricing.',
    ctaLabel: 'SHOP NOW',
    ctaHref: '#shop',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1100&q=85',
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
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1100&q=85',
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
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85',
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
    <section id="home" className="bg-white pt-4 pb-14 sm:pt-6 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Framed Editorial Studio Canvas (Inspired by TARĒSSO reference) */}
        <div className="relative overflow-hidden bg-[#F6F6F4] px-6 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: High-Contrast Serif Headline & Sharp Rectangular CTA */}
            <div className="animate-fade-in-up lg:col-span-6">
              <h1 className="font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem]">
                {current.headline}
              </h1>

              <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-[#4B5563] uppercase">
                {current.eyebrow}
              </p>

              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#6B7280] sm:text-base">
                {current.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={current.ctaHref}
                  className="inline-flex items-center justify-center bg-[#16386D] px-8 py-3.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#111827] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16386D] focus-visible:ring-offset-2"
                >
                  {current.ctaLabel}
                </a>
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center border border-[#D1D5DB] bg-transparent px-6 py-3.5 text-[11px] font-semibold tracking-[0.14em] text-[#111827] uppercase transition-colors hover:border-[#111827]"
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
                  src={current.image}
                  alt={current.imageAlt}
                  width="1100"
                  height="825"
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
