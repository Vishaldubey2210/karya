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
    a: 'Karya Saarthi provides three core service divisions: (1) Academic and Research Support (literature reviews, thesis guidance, simulation data modeling, technical documentation); (2) Software and Web Development (custom websites, full-stack portals, REST/GraphQL APIs, cloud infrastructure); and (3) Digital Growth (technical SEO, performance optimization, and marketing). For time-critical needs, our Saarthi Xpress fast-track division handles eligible urgent requests after a strict feasibility assessment.',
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
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-20 md:py-28 bg-white border-b border-slate-200"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="w-full max-w-[1600px] 2xl:max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-3.5 py-1.5 rounded-full font-semibold">
            Answers & Clarifications
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 tracking-tight"
            style={{ color: '#0f172a' }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-sm sm:text-base text-slate-700 mt-2"
            style={{ color: '#334155' }}
          >
            Clear information regarding our services, workflows, estimates, revisions, and confidentiality policies.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-indigo-300 bg-indigo-50/20 shadow-xs'
                    : 'border-slate-200/90 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors group"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span
                    className={`text-sm sm:text-base font-bold pr-4 transition-colors ${
                      isOpen ? 'text-indigo-600' : 'text-slate-900 group-hover:text-indigo-600'
                    }`}
                    style={{ color: isOpen ? '#00163d' : '#0f172a' }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs flex-shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'bg-white border-slate-200 text-slate-500 group-hover:border-slate-300 group-hover:text-slate-800'
                    }`}
                    aria-hidden="true"
                  >
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-indigo-100/60 pt-4 animate-in fade-in slide-in-from-top-1 duration-200"
                    style={{ color: '#334155' }}
                  >
                    <p style={{ color: '#334155' }}>{faq.a}</p>
                    <span
                      className="inline-block mt-3 text-[11px] font-medium text-slate-400"
                      style={{ color: '#64748b' }}
                    >
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12 text-xs text-slate-500">
          Have an unlisted question? Reach our team directly at{' '}
          <a
            href="mailto:support@karyasaarthi.com"
            className="text-teal-700 hover:text-teal-800 font-semibold hover:underline"
          >
            support@karyasaarthi.com
          </a>{' '}
          or call{' '}
          <a
            href="tel:+918595025753"
            className="text-teal-700 hover:text-teal-800 font-semibold hover:underline"
          >
            +91-8595025753
          </a>
          .
        </div>
      </div>
    </section>
  )
}
