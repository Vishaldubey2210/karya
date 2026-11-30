import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { STORE_FAQS } from './SeoHead.jsx';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="border-t border-[#E5E5E0] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
            Information
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-[#6B7280]">
            Clear answers on shipping across India, INR pricing, returns, and support.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
          {STORE_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-[#111827] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#111827]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
