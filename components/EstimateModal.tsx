'use client'

import { useState, useEffect } from 'react'
import { useCurrency } from '@/context/CurrencyContext'

interface EstimateModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedService?: string
}

const SERVICE_OPTIONS = [
  { id: 'academic', label: 'Academic & Research Support', description: 'Thesis, research papers, technical documentation & analysis' },
  { id: 'software', label: 'Software & Web Development', description: 'Full-stack web apps, responsive websites, APIs & cloud setup' },
  { id: 'digital', label: 'Digital Growth & Marketing', description: 'Technical SEO, content strategy, analytics & campaign setup' },
  { id: 'xpress', label: 'Saarthi Xpress (Urgent Support)', description: 'Fast-track delivery for time-critical project requirements' },
]

const TIMELINE_OPTIONS = [
  'Urgent (< 3 days)',
  '1 to 2 weeks',
  '3 to 4 weeks',
  'Flexible / Ongoing',
]

const CURRENCIES = [
  { code: 'INR', symbol: '₹', label: '🇮🇳 INR (₹) - Indian Rupee' },
  { code: 'USD', symbol: '$', label: '🇺🇸 USD ($) - US Dollar' },
  { code: 'GBP', symbol: '£', label: '🇬🇧 GBP (£) - British Pound' },
  { code: 'EUR', symbol: '€', label: '🇪🇺 EUR (€) - Euro' },
  { code: 'CAD', symbol: 'C$', label: '🇨🇦 CAD (C$) - Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', label: '🇦🇺 AUD (A$) - Australian Dollar' },
  { code: 'AED', symbol: 'AED', label: '🇦🇪 AED - UAE Dirham' },
  { code: 'SAR', symbol: 'SAR', label: '🇸🇦 SAR - Saudi Riyal' },
  { code: 'SGD', symbol: 'S$', label: '🇸🇬 SGD (S$) - Singapore Dollar' },
  { code: 'JPY', symbol: '¥', label: '🇯🇵 JPY (¥) - Japanese Yen' },
]

export default function EstimateModal({ isOpen, onClose, preselectedService }: EstimateModalProps) {
  const { currencyCode, setCurrency: setGlobalCurrency } = useCurrency()
  const [service, setService] = useState('software')
  const [timeline, setTimeline] = useState('1 to 2 weeks')
  const [currency, setCurrency] = useState(currencyCode || 'USD')

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService)
    }
  }, [preselectedService, isOpen])

  useEffect(() => {
    if (currencyCode) setCurrency(currencyCode)
  }, [currencyCode])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referralCode, setReferralCode] = useState('')
  const [codeApplied, setCodeApplied] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (!name.trim() || !email.trim() || !details.trim()) {
      setErrorMsg('Please complete your name, email, and project details.')
      return
    }

    setIsSubmitting(true)
    try {
      const selectedService = SERVICE_OPTIONS.find(s => s.id === service)?.label || service
      const payload = {
        name,
        email,
        phone,
        service: `Estimate Request: ${selectedService} [Timeline: ${timeline}, Preferred Currency: ${currency}]${referralCode ? ` [Referred By: ${referralCode}]` : ''}`,
        message: details,
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setIsSubmitted(true)
      } else {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(data.error || 'Failed to submit estimate request. Please try again.')
      }
    } catch {
      setErrorMsg('Network error. Please try again or reach out directly at support@karyasaarthi.com')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setName('')
    setEmail('')
    setPhone('')
    setDetails('')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 sm:p-8 my-auto max-h-[92vh] overflow-y-auto text-left"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          ✕
        </button>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4">
              ✓
            </div>
            <h3 id="estimate-modal-title" className="text-2xl font-bold text-slate-900 mb-2">
              Estimate Request Received
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
              Thank you, <strong>{name}</strong>. Our technical solutions team will review your project requirements and send a structured scope and feasibility estimate to <strong>{email}</strong>.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-500 mb-6 text-left space-y-1">
              <p>• <strong>Primary Contact:</strong> support@karyasaarthi.com</p>
              <p>• <strong>Direct Support:</strong> +91-8595025753 (WhatsApp available)</p>
              <p>• <strong>Working Hours:</strong> Mon – Sat, 9:00 AM – 7:00 PM IST (Global inquiries welcome)</p>
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-full bg-[#0B2545] text-white font-medium text-sm hover:bg-[#13315C] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full">
                Custom Quote & Feasibility
              </span>
              <h3 id="estimate-modal-title" className="text-2xl font-bold text-slate-900 mt-2">
                Get a Project Estimate
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                Share your requirements to receive a scope breakdown, realistic timeline, and transparent pricing.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Select Service Domain *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICE_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setService(opt.id)}
                    className={`text-left p-3 rounded-xl border text-xs transition-all ${
                      service === opt.id
                        ? 'border-[#0E9E83] bg-teal-50/60 ring-1 ring-[#0E9E83]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <p className="font-semibold text-slate-900">{opt.label}</p>
                    <p className="text-slate-500 text-[11px] mt-0.5 line-clamp-1">{opt.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Expected Timeline
                </label>
                <select
                  value={timeline}
                  onChange={e => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                >
                  {TIMELINE_OPTIONS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferred Currency
                </label>
                <select
                  value={currency}
                  onChange={e => {
                    setCurrency(e.target.value)
                    setGlobalCurrency(e.target.value)
                  }}
                  className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone / WhatsApp (Optional)
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000 or +91 98765 43210"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700">
                  Referral / Influencer Discount Code
                </label>
                {referralCode && (
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    ✓ Up to 20% OFF Applied
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. DAMINIKS20"
                  value={referralCode}
                  onChange={e => {
                    const val = e.target.value.toUpperCase().trim()
                    setReferralCode(val)
                    setCodeApplied(val.length > 0)
                  }}
                  className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Project Scope & Requirements *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Briefly describe your objectives, technical requirements, deliverables, or academic guidelines..."
                value={details}
                onChange={e => setDetails(e.target.value)}
                className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <p className="text-[11px] text-slate-500 order-2 sm:order-1 text-center sm:text-left">
                🔒 Privacy guaranteed. Zero spam.
              </p>
              <div className="flex w-full sm:w-auto gap-2 order-1 sm:order-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none px-5 py-2.5 sm:py-2 rounded-xl bg-[#0B2545] text-white text-xs font-semibold hover:bg-[#13315C] transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Calculating...' : 'Submit Request'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
