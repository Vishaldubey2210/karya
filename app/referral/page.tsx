'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ReferralWalletSection from '@/components/ReferralWalletSection'
import { useCurrency } from '@/context/CurrencyContext'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { generateStudentCode } from '@/lib/referralCodeGenerator'
import { UiIcon } from '@/components/UiIcon'

export default function ReferralPage() {
  const { currencyCode } = useCurrency()
  const isINR = currencyCode === 'INR'

  const rewardAmount = isINR ? '₹500' : '$10'
  const friendDiscount = isINR ? '₹200' : '$5'

  // Form Fields: First Name, Last Name, Email Address, WhatsApp Number
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const [termsAccepted, setTermsAccepted] = useState(false)
  const [showTermsModal, setShowTermsModal] = useState(false)
  const [friendWhatsApp, setFriendWhatsApp] = useState('')

  const [loading, setLoading] = useState(false)
  const [referralCode, setReferralCode] = useState<string | null>(null)
  const [shareLink, setShareLink] = useState('')
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!firstName.trim()) {
      setErrorMsg('Please enter your First Name.')
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid Email Address.')
      return
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setErrorMsg('Please enter your WhatsApp Number to receive your code and rewards.')
      return
    }
    if (!termsAccepted) {
      setErrorMsg('Please read and agree to the Terms & Conditions by ticking the checkbox.')
      return
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim()

    setLoading(true)
    try {
      const res = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email: email.trim(),
          phone: phone.trim(),
          codeStyle: 'student', // Automatically generates Name + Number format: e.g. KS-RAHUL77, KS-DAMINI77
          currency: isINR ? 'INR' : 'USD',
        }),
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setReferralCode(data.referralCode)
        setShareLink(data.shareLink)
      } else {
        setErrorMsg(data.error || 'Failed to generate referral code. Please try again.')
      }
    } catch {
      // Automatic fallback in Student/Normal User format (Name + Number): e.g. KS-RAHUL77, KS-DAMINI77
      const code = generateStudentCode(firstName.trim(), 'prefix')
      setReferralCode(code)
      setShareLink(`https://karyasaarthi.com/?ref=${code}`)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string, type: 'code' | 'link') => {
    navigator.clipboard.writeText(text)
    if (type === 'code') {
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2500)
    } else {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2500)
    }
  }

  const shareViaWhatsApp = (directNumber?: string) => {
    const text = encodeURIComponent(
      `Hey! Check out Karya Saarthi for project solutions, web development, and academic research. Use my personal referral code *${referralCode}* to get an instant ${friendDiscount} discount on your project:\n${shareLink}`
    )
    if (directNumber && directNumber.trim()) {
      const cleanNum = directNumber.replace(/[^0-9]/g, '')
      window.open(`https://wa.me/${cleanNum}?text=${text}`, '_blank')
    } else {
      window.open(`https://wa.me/?text=${text}`, '_blank')
    }
  }

  // Back to Edit: switches view back to form and preserves all user inputs
  const handleBackToEdit = () => {
    setReferralCode(null)
    setErrorMsg('')
  }

  // Reset all fields (only when user explicitly wishes to register another code)
  const resetForm = () => {
    setReferralCode(null)
    setFirstName('')
    setLastName('')
    setEmail('')
    setPhone('')
    setTermsAccepted(false)
    setErrorMsg('')
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 dark:bg-[#0B2545] text-slate-900 dark:text-[#E2E8F0] pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24">
        {/* ── Theme-Aware Hero Section ─────────────────────────── */}
        <section className="relative overflow-hidden bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-white py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-slate-800">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
              backgroundSize: '24px 24px',
              opacity: 0.16,
            }}
          />

          <div className="relative max-w-4xl mx-auto text-center">
            {/* Pill Badge (Brand Teal System) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 font-extrabold text-xs uppercase tracking-wider mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span>Karya Saarthi Refer &amp; Earn Program</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-4 sm:mb-6 leading-[1.18] break-words">
              Invite Friends &amp; Earn <br />
              <span className="text-emerald-700 dark:text-emerald-400 block sm:inline mt-1">
                {rewardAmount} Cash Rewards
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-normal">
              Share Karya Saarthi with your friends, classmates, and colleagues. When they complete their first project, you get{' '}
              <strong className="text-emerald-700 dark:text-emerald-400 font-bold">{rewardAmount} in Karya Saarthi Wallet Credits</strong> (valid for 365 days until midnight, automatically redeemed on a First-In, First-Out basis on any project or service) and they get an instant{' '}
              <strong className="text-emerald-700 dark:text-emerald-400 font-bold">{friendDiscount}</strong> discount!
            </p>

            {/* Step Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
                <span className="text-emerald-700 dark:text-emerald-400 font-black text-2xl mb-1.5 block">01</span>
                <h2 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Generate Your Code</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Fill the quick form below to get your unique confidential referral code &amp; link.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
                <span className="text-emerald-700 dark:text-emerald-400 font-black text-2xl mb-1.5 block">02</span>
                <h2 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Friend Books Project</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Your friend uses your code on checkout and receives an instant {friendDiscount} discount.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#0A1424] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
                <span className="text-emerald-700 dark:text-emerald-400 font-black text-2xl mb-1.5 block">03</span>
                <h2 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Earn {rewardAmount} Credits</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Once project milestone is completed, {rewardAmount} is credited to your wallet with 1-year validity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Referral Form & Code Result ──── */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
          <div className="bg-white border border-slate-200 dark:bg-slate-900/90 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden">
            {/* Header (Theme-Aware Header Band) */}
            <div className="bg-slate-50 border-b border-slate-200 dark:bg-slate-800/80 dark:border-slate-700/80 text-slate-900 dark:text-white p-6 sm:p-8 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-extrabold block mb-1">
                  Referral Portal
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {referralCode ? 'Your Referral Code is Ready' : 'Get Your Personal Referral Code'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Private &amp; secure. Your personal code will be generated instantly.
                </p>
              </div>
              <div className="hidden sm:flex px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-700/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Instant Reward</span>
              </div>
            </div>

            {/* Generated Code Result State */}
            {referralCode ? (
              <div className="p-6 sm:p-10 space-y-6 animate-in fade-in duration-300">
                {/* Top-Left Back Button (Preserves All Form Inputs) */}
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleBackToEdit}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer shadow-2xs"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                    <span>← Back to Edit Details</span>
                  </button>
                  <span className="text-[11px] text-slate-400 font-medium">Inputs safely preserved</span>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-slate-50 dark:from-slate-900 dark:via-emerald-950/40 dark:to-slate-900 border-2 border-emerald-500/30 dark:border-emerald-500/20 text-center shadow-xs">
                  {/* Clean SVG Vector Icon */}
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-600 text-white shadow-md mb-4">
                    <CheckCircle className="w-7 h-7 text-white" />
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                    Your Referral Code is Ready, {firstName || 'Friend'}!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-6">
                    Share your code with friends. When they book their software, web dev, or academic project, they get {friendDiscount} OFF and you earn {rewardAmount}!
                  </p>

                  {/* Primary Code Display Box */}
                  <div className="max-w-md mx-auto p-4 rounded-2xl bg-white dark:bg-slate-800/90 border-2 border-dashed border-teal-500 dark:border-emerald-500 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
                    <div className="text-center sm:text-left">
                      <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-400 tracking-wider block">
                        Your Unique Referral Code
                      </span>
                      <span className="text-2xl sm:text-3xl font-black text-[#0B2545] dark:text-emerald-300 tracking-wider font-mono">
                        {referralCode}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(referralCode, 'code')}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs hover:scale-105 active:scale-95 transition-all cursor-pointer whitespace-nowrap text-center"
                    >
                      {copiedCode ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>

                  {/* Tracking Link */}
                  <div className="max-w-md mx-auto p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs flex items-center justify-between gap-2 text-slate-700 dark:text-slate-300 shadow-2xs mb-6">
                    <span className="truncate font-mono text-[11px] select-all">{shareLink}</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(shareLink, 'link')}
                      className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] shrink-0 transition-colors cursor-pointer"
                    >
                      {copiedLink ? 'Copied Link' : 'Copy Link'}
                    </button>
                  </div>

                  {/* Direct Friend WhatsApp Share Form */}
                  <div className="max-w-md mx-auto p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-left mb-6 shadow-2xs">
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                      Send Directly to Friend&apos;s WhatsApp (Optional):
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="tel"
                        value={friendWhatsApp}
                        onChange={(e) => setFriendWhatsApp(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="flex-1 px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                      <button
                        type="button"
                        onClick={() => shareViaWhatsApp(friendWhatsApp)}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs shadow-xs transition-transform active:scale-95 cursor-pointer whitespace-nowrap text-center"
                      >
                        Send via WhatsApp
                      </button>
                    </div>
                  </div>

                  {/* Primary "Open My Dashboard →" & WhatsApp Share Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto mb-6">
                    <Link
                      href="/affiliate-dashboard"
                      className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all text-center"
                    >
                      <span>Open My Dashboard →</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => shareViaWhatsApp()}
                      className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs shadow-md transition-all cursor-pointer text-center"
                    >
                      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                      </svg>
                      <span>Share on WhatsApp</span>
                    </button>
                  </div>

                  {/* Confirmation text */}
                  <div className="pt-4 border-t border-emerald-200/60 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 flex items-center justify-center gap-2">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></span>
                    <span>
                      Registered to <strong>{email}</strong> &amp; WhatsApp <strong>{phone}</strong>.
                    </span>
                  </div>
                </div>

                {/* Bottom Secondary Action: Back to Edit Details */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800 gap-3">
                  <button
                    type="button"
                    onClick={handleBackToEdit}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-[#0B2545] dark:hover:text-white cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>← Back to Edit Details (Preserves Inputs)</span>
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 underline cursor-pointer"
                  >
                    Generate Another Code
                  </button>
                </div>
              </div>
            ) : (
              /* Referral Generation Form: Clean, Fast & Frictionless */
              <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-5">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center gap-2">
                    <svg className="w-4 h-4 text-red-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* First Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Aarav"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800 shadow-2xs"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800 shadow-2xs"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aarav@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800 shadow-2xs"
                    />
                  </div>

                  {/* WhatsApp Number to receive code and award */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      WhatsApp Number to receive code and award <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800 shadow-2xs"
                    />
                  </div>

                  {/* Terms & Conditions Checkbox with Clickable Link */}
                  <div className="sm:col-span-2 pt-2">
                    <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-700/60 transition-colors">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded text-[#0E9E83] focus:ring-[#0E9E83] border-slate-300 cursor-pointer"
                        required
                      />
                      <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed select-none">
                        I have read and agree to the{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setShowTermsModal(true)
                          }}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline font-semibold transition-colors cursor-pointer"
                        >
                          Terms &amp; Conditions
                        </button>{' '}
                        of the Karya Saarthi Refer &amp; Earn Program.
                      </span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    {/* Clean SVG Lock Icon */}
                    <svg
                      className="w-3.5 h-3.5 text-slate-400 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>No public display. Your referral code is confidential and private to you.</span>
                  </div>

                  {/* Submit Button: Get My Refer Reward */}
                  <button
                    type="submit"
                    disabled={loading || !termsAccepted}
                    title={!termsAccepted ? 'Please agree to Terms & Conditions first' : ''}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-semibold cursor-pointer disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    <span>{loading ? 'Generating Code...' : `Get My ${rewardAmount} Refer Reward`}</span>
                    {!loading && <span className="font-black">→</span>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* ── 1-Year Validity Refer & Earn Wallet Breakdown (FIFO) ── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
          <ReferralWalletSection userId="1" />
        </section>

        {/* ── Terms & Program Info (Clean Light / Dark Box) ───────────── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="p-6 sm:p-8 bg-white dark:bg-[#0A1628] rounded-3xl border border-slate-200/90 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-2.5 shadow-xs">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">Program Terms &amp; Transparency</h4>
            <p>• <strong>1-Year Reward Validity:</strong> Each ₹500 referral reward is issued as Karya Saarthi Wallet Credits, valid for 365 days until 12:00 AM midnight, and can be redeemed on any project, software build, research guidance, or craft item.</p>
            <p>• <strong>FIFO Redemption:</strong> When you apply wallet credits at checkout, deductions are strictly processed on a First-In, First-Out (FIFO) basis, automatically applying your earliest expiring credits first.</p>
            <p>• The {rewardAmount} wallet credit is credited automatically once your referred friend successfully places their order and fulfills the initial project milestone.</p>
            <p>• There is no limit to the number of friends you can refer. If you refer 10 friends, you earn 10x rewards (₹5,000 credits)!</p>
            <p>• Non-withdrawable promotional credits; usable across any service booking with transparent ledger history in your wallet.</p>
            <p>• Questions? Contact official support at <a href="mailto:support@karyasaarthi.com" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">support@karyasaarthi.com</a> or WhatsApp <a href="https://wa.me/918595025753" target="_blank" rel="noopener noreferrer" className="text-teal-600 dark:text-teal-400 font-bold hover:underline">+91-8595025753</a>.</p>
          </div>
        </section>
      </main>

      {/* ── Terms & Conditions Popup Modal ────────────────────── */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowTermsModal(false)}
        >
          <div
            className="w-[94vw] sm:w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0B2545] to-[#13315C] text-white p-5 sm:p-6 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider block">
                  Official Guidelines
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white">
                  Refer &amp; Earn Terms &amp; Conditions
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
                aria-label="Close"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 font-medium">
                Karya Saarthi Refer &amp; Earn Program rewards you with {rewardAmount} in wallet credits for every friend who completes a project milestone!
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">1. Eligibility &amp; Enrollment</strong>
                Participation is 100% free. Any student, developer, freelancer, or professional can generate their unique confidential referral code without any minimum criteria.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">2. Reward Milestone Disbursement &amp; 1-Year Expiry</strong>
                The {rewardAmount} wallet credit is unlocked and credited to your wallet once your referred contact successfully submits their project requirements and fulfills the first project milestone. <strong>Each ₹500 referral reward is valid for 365 days until 12:00 AM midnight and can be redeemed on any Karya Saarthi project, service, or craft booking.</strong>
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">3. FIFO Wallet Redemption</strong>
                When applying wallet credits at checkout, deductions are processed on a First-In, First-Out (FIFO) basis—using your oldest active credits first so rewards nearing expiration never go unused.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">4. Friend Benefit ({friendDiscount} Discount)</strong>
                Your friend gets an instant {friendDiscount} discount on their final quotation when they quote your referral code during inquiry or checkout.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">5. Promotional Credit Usage</strong>
                Referral rewards are issued as non-withdrawable promotional wallet credits that apply directly towards project milestone invoices, software builds, or craft models with transparent ledger tracking.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">6. Fair Usage &amp; Anti-Fraud Policy</strong>
                Self-referrals, duplicate inquiries, bot submissions, and fictitious contact information are strictly forbidden. Karya Saarthi reserves the right to withhold rewards in case of policy infringement.
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                By clicking accept, you agree to these program guidelines.
              </span>
              <button
                type="button"
                onClick={() => {
                  setTermsAccepted(true)
                  setShowTermsModal(false)
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                I Understand &amp; Agree
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
