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
    q: 'How do you guarantee the confidentiality of my project, data, and intellectual property?',
    a: 'We take privacy extremely seriously. Every client is protected by a strict Non-Disclosure Agreement (NDA). Your files are stored on encrypted, secure servers, and only the assigned domain expert has access to them. Once the project is delivered and paid for, 100% of the Intellectual Property (IP) and copyrights are transferred directly to you.',
  },
  {
    category: 'Originality & Academic Standards',
    q: 'Is the work 100% original? Do you provide Plagiarism and AI-detection reports?',
    a: 'Absolutely. We have a strict zero-tolerance policy for plagiarism. Every academic and technical project is written from scratch and passed through Turnitin (with a similarity score of less than 5%). We also humanise content to bypass AI detectors, and we provide the official reports with your final deliverables.',
  },
  {
    category: 'Payments & Global Invoicing',
    q: 'I am located outside India. How do international payments work, and which currencies do you accept?',
    a: 'We are a global company and accept payments through secure international gateways (Razorpay/Stripe). We support multiple currencies, including USD, EUR, GBP, and INR. Our pricing is transparent with no hidden fees, and you will receive an official invoice for your records. (Note: For international bank transfers, standard gateway conversion rates apply).',
  },
  {
    category: 'Mentorship & Delivery Model',
    q: 'What is the "Learn + Build" model, and how does it help me?',
    a: 'We don’t just hand over a finished project; we ensure you understand it. Through 1-on-1 walkthrough sessions, our experts explain the methodology, codebase, or research gaps to you. This ensures you can confidently defend your thesis in a viva, explain your architecture in a job interview, or present to stakeholders.',
  },
  {
    category: 'Fast-Track Delivery',
    q: 'How does "Saarthi Express" deliver projects in just 1-24 hours?',
    a: 'Saarthi Express is our premium fast-track service designed for urgent, selected tasks (like PPTs, resumes, formatting, or minor bug fixes). Once you provide the requirements, our team does a quick feasibility check. If accepted, a dedicated sprint team works exclusively on your project to deliver it within the promised 1-24 hour window.',
  },
  {
    category: 'Revisions & Warranty',
    q: 'What if I am not satisfied with the final deliverable? Do you offer revisions?',
    a: 'Yes. We offer unlimited revisions for academic work and 3-5 rounds of revisions for technical/development projects until it perfectly aligns with the agreed scope. Furthermore, we work on a milestone-based system, so you only pay the final amount once you are satisfied with the work. We also offer 6 months of free post-delivery support for minor bugs.',
  },
  {
    category: 'Global Communication',
    q: 'How do you handle time zone differences for communication?',
    a: 'We are a 24/7 global service provider. While our core team operates from India (IST), we schedule meetings, calls, and provide updates based on your local time zone. You will have a dedicated project manager (or CRM dashboard access) to track real-time progress, ensuring seamless communication regardless of where you are.',
  },
  {
    category: 'Shipping & Physical Delivery',
    q: 'Do you ship physical models (Saarthi Craft) internationally?',
    a: 'Currently, our handmade models and physical files (Saarthi Craft) are primarily shipped across India. However, for international clients, we can arrange global courier delivery. Please note that international shipping charges and any applicable customs duties will be calculated separately based on the weight and destination.',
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
      className="relative overflow-hidden scroll-mt-44 md:scroll-mt-52 py-20 sm:py-24 md:py-28 bg-gradient-to-b from-white via-[#F8FAFC] to-white dark:from-[#050D1A] dark:via-[#0A1120] dark:to-[#050D1A] border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200"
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
