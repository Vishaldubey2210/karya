'use client'

import { useState } from 'react'

interface FAQItem {
  q: string
  a: string
  category: string
}

const FAQS: FAQItem[] = [
  {
    category: 'Services',
    q: 'What types of services does Karya Saarthi provide?',
    a: `Karya Saarthi provides three core service divisions:

(1) Academic & Research Support: Literature reviews, thesis guidance, simulation data modeling, and technical documentation.

(2) Software & Web Development: Custom websites, full-stack portals, REST/GraphQL APIs, and cloud infrastructure.

(3) Digital Growth: Technical SEO, performance optimization, and marketing.

For time-critical needs, our Saarthi Xpress fast-track division handles eligible urgent requests after a strict feasibility assessment.`,
  },
  {
    category: 'Requests & Workflow',
    q: 'How do project requests and matching work?',
    a: 'You submit your project requirements, target deadlines, and deliverables through our online estimate form or verified contact channels. Our solutions team evaluates technical feasibility and pairs your project with vetted specialists possessing verified domain expertise. We establish an agreed milestone roadmap before any work begins.',
  },
  {
    category: 'Estimates & Pricing',
    q: 'How are estimates and pricing calculated?',
    a: 'Pricing is scoped transparently based on project complexity, technical requirements, deliverables, and turnaround urgency. We provide structured quotes in USD, GBP, CAD, AUD, EUR, or INR before commencement. We do not maintain hidden fees or undisclosed add-ons.',
  },
  {
    category: 'Delivery Timelines',
    q: 'What are realistic delivery timelines?',
    a: 'Standard software deliverables and comprehensive academic thesis guidance typically span between 1 to 4 weeks depending on scope. For urgent requirements, our Saarthi Xpress service handles expedited turnarounds, but only when technical feasibility and uncompromising quality are confirmed in advance.',
  },
  {
    category: 'Mentorship & Learning',
    q: 'How does the learning and guidance process work?',
    a: 'Unlike traditional agencies that hand over deliverables without explanation, we include guided walkthrough sessions. We explain code architecture, statistical methodology, research rationale, or deployment steps so you understand the work thoroughly and can present or defend it with confidence.',
  },
  {
    category: 'Revisions & Support',
    q: 'What is your revision and post-delivery support policy?',
    a: 'Every completed project includes a defined revision window. If any deliverable deviates from the agreed project scope or technical brief, our team refines and updates it promptly at no additional cost. Extended maintenance and post-delivery advisory are also available.',
  },
  {
    category: 'Confidentiality',
    q: 'How do you protect project privacy and intellectual property?',
    a: 'We operate under strict confidentiality standards. All codebases, research manuscripts, datasets, and proprietary business concepts remain 100% your intellectual property. We do not disclose client identities, publish private code repositories, or share confidential academic work without express authorization.',
  },
  {
    category: 'Payments & Refunds',
    q: 'What payment methods are supported and what is your refund policy?',
    a: 'We accept international credit/debit cards, bank wire transfers, and verified online gateways across supported regions. Payments are typically structured around agreed project milestones. If a project cannot be delivered due to confirmed non-feasibility or failure to meet agreed specifications, refunds are processed according to our transparent Refund Policy.',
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
      className="relative overflow-hidden scroll-mt-44 md:scroll-mt-52 py-20 sm:py-24 md:py-28 bg-gradient-to-b from-white via-[#F8FAFC] to-white border-b border-slate-200/80"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      <div id="faq" className="scroll-mt-44 md:scroll-mt-52" />

      {/* Subtle Signature Dotted Background (Matches Influencer & Referral Reference Pages) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#159B83 1.4px, transparent 1.4px)',
          backgroundSize: '26px 26px',
          opacity: 0.1,
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="relative z-10 w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Refined Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#159B83] bg-teal-50/90 border border-[#159B83]/25 px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#159B83]" />
            <span>Answers &amp; Clarifications</span>
          </span>

          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#172B45] mt-5 mb-3.5 tracking-tight leading-[1.15]"
            style={{ color: '#172B45' }}
          >
            Frequently Asked{' '}
            <span className="text-[#159B83]" style={{ color: '#159B83' }}>
              Questions
            </span>
          </h2>

          <p
            className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal"
            style={{ color: '#64748B' }}
          >
            Clear information regarding our services, workflows, estimates, revisions, and confidentiality policies.
          </p>
        </div>

        {/* Minimal, Elegant FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl bg-white transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border border-[#159B83] ring-2 ring-[#159B83]/12 shadow-md shadow-[#172B45]/[0.05]'
                    : 'border border-slate-200/90 hover:border-[#159B83]/45 shadow-2xs hover:shadow-sm'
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
                        isOpen ? 'text-[#172B45]' : 'text-[#1E293B] group-hover:text-[#159B83]'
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
                        : 'bg-teal-50/80 border border-[#159B83]/25 text-[#159B83] group-hover:bg-[#159B83] group-hover:text-white group-hover:border-[#159B83]'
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
                    className="px-5 pb-6 sm:px-6 sm:pb-7 border-t border-slate-100 pt-4 animate-in fade-in slide-in-from-top-1 duration-200"
                  >
                    <div
                      className="whitespace-pre-line text-[13.5px] sm:text-[15px] leading-[1.75] text-[#475569] font-normal"
                      style={{ color: '#475569' }}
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
        <div className="text-center mt-12 text-xs sm:text-[13px] text-[#64748B]">
          Have an unlisted question? Reach our team directly at{' '}
          <a
            href="mailto:support@karyasaarthi.com"
            className="text-[#159B83] hover:text-[#172B45] font-semibold hover:underline underline-offset-4 transition-colors"
          >
            support@karyasaarthi.com
          </a>{' '}
          or call{' '}
          <a
            href="tel:+918595025753"
            className="text-[#159B83] hover:text-[#172B45] font-semibold hover:underline underline-offset-4 transition-colors"
          >
            +91-8595025753
          </a>
          .
        </div>
      </div>
    </section>
  )
}
