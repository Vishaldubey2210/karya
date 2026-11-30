import { useEffect, useRef, useState } from 'react';

const STATS = [
  { target: 250, suffix: '+', label: 'Orders Fulfilled' },
  { target: 150, suffix: '+', label: 'Happy Customers' },
  { target: 50, suffix: '+', label: 'Curated Products' },
  { target: 98, suffix: '%', label: 'Customer Satisfaction' },
];

function AnimatedCounter({ target, suffix, shouldAnimate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let frameId;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target]);

  return (
    <span className="font-editorial text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-5xl">
      {count}
      <span className="text-slate-400">{suffix}</span>
    </span>
  );
}

export default function WhyChooseUsSection() {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="bg-[#111827] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-slate-400 uppercase">
              By The Numbers
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Trusted by Everyday Shoppers
            </h2>
          </div>
          <p className="max-w-sm text-xs text-slate-400">
            Sample storefront statistics for illustrative demonstration only.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-800">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                shouldAnimate={hasAnimated}
              />
              <p className="mt-2.5 text-xs font-medium tracking-[0.06em] text-slate-300 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
