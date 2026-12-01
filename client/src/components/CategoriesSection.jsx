import { ArrowUpRight } from 'lucide-react';
import { getOptimizedImageUrl, getResponsiveSrcSet } from '../utils/imageOptimizer.js';

const CATEGORY_TILES = [
  {
    name: 'Electronics',
    description: 'Wireless audio, mechanical keyboards, and smart tech gear.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/products/nexora-pro-wireless-headphones',
  },
  {
    name: 'Fashion',
    description: 'Heavyweight organic apparel and structured carry essentials.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/products/classic-everyday-cotton-hoodie',
  },
  {
    name: 'Home & Living',
    description: 'Architectural lighting and refined ceramic workspace pieces.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/products/ergonomic-studio-desk-lamp',
  },
  {
    name: 'Accessories',
    description: 'Sapphire timepieces, eyewear, and everyday carry companions.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/products/minimalist-smart-watch-series-x',
  },
  {
    name: 'Digital Products',
    description: 'Production-ready UI kits, design systems, and templates.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/products/mern-saas-storefront-starter-kit',
  },
  {
    name: 'All',
    label: 'View All Products',
    description: 'Explore every curated piece across the entire Nexora catalog.',
    image: 'https://res.cloudinary.com/dwuoqlv4c/image/upload/nexora-store/banners/boutique-showcase',
  },
];

export default function CategoriesSection({ onSelectCategory }) {
  const handlePick = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    const el = document.getElementById('shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="categories"
      className="border-t border-[#E5E5E0] bg-[#F6F6F4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#4B5563] uppercase">
            Departments
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#111827] sm:text-4xl">
            Shop by Category
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#4B5563]">
            Select a curated department to filter the catalogue.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
          {CATEGORY_TILES.map(({ name, label, description, image }) => (
            <button
              key={name}
              type="button"
              onClick={() => handlePick(name)}
              className="group relative flex h-44 flex-col justify-end overflow-hidden bg-[#111827] p-4 text-left transition-all duration-300 sm:h-64 sm:p-6"
            >
              <img
                src={getOptimizedImageUrl(image, 400, 260)}
                srcSet={getResponsiveSrcSet(image, [280, 400, 560], 0.65)}
                sizes="(max-width: 640px) 46vw, 31vw"
                alt={label || name}
                width="400"
                height="260"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/35 to-transparent"
              />
              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-base font-semibold text-white sm:text-xl">
                    {label || name}
                  </h3>
                  <p className="mt-1 hidden text-xs leading-relaxed text-slate-200 line-clamp-2 sm:block">
                    {description}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#111827]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
