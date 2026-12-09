'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCurrency } from '@/context/CurrencyContext'
import { useLanguage } from '@/context/LanguageContext'
import { UiIcon } from '@/components/UiIcon'

interface EstimateModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedService?: string
  initialTab?: 'inquiry' | 'signin'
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
  { code: 'INR', symbol: '₹', label: 'IN INR (₹) - Indian Rupee' },
  { code: 'USD', symbol: '$', label: 'US USD ($) - US Dollar' },
  { code: 'GBP', symbol: '£', label: 'GB GBP (£) - British Pound' },
  { code: 'EUR', symbol: '€', label: 'EU EUR (€) - Euro' },
  { code: 'CAD', symbol: 'C$', label: 'CA CAD (C$) - Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', label: 'AU AUD (A$) - Australian Dollar' },
  { code: 'AED', symbol: 'AED', label: 'AE AED - UAE Dirham' },
  { code: 'SAR', symbol: 'SAR', label: 'SA SAR - Saudi Riyal' },
  { code: 'SGD', symbol: 'S$', label: 'SG SGD (S$) - Singapore Dollar' },
  { code: 'JPY', symbol: '¥', label: 'JP JPY (¥) - Japanese Yen' },
]

export default function EstimateModal({ isOpen, onClose, preselectedService, initialTab = 'inquiry' }: EstimateModalProps) {
  const router = useRouter()
  const { currencyCode, currencySymbol, setCurrency: setGlobalCurrency } = useCurrency()
  const { country, language, setIsCountryModalOpen } = useLanguage()

  // Tab State: 'inquiry' (Process Inquiry) vs 'signin' (Sign In)
  const [activeTab, setActiveTab] = useState<'inquiry' | 'signin'>(initialTab)

  // Inquiry Form State
  const [service, setService] = useState('software')
  const [timeline, setTimeline] = useState('1 to 2 weeks')
  const [currency, setCurrency] = useState(currencyCode || 'INR')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [details, setDetails] = useState('')
  const [referralCode, setReferralCode] = useState('')
  const [codeApplied, setCodeApplied] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [inquiryId, setInquiryId] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  // Sign In Form State
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService)
    }
  }, [preselectedService, isOpen])

  useEffect(() => {
    if (currencyCode) setCurrency(currencyCode)
  }, [currencyCode])

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab)
      setErrorMsg('')
      setLoginError('')
    }
  }, [isOpen, initialTab])

  if (!isOpen) return null

  // Process Inquiry Submission
  const handleSubmitInquiry = async (e: React.FormEvent) => {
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
        service: `Project Inquiry: ${selectedService} [Timeline: ${timeline}, Preferred Currency: ${currency}]${referralCode ? ` [Referred By: ${referralCode}]` : ''}`,
        message: details,
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        const randId = `KS-INQ-${Math.floor(100000 + Math.random() * 900000)}`
        setInquiryId(randId)
        setIsSubmitted(true)
      } else {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(data.error || 'Failed to process inquiry. Please try again.')
      }
    } catch {
      setErrorMsg('Network error. Please try again or reach out directly at support@karyasaarthi.com')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Direct Sign In Submission
  const handleDirectSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Please enter your email and password.')
      return
    }

    setLoginLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword, remember: true }),
      })

      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        onClose()
        const redirectUrl = data.user?.role === 'admin' || data.user?.role === 'superadmin' ? '/admin' : '/dashboard?welcome=1'
        router.push(redirectUrl)
        router.refresh()
      } else {
        setLoginError(data.error || 'Invalid email or password.')
      }
    } catch {
      setLoginError('Network error occurred. Please try again.')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setName('')
    setEmail('')
    setPhone('')
    setDetails('')
    setErrorMsg('')
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/65 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-[94vw] sm:w-full max-w-xl bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-8 my-auto max-h-[92vh] overflow-y-auto text-left"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer z-10"
          aria-label="Close dialog"
        >
          <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
        </button>

        {/* ── Global 195 Country & Regional Currency Indicator ──────────────────────── */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4 p-2.5 sm:p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0">{country.flag}</span>
            <div className="min-w-0 truncate">
              <span className="font-bold text-slate-800 dark:text-slate-200">{country.name}</span>
              <span className="text-slate-500 dark:text-slate-400 ml-1.5 font-mono font-semibold">
                ({currencySymbol.trim()} {currencyCode})
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCountryModalOpen(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0E9E83] dark:text-teal-400 hover:text-[#0B856E] font-bold hover:bg-teal-50 dark:hover:bg-slate-700 transition-colors cursor-pointer text-[11px] shrink-0"
            title="Switch country and local currency"
          >
            <span><UiIcon name="globe" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>195 Countries / Currencies ▾</span>
          </button>
        </div>

        {/* ── Dual Customer Switcher: Process Inquiry vs Sign In ──────────────────────── */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800/90 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => {
              setActiveTab('inquiry')
              setErrorMsg('')
            }}
            className={`py-2 px-3 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'inquiry'
                ? 'bg-white dark:bg-slate-900 text-[#0B2545] dark:text-teal-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span><UiIcon name="file" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>Process Inquiry</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('signin')
              setLoginError('')
            }}
            className={`py-2 px-3 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'signin'
                ? 'bg-[#0B2545] dark:bg-teal-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /></span>
            <span>Client Sign In</span>
          </button>
        </div>

        {/* ═════════════════════════════════════════════════════════════════════════ */}
        {/* TAB 1: PROCESS PROJECT INQUIRY                                            */}
        {/* ═════════════════════════════════════════════════════════════════════════ */}
        {activeTab === 'inquiry' && (
          <>
            {isSubmitted ? (
              <div className="text-center py-6 sm:py-8">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold mb-4 shadow-sm border border-emerald-200">
                  <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  Inquiry ID: {inquiryId || 'KS-INQ-ACTIVE'}
                </span>
                <h3 id="estimate-modal-title" className="text-2xl font-bold text-slate-900 mt-3 mb-2">
                  Project Inquiry Processed!
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                  Thank you, <strong>{name}</strong>. Our technical solutions lead will review your project requirements and email a structured scope breakdown and feasibility estimate to <strong>{email}</strong> in <strong>{currency}</strong> within 2 to 4 hours.
                </p>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 mb-6 text-left space-y-1.5">
                  <p>• <strong>Direct Support:</strong> +91-8595025753 (Instant WhatsApp Assistance)</p>
                  <p>• <strong>Official Email:</strong> support@karyasaarthi.com</p>
                  <p>• <strong>Working Hours:</strong> Mon – Sat, 9:00 AM – 7:00 PM IST (Global Clients Welcome across 195 Countries)</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      router.push('/dashboard')
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span>Sign In to Customer Workspace →</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4 sm:space-y-5">
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                      Custom Quote &amp; Feasibility
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('signin')}
                      className="text-xs text-[#0B2545] font-bold hover:underline cursor-pointer"
                    >
                      Already a client? Sign In here →
                    </button>
                  </div>
                  <h3 id="estimate-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900">
                    Process Project Inquiry
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1">
                    Share your requirements to receive an expert scope breakdown, turnaround timeline, and transparent quote in <strong>{currency}</strong>.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                    {errorMsg}
                  </div>
                )}

                {/* Service Domain Selection */}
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
                        className={`text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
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

                {/* Timeline and Preferred Currency */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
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

                {/* Full Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan / Rahul Sharma"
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

                {/* Phone / WhatsApp */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210 or +1 (555) 000-0000"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs min-h-[44px] sm:min-h-[38px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                  />
                </div>

                {/* Referral Code */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Referral / Influencer Discount Code
                    </label>
                    {referralCode && (
                      <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Up to 20% OFF Applied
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

                {/* Project Scope */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project Scope &amp; Requirements *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Briefly describe your objectives, technical deliverables, academic guidelines, or software stack..."
                    value={details}
                    onChange={e => setDetails(e.target.value)}
                    className="w-full px-3.5 py-2.5 sm:py-2 text-[15px] sm:text-xs rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                  />
                </div>

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <p className="text-[11px] text-slate-500 order-2 sm:order-1 text-center sm:text-left">
                    Strict NDA &amp; confidentiality guaranteed. Zero spam.
                  </p>
                  <div className="flex w-full sm:w-auto gap-2 order-1 sm:order-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 sm:flex-none px-6 py-2.5 sm:py-2 rounded-xl bg-[#0B2545] text-white text-xs font-bold hover:bg-[#13315C] transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
                    >
                      {isSubmitting ? 'Processing...' : 'Submit Project Inquiry →'}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </>
        )}

        {/* ═════════════════════════════════════════════════════════════════════════ */}
        {/* TAB 2: CLIENT SIGN IN                                                    */}
        {/* ═════════════════════════════════════════════════════════════════════════ */}
        {activeTab === 'signin' && (
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-bold tracking-wider uppercase text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                Client Workspace Access
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                Sign In to Customer Portal
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Log in to inspect project milestones live, download deliverables, verify MOUs, and access your ₹500 wallet balance.
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                {loginError}
              </div>
            )}

            <form onSubmit={handleDirectSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registered Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[15px] sm:text-xs min-h-[44px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Account Password *
                  </label>
                  <Link
                    href="/login"
                    onClick={onClose}
                    className="text-[11px] text-[#0E9E83] hover:underline font-semibold"
                  >
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[15px] sm:text-xs min-h-[44px] rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span><UiIcon name="lock" className="w-4 h-4 inline-block shrink-0" /></span>
                  <span>{loginLoading ? 'Signing In...' : 'Sign In to Workspace →'}</span>
                </button>
                <Link
                  href="/login"
                  onClick={onClose}
                  className="py-3 px-4 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold text-center transition-colors"
                >
                  Full Login Page
                </Link>
              </div>
            </form>

            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <p>
                New client?{' '}
                <Link
                  href="/signup"
                  onClick={onClose}
                  className="font-bold text-[#0E9E83] hover:underline"
                >
                  Create Account (Get ₹500 Bonus) →
                </Link>
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('inquiry')}
                className="text-slate-600 hover:text-slate-900 font-bold hover:underline cursor-pointer"
              >
                ← Back to Process Inquiry
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
