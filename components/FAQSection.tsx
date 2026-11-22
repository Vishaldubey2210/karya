'use client'

import { useState } from 'react'

interface FAQItem {
  q: string
  a: string
  category: string
}

const FAQS: FAQItem[] = [
  {
    category: 'Confidentiality & IP',
    q: 'Is my project and personal information 100% confidential?',
    a: 'Yes, every project is protected under a strict Non-Disclosure Agreement (NDA). All intellectual property, source code, research findings, and custom assets are 100% transferred to you upon completion. We never publish, resell, or share your work with third parties.',
  },
  {
    category: 'Originality & Academic Standards',
    q: 'Do you guarantee plagiarism-free and AI-free academic work?',
    a: 'Absolutely. All academic submissions, research papers, and dissertations undergo strict verification via Turnitin (guaranteeing under 5% similarity score excluding bibliography). We provide official plagiarism and AI-detection reports with every delivery.',
  },
  {
    category: 'Payments & Global Invoicing',
    q: 'What payment methods do you accept for international clients?',
    a: 'We accept payments globally in USD, EUR, GBP, AUD, CAD, and INR. Clients can pay securely via Stripe, Razorpay, credit/debit cards, PayPal, and international bank wire transfers with instant invoices.',
  },
  {
    category: 'Mentorship & Delivery Model',
    q: 'What is the Learn + Build model and how does it help me?',
    a: 'Our unique Learn + Build approach means we don\'t just hand over a completed project. We schedule 1-on-1 walkthrough video sessions, provide annotated code documentation, and explain every architectural decision so you can confidently present, defend, or expand your project.',
  },
  {
    category: 'Fast-Track Delivery',
    q: 'How fast can Saarthi Express deliver urgent requirements?',
    a: 'Saarthi Express is our priority emergency sprint service capable of delivering urgent software bug fixes, research critiques, draft proofreading, and presentation decks within 1 to 24 hours without compromising quality.',
  },
  {
    category: 'Revisions & Warranty',
    q: 'What is your revision and post-delivery support policy?',
    a: 'We offer unlimited free revisions within 14 days of project milestone delivery. Additionally, all software development and digital products include a 6-month post-delivery warranty covering bug fixes, deployment support, and minor adjustments.',
  },
  {
    category: 'Shipping & Physical Delivery',
    q: 'Can physical 3D models and exhibition craft kits be shipped internationally?',
    a: 'Yes, Saarthi Craft items (including B.Ed TLM, architectural models, robotics exhibition kits, and medical 3D exhibits) are securely packed in shockproof industrial packaging and shipped domestically via BlueDart/DTDC and internationally via DHL/FedEx with live tracking.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  // Schema.org FAQPage structured data
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }

  return (
    <section
      id="faqs"
      aria-label="Frequently Asked Questions"
      className="relative overflow-hidden scroll-mt-44 md:scroll-mt-52 py-20 sm:py-24 md:py-28 bg-gradient-to-b from-white via-[#F8FAFC] to-white dark:from-[#050D1A] dark:via-[#0A1120] dark:to-[#050D1A] border-b border-slate-200/80 dark:border-slate-800"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      <div id="faq" className="scroll-mt-44 md:scroll-mt-52" />

      {/* Subtle Signature Dotted Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-10 dark:opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#159B83 1.4px, transparent 1.4px)',
          backgroundSize: '26px 26px',
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Refined Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#159B83] bg-teal-50/90 dark:bg-teal-950/60 border border-[#159B83]/25 px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#159B83]" />
            <span>Answers &amp; Clarifications</span>
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#172B45] dark:text-white mt-5 mb-3.5 tracking-tight leading-[1.15]"
          >
            Frequently Asked{' '}
            <span className="text-[#159B83]">
              Questions
            </span>
          </h2>

          <p
            className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed font-normal"
          >
            Clear information regarding confidentiality, originality standards, international payments, and guaranteed deliveries.
          </p>
        </div>

        {/* Minimal, Elegant FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white dark:bg-[#0E1626] border border-[#159B83] ring-2 ring-[#159B83]/12 shadow-md shadow-[#172B45]/[0.05]'
                    : 'bg-white dark:bg-[#0A1120] border border-slate-200/90 dark:border-slate-800 hover:border-[#159B83]/45 shadow-2xs hover:shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159B83] transition-colors group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <div className="space-y-1 pr-2">
                    <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#159B83]">
                      {faq.category}
                    </span>
                    <span
                      className={`block text-sm sm:text-base font-bold leading-snug transition-colors ${
                        isOpen ? 'text-[#172B45] dark:text-teal-400' : 'text-[#1E293B] dark:text-slate-100 group-hover:text-[#159B83]'
                      }`}
                    >
                      {faq.q}
                    </span>
                  </div>

                  {/* Teal Expand / Collapse Circle Button */}
                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#159B83] text-white shadow-xs'
                        : 'bg-teal-50/80 dark:bg-slate-800 border border-[#159B83]/25 text-[#159B83] group-hover:bg-[#159B83] group-hover:text-white group-hover:border-[#159B83]'
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-5 pb-6 sm:px-6 sm:pb-7 border-t border-slate-100 dark:border-slate-800/80 pt-4 animate-in fade-in slide-in-from-top-1 duration-200"
                  >
                    <div
                      className="whitespace-pre-line text-[13.5px] sm:text-[15px] leading-[1.75] text-[#475569] dark:text-slate-300 font-normal"
                    >
                      {faq.a}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Clean Direct Support Footer Line */}
        <div className="text-center mt-12 text-xs sm:text-[13px] text-[#64748B] dark:text-slate-400">
          Have an unlisted question? Reach our team directly at{' '}
          <a
            href="mailto:support@karyasaarthi.com"
            className="text-[#159B83] hover:text-[#172B45] dark:hover:text-teal-300 font-semibold hover:underline underline-offset-4 transition-colors"
          >
            support@karyasaarthi.com
          </a>{' '}
          or call{' '}
          <a
            href="tel:+918595025753"
            className="text-[#159B83] hover:text-[#172B45] dark:hover:text-teal-300 font-semibold hover:underline underline-offset-4 transition-colors"
          >
            +91-8595025753
          </a>
          .
        </div>
      </div>
    </section>
  )
}
