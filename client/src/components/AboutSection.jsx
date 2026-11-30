import { ShieldCheck, Truck, Award, Headphones } from 'lucide-react';

const PILLARS = [
  {
    icon: Award,
    title: 'Curated Quality',
    description:
      'Every item in our catalog is vetted for material quality, reliability, and everyday usefulness.',
  },
  {
    icon: Truck,
    title: 'Fast Dispatch',
    description:
      'Orders are packed and dispatched within 24 hours across India with end-to-end tracking.',
  },
  {
    icon: ShieldCheck,
    title: 'Protected Checkout',
    description:
      'Validated order processing and transparent INR pricing with zero hidden charges.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description:
      'Real human support for product questions, bulk inquiries, and 30-day returns.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-[#E5E5E0] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
              Our Philosophy
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Built Around Thoughtful Shopping
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Nexora Store brings together modern electronics, apparel, home essentials, and digital goods in one calm storefront—powered by Cloudinary media delivery and real-time order management.
            </p>

            <div className="mt-8 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
              <div className="py-5">
                <h3 className="text-sm font-semibold text-[#111827]">Our Promise</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                  Honest product photography, clear specifications, and dependable customer service on every order.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-sm font-semibold text-[#111827]">Seamless Experience</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                  From instant search and category filtering to effortless cart checkout, shopping stays fast on every device.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-sm font-semibold text-[#111827]">Curated Product Selection</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                  Instead of endless clutter, we focus on durable, practical essentials designed to last.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center lg:col-span-7">
            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
              {PILLARS.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="border border-[#E5E5E0] bg-[#F6F6F4] p-7 transition-colors duration-200 hover:border-[#111827]/35 hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center border border-[#E5E5E0] bg-white text-[#16386D]">
                    <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  <h4 className="mt-5 text-base font-semibold text-[#111827]">
                    {title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
