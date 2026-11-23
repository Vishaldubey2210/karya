'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import InfluencerDashboard from '@/components/InfluencerDashboard'
import { ArrowLeft, Upload, CheckCircle, ExternalLink, FileText, Check, Copy, X } from 'lucide-react'
import {
  generateInfluencerCode,
  generateStudentCode,
  generateRandomCode,
  generateAllCodeStyles,
} from '@/lib/referralCodeGenerator'

const SOCIAL_PLATFORMS = [
  'Instagram',
  'YouTube',
  'LinkedIn',
  'Twitter / X',
  'Facebook',
  'Other',
]

const FOLLOWER_RANGES = [
  '1,000 – 10,000 (Nano Creator)',
  '10,000 – 50,000 (Micro Creator)',
  '50,000 – 100,000 (Mid-Tier Creator)',
  '100,000+ (Macro Creator)',
  'Other',
]

const GOV_ID_TYPES = [
  'Aadhaar Card',
  'PAN Card',
  'Driving License',
  'Other',
]

const BENEFITS = [
  {
    title: '10% – 20% Direct Commission',
    desc: 'Earn high-ticket cash commissions on every software, web dev, or academic project completed through your code.',
    icon: (
      <svg className="w-5 h-5 text-[#0E9E83]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: 'Exclusive 20% Audience Discount',
    desc: 'Your followers get an instant 20% discount on their project inquiries when they use your custom code or link.',
    icon: (
      <svg className="w-5 h-5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
  {
    title: 'Real-Time Dashboard & Tracking',
    desc: 'Transparent partner dashboard tracking every link visit, lead submission, milestone progress, and verified commission payout.',
    icon: (
      <svg className="w-5 h-5 text-[#0B2545]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Instant UPI Payouts',
    desc: 'Fast, hassle-free payouts straight to your UPI ID or Bank Account on milestone completion with minimum threshold of ₹1,000.',
    icon: (
      <svg className="w-5 h-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
]

export default function InfluencerPage() {
  // ── Form State (Preserved when navigating back to edit) ───────────────
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [contactNumber, setContactNumber] = useState('')
  const [whatsappNumber, setWhatsappNumber] = useState('')
  const [platform, setPlatform] = useState(SOCIAL_PLATFORMS[0])
  const [customPlatform, setCustomPlatform] = useState('')
  const [profileUrl, setProfileUrl] = useState('')
  const [followerRange, setFollowerRange] = useState(FOLLOWER_RANGES[0])
  const [customFollowers, setCustomFollowers] = useState('')
  const [cityRegion, setCityRegion] = useState('')

  // Code Style Preference
  const [chosenStyle, setChosenStyle] = useState<'influencer' | 'student' | 'random' | 'custom'>('influencer')
  const [customCodeInput, setCustomCodeInput] = useState('')

  // Government ID & Compliance State
  const [govIdType, setGovIdType] = useState(GOV_ID_TYPES[0])
  const [customGovIdType, setCustomGovIdType] = useState('')
  const [govIdNumber, setGovIdNumber] = useState('')
  const [govIdFile, setGovIdFile] = useState<File | null>(null)
  const [govIdFileName, setGovIdFileName] = useState('')

  // Terms & Conditions Modal State
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [showTermsModal, setShowTermsModal] = useState(false)

  // System-Generated Results & Navigation State
  const [loading, setLoading] = useState(false)
  const [generatedCode, setGeneratedCode] = useState<string | null>(null)
  const [shareLink, setShareLink] = useState('')
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [viewMode, setViewMode] = useState<'form' | 'dashboard'>('form')

  // Active Code Variants for 1-Click Switching
  const [codeVariants, setCodeVariants] = useState<{
    student: string
    studentDirect: string
    influencer: string
    random: string
  } | null>(null)

  const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/

  // Live preview variants as creator enters name or handle
  const livePreviewVariants = useMemo(() => {
    let identifier = firstName.trim() || 'CREATOR'
    if (profileUrl) {
      const match = profileUrl.match(/(?:instagram\.com\/|youtube\.com\/@|twitter\.com\/|x\.com\/|@)([a-zA-Z0-9_.]+)/i)
      if (match && match[1]) identifier = match[1]
    }
    const clean = identifier.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) || 'CREATOR'
    return {
      influencer: `${clean}20`,
      student: `KS-${clean.slice(0, 8)}77`,
      studentDirect: `${clean.slice(0, 8)}50`,
      random: 'KS-8X4Y',
    }
  }, [firstName, profileUrl])

  const handleGovIdFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('File size exceeds 5MB limit. Please upload a smaller document.')
      return
    }

    const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf']
    if (!allowed.includes(file.type) && !file.name.match(/\.(png|jpg|jpeg|pdf)$/i)) {
      setErrorMsg('Invalid format. Please upload a PNG, JPG, or PDF document.')
      return
    }

    setErrorMsg('')
    setGovIdFile(file)
    setGovIdFileName(file.name)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!firstName.trim()) {
      setErrorMsg('Please enter your First Name.')
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid Official Email Address.')
      return
    }
    if (!contactNumber.trim() || contactNumber.trim().length < 8) {
      setErrorMsg('Please enter your Contact Number.')
      return
    }
    if (!whatsappNumber.trim() || whatsappNumber.trim().length < 8) {
      setErrorMsg('Please enter your WhatsApp Number (for updates & payouts).')
      return
    }
    if (platform === 'Other' && !customPlatform.trim()) {
      setErrorMsg('Please specify your primary social platform.')
      return
    }
    if (!profileUrl.trim()) {
      setErrorMsg('Please enter your Profile URL or Channel Handle.')
      return
    }
    if (followerRange === 'Other' && !customFollowers.trim()) {
      setErrorMsg('Please specify your follower or subscriber count.')
      return
    }
    // Government ID Validation
    if (govIdType === 'Other' && !customGovIdType.trim()) {
      setErrorMsg('Please specify your Government ID type.')
      return
    }
    if (!govIdNumber.trim()) {
      setErrorMsg('Please enter your Government ID Card Number.')
      return
    }
    if (govIdType === 'PAN Card' && !PAN_REGEX.test(govIdNumber.trim().toUpperCase())) {
      setErrorMsg('Please enter a valid 10-character PAN Card Number (e.g. ABCDE1234F).')
      return
    }
    if (govIdType === 'Aadhaar Card' && !/^\d{12}$/.test(govIdNumber.replace(/[\s-]/g, ''))) {
      setErrorMsg('Please enter a valid 12-digit Aadhaar Card Number.')
      return
    }
    if (govIdType === 'Driving License' && govIdNumber.trim().length < 6) {
      setErrorMsg('Please enter a valid Driving License Number.')
      return
    }
    if (!govIdFileName) {
      setErrorMsg('Please upload a copy of your Government ID Card document (PNG, JPG, or PDF under 5MB).')
      return
    }
    if (!termsAccepted) {
      setErrorMsg('Please read and agree to the Terms & Conditions before generating your code.')
      return
    }

    setLoading(true)

    try {
      const finalFullName = `${firstName.trim()} ${lastName.trim()}`.trim()
      const finalPlatform = platform === 'Other' ? customPlatform.trim() : platform
      const finalFollowers = followerRange === 'Other' ? customFollowers.trim() : followerRange

      let govIdFileBase64 = ''
      if (govIdFile) {
        try {
          govIdFileBase64 = await new Promise<string>((resolve) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = () => resolve('')
            reader.readAsDataURL(govIdFile)
          })
        } catch {
          // continue without base64
        }
      }

      const res = await fetch('/api/influencer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: finalFullName,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          contactNumber: contactNumber.trim(),
          whatsappNumber: whatsappNumber.trim(),
          platform: finalPlatform,
          profileLink: profileUrl.trim(),
          followerCount: finalFollowers,
          cityState: cityRegion.trim(),
          govIdType,
          customGovIdType: customGovIdType.trim(),
          govIdNumber: govIdNumber.trim(),
          govIdFileName,
          govIdFileBase64,
          panNumber: govIdType === 'PAN Card' ? govIdNumber.trim().toUpperCase() : '',
          panFileName: govIdFileName,
          termsAccepted: true,
          codeStyle: chosenStyle,
          customCode: chosenStyle === 'custom' ? customCodeInput.trim() : undefined,
        }),
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setGeneratedCode(data.influencerCode)
        setCodeVariants(data.codeVariants || generateAllCodeStyles(firstName.trim() || 'CREATOR', { discount: '20' }))
        setShareLink(data.shareLink)
      } else {
        setErrorMsg(data.error || 'Failed to submit creator application. Please try again.')
      }
    } catch {
      // Graceful offline fallback with exact designated formats:
      // 1. Students: KS-RAHUL77 / AMIT50
      // 2. Influencers: TECHGURU20 / VLOG10 / FITNESS500 / STUDY15
      // 3. System: KS-8X4Y / KS-M2N5
      let identifier = firstName.trim() || 'CREATOR'
      if (profileUrl) {
        const match = profileUrl.match(/(?:instagram\.com\/|youtube\.com\/@|twitter\.com\/|x\.com\/|@)([a-zA-Z0-9_.]+)/i)
        if (match && match[1]) identifier = match[1]
      }
      const variants = generateAllCodeStyles(identifier, { discount: '20' })
      setCodeVariants(variants)

      let code = variants.influencer
      if (chosenStyle === 'custom' && customCodeInput.trim()) {
        code = customCodeInput.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '')
      } else if (chosenStyle === 'student') {
        code = variants.student
      } else if (chosenStyle === 'random') {
        code = variants.random
      }

      setGeneratedCode(code)
      setShareLink(`https://karyasaarthi.com/?ref=${code}`)
    } finally {
      setLoading(false)
    }
  }

  // 1-Click Code Format Switcher on Success Card
  const handleSelectCodeVariant = (newCode: string) => {
    setGeneratedCode(newCode)
    setShareLink(`https://karyasaarthi.com/?ref=${newCode}`)
    setCopiedCode(false)
  }

  const copyToClipboard = (text: string, type: 'code' | 'link') => {
    navigator.clipboard.writeText(text)
    if (type === 'code') {
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2200)
    } else {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2200)
    }
  }

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(
      `Hey guys! I have partnered with Karya Saarthi for technical project execution, software development, and academic research. Use my exclusive coupon code *${generatedCode}* on your project inquiry to get an instant 20% discount:\n${shareLink}`
    )
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  // Back to Edit: switches view back to form and preserves all user inputs
  const handleBackToEdit = () => {
    setGeneratedCode(null)
    setViewMode('form')
    setErrorMsg('')
  }

  // Reset all fields (only for registering a brand-new user)
  const resetForm = () => {
    setGeneratedCode(null)
    setCodeVariants(null)
    setFirstName('')
    setLastName('')
    setEmail('')
    setContactNumber('')
    setWhatsappNumber('')
    setProfileUrl('')
    setCustomPlatform('')
    setCustomFollowers('')
    setCityRegion('')
    setGovIdType(GOV_ID_TYPES[0])
    setCustomGovIdType('')
    setGovIdNumber('')
    setGovIdFile(null)
    setGovIdFileName('')
    setChosenStyle('influencer')
    setCustomCodeInput('')
    setTermsAccepted(false)
    setErrorMsg('')
    setViewMode('form')
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 dark:bg-[#07101E] text-slate-900 dark:text-slate-100 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24">
        {/* ── Hero Section ────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80 dark:bg-none dark:bg-[#0b1120] text-slate-900 dark:text-white py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-slate-800">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#0E9E83 1.6px, transparent 1.6px)',
              backgroundSize: '24px 24px',
              opacity: 0.16,
            }}
          />

          <div className="relative max-w-5xl mx-auto text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50/90 border border-teal-200 text-teal-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/60 font-extrabold text-xs uppercase tracking-wider mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 dark:bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600 dark:bg-emerald-400" />
              </span>
              <span>Official Creator Program</span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-4 sm:mb-6 leading-[1.18] break-words">
              Monetize Your Audience. <br />
              <span className="text-[#0E9E83] dark:text-emerald-400 block sm:inline mt-1">
                Earn 10% – 20% Cash Commission
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed font-normal">
              Whether you run an active YouTube channel, Instagram community, LinkedIn page, or campus network, partner with Karya Saarthi. Give your community an exclusive 20% discount on software, web apps, and thesis support while earning instant cash rewards.
            </p>

            {/* Benefit Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
              {BENEFITS.map((b, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0A1628] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center mb-3 shadow-2xs">
                    {b.icon}
                  </div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white mb-1 leading-snug">{b.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Creator Registration Form OR Generated Dashboard ───── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
          <div className="bg-white dark:bg-slate-900/90 rounded-3xl shadow-xl border border-slate-200/90 dark:border-slate-800 overflow-hidden">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-slate-50 via-teal-50/40 to-slate-50 dark:bg-none dark:bg-slate-800/90 text-slate-900 dark:text-white p-6 sm:p-8 border-b border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-teal-700 dark:text-teal-400 font-extrabold block mb-1">
                  Creator Registration
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {generatedCode ? 'Your Creator Account is Active' : "Join Karya Saarthi's Creator Program"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  {generatedCode
                    ? 'Your unique partner coupon code and live dashboard are ready to use.'
                    : 'Fill the quick details below, review terms, and get your custom coupon code instantly.'}
                </p>
              </div>

              {generatedCode ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode(viewMode === 'dashboard' ? 'form' : 'dashboard')}
                    className="px-4 py-2 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    {viewMode === 'dashboard' ? 'View Credentials' : 'Open Live Dashboard'}
                  </button>
                  <Link
                    href="/influencer/dashboard"
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition-colors"
                  >
                    Open My Dashboard →
                  </Link>
                </div>
              ) : (
                <div className="px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-xs shrink-0 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Instant Auto-Approval</span>
                </div>
              )}
            </div>

            {/* Generated Code State */}
            {generatedCode ? (
              viewMode === 'dashboard' ? (
                /* Inline Live Dashboard View */
                <div className="p-4 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleBackToEdit}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#0B2545] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>← Back to Edit Details</span>
                    </button>
                  </div>
                  <InfluencerDashboard
                    influencerName={`${firstName} ${lastName}`.trim()}
                    influencerHandle={profileUrl.startsWith('@') ? profileUrl : `@${firstName.toLowerCase()}_creator`}
                    influencerCode={generatedCode}
                    shareLink={shareLink}
                    primaryPlatform={platform === 'Other' ? customPlatform : platform}
                  />
                </div>
              ) : (
                /* Generated Code Result State */
                <div className="p-6 sm:p-10 space-y-6 animate-in fade-in duration-300">
                  {/* Top-Left Back Button (Preserves All Form Inputs) */}
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleBackToEdit}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer shadow-2xs"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                      <span>← Back to Edit Details</span>
                    </button>
                    <span className="text-[11px] text-slate-400 dark:text-slate-400 font-medium">Inputs safely preserved</span>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-teal-50/40 to-slate-50 dark:bg-none dark:bg-[#0A1628] border-2 border-emerald-500/30 text-center shadow-xs">
                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-600 text-white shadow-md mb-4">
                      <CheckCircle className="w-7 h-7 text-white" />
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                      Congratulations, {firstName}!
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-6">
                      Your official Creator Partner account is ready and active! It grants your followers an instant 20% discount and tracks 10% to 20% cash commission for you on all completed orders.
                    </p>

                    {/* Code Highlight Box */}
                    <div className="max-w-md mx-auto p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-dashed border-[#0E9E83] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-400 tracking-wider block">
                          Your Custom Partner Code
                        </span>
                        <span className="text-2xl sm:text-3xl font-black text-[#0B2545] dark:text-emerald-400 tracking-wider font-mono">
                          {generatedCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(generatedCode, 'code')}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#13315C] text-white font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap text-center"
                      >
                        {copiedCode ? '✓ Copied!' : 'Copy Code'}
                      </button>
                    </div>

                    {/* Tracking Link Box */}
                    <div className="max-w-md mx-auto p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-xs flex items-center justify-between gap-2 text-slate-700 dark:text-slate-300 shadow-2xs mb-6">
                      <span className="truncate font-mono text-[11px] select-all">{shareLink}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(shareLink, 'link')}
                        className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] shrink-0 transition-colors cursor-pointer"
                      >
                        {copiedLink ? '✓ Copied Link' : 'Copy Link'}
                      </button>
                    </div>

                    {/* Primary Action: Direct "Open My Dashboard →" Button */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto mb-6">
                      <Link
                        href="/influencer/dashboard"
                        className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-md hover:shadow-lg transition-all text-center"
                      >
                        <span>Open My Dashboard →</span>
                      </Link>

                      <button
                        type="button"
                        onClick={shareViaWhatsApp}
                        className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs shadow-md transition-all cursor-pointer text-center"
                      >
                        <span>Share on WhatsApp</span>
                      </button>
                    </div>

                    <div className="pt-4 border-t border-emerald-200/60 dark:border-emerald-900/60 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      <span>
                        {govIdType === 'Other' ? (customGovIdType || 'Government ID') : govIdType} verified ({govIdNumber}) • Onboarding kit dispatched to <strong>{email}</strong> &amp; WhatsApp <strong>{whatsappNumber}</strong>.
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
                      className="text-xs text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline cursor-pointer"
                    >
                      Register Another Creator Account
                    </button>
                  </div>
                </div>
              )
            ) : (
              /* Influencer Registration Form */
              <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold flex items-center gap-2">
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
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Aarav"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* Official Email Address */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Official Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aarav@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Contact Number (Call) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      WhatsApp Number (For Rewards &amp; Codes) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="e.g. +91 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* Primary Social Media Platform */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Primary Social Platform <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs"
                    >
                      {SOCIAL_PLATFORMS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Custom Platform if 'Other' */}
                  {platform === 'Other' && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-teal-800 dark:text-teal-300 mb-1">
                        Specify Your Platform / Community <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={customPlatform}
                        onChange={(e) => setCustomPlatform(e.target.value)}
                        placeholder="e.g. Discord Server, Telegram Channel, Substack, Reddit"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-teal-400 dark:border-teal-600 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-teal-50/20 dark:bg-teal-950/30 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                    </div>
                  )}

                  {/* Profile URL / Handle */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Profile URL or Handle <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={profileUrl}
                      onChange={(e) => setProfileUrl(e.target.value)}
                      placeholder="e.g. https://instagram.com/aarav_tech or @aarav_tech"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* Follower / Subscriber Count Range Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      Follower / Subscriber Count <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={followerRange}
                      onChange={(e) => setFollowerRange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs"
                    >
                      {FOLLOWER_RANGES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>

                    {/* Custom Followers if 'Other' */}
                    {followerRange === 'Other' && (
                      <div className="mt-2.5 animate-in fade-in duration-200">
                        <label className="block text-xs font-bold text-teal-800 dark:text-teal-300 mb-1">
                          Specify Follower Count <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={customFollowers}
                          onChange={(e) => setCustomFollowers(e.target.value.replace(/[^0-9]/g, ''))}
                          placeholder="e.g. 25000 (digits only)"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-teal-400 dark:border-teal-600 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-teal-50/20 dark:bg-teal-950/30 shadow-2xs font-mono placeholder:text-slate-400 dark:placeholder:text-slate-500"
                        />
                      </div>
                    )}
                  </div>

                  {/* City / Region */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                      City / Region
                    </label>
                    <input
                      type="text"
                      value={cityRegion}
                      onChange={(e) => setCityRegion(e.target.value)}
                      placeholder="e.g. Delhi, Mumbai, Bengaluru"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  {/* ── Tax & Compliance Details (Government ID & Upload) ── */}
                  <div className="sm:col-span-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="mb-3">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545] dark:text-white flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        <span>Tax &amp; Compliance Details</span>
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Government-mandated KYC compliance for recurring direct payouts.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Choose Your Government ID */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                          Choose Your Government ID <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={govIdType}
                          onChange={(e) => {
                            setGovIdType(e.target.value)
                            if (e.target.value !== 'Other') setCustomGovIdType('')
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs"
                        >
                          {GOV_ID_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>

                        {/* If 'Other' is chosen, show "Please Specify *" */}
                        {govIdType === 'Other' && (
                          <div className="mt-2.5">
                            <label className="block text-xs font-bold text-teal-900 dark:text-teal-300 mb-1">
                              Please Specify <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={customGovIdType}
                              onChange={(e) => setCustomGovIdType(e.target.value)}
                              placeholder="e.g. Voter ID Card, Passport"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-teal-400 dark:border-teal-600 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-teal-50/20 dark:bg-teal-950/30 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            />
                          </div>
                        )}
                      </div>

                      {/* Your Government ID Card Number */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                          Your Government ID Card Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={govIdNumber}
                          onChange={(e) => {
                            const val = govIdType === 'PAN Card' ? e.target.value.toUpperCase().slice(0, 10) : e.target.value
                            setGovIdNumber(val)
                          }}
                          placeholder={
                            govIdType === 'Aadhaar Card'
                              ? '1234 5678 9012'
                              : govIdType === 'PAN Card'
                              ? 'ABCDE1234F'
                              : govIdType === 'Driving License'
                              ? 'DL-1420110012345'
                              : 'Enter ID Card Number'
                          }
                          maxLength={govIdType === 'PAN Card' ? 10 : govIdType === 'Aadhaar Card' ? 14 : 30}
                          className={`w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-[#0E9E83] bg-white dark:bg-slate-800/90 shadow-2xs placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                            govIdType === 'PAN Card' ? 'uppercase' : ''
                          }`}
                        />
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 block">
                          {govIdType === 'Aadhaar Card'
                            ? '12-digit Aadhaar number'
                            : govIdType === 'PAN Card'
                            ? 'Standard 10-character PAN format (e.g. ABCDE1234F)'
                            : govIdType === 'Driving License'
                            ? 'Valid state Driving License number'
                            : 'Enter complete Government ID number'}
                        </span>
                      </div>

                      {/* Upload Your Government ID Card (Full width on sm screens) */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                          Upload Your Government ID Card <span className="text-red-500">*</span>
                        </label>

                        {!govIdFileName ? (
                          <label className="flex flex-col items-center justify-center p-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50 dark:bg-slate-800/50 hover:bg-teal-50/20 dark:hover:bg-slate-800 cursor-pointer transition-colors group">
                            <input
                              type="file"
                              accept=".png,.jpg,.jpeg,.pdf"
                              className="hidden"
                              onChange={handleGovIdFileChange}
                            />
                            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 group-hover:text-teal-700 dark:group-hover:text-teal-300">
                              <Upload className="w-4 h-4 text-slate-400 dark:text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
                              <span className="text-xs font-bold">Choose Document or PDF</span>
                            </div>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                              PNG, JPG, or PDF (Max 5MB)
                            </span>
                          </label>
                        ) : (
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-4 h-4 text-teal-700 dark:text-teal-300 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{govIdFileName}</p>
                                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">✓ Document attached</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setGovIdFile(null)
                                setGovIdFileName('')
                              }}
                              className="w-6 h-6 rounded-lg bg-teal-100 dark:bg-teal-900/80 hover:bg-teal-200 dark:hover:bg-teal-800 text-teal-800 dark:text-teal-200 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer shrink-0 ml-2"
                              title="Remove file"
                            >
                              ✕
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pro Tip Box */}
                    <div className="mt-3 p-3 rounded-xl bg-teal-50/70 dark:bg-slate-800/80 border border-teal-200/80 dark:border-slate-700 text-xs text-teal-900 dark:text-slate-200 flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-black">
                        i
                      </div>
                      <span className="leading-relaxed">
                        Government ID details are securely collected for KYC compliance and direct bank/UPI payout verification.
                      </span>
                    </div>
                  </div>

                  {/* ── Terms & Conditions Checkbox with Clickable Link ── */}
                  <div className="sm:col-span-2 pt-2">
                    <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/90 transition-colors">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded text-teal-600 focus:ring-[#0E9E83] border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 cursor-pointer"
                        required
                      />
                      <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed select-none">
                        I agree to the{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setShowTermsModal(true)
                          }}
                          className="text-blue-600 dark:text-teal-400 hover:underline font-semibold cursor-pointer"
                        >
                          Terms &amp; Conditions
                        </button>{' '}
                        and Partner Policy of Karya Saarthi.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>100% Free to Join. Direct UPI / Bank payouts.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !termsAccepted}
                    title={!termsAccepted ? 'Please agree to Terms & Conditions first' : ''}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white dark:bg-none dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-semibold hover:shadow-lg hover:scale-[1.02] active:scale-95 cursor-pointer disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:scale-100"
                  >
                    <span>{loading ? 'Generating Custom Code...' : 'Generate My Code Now'}</span>
                    {!loading && <span className="font-black">→</span>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* ── FAQ Section ─────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Everything you need to know about payouts, cookies, and referral tracking.
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-5 bg-white dark:bg-[#0A1628] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                How much commission do I earn per project?
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                You earn between 10% to 20% direct commission on every verified project order placed through your referral code or tracking link. For enterprise software and large thesis executions, payouts often exceed ₹5,000 – ₹25,000 per client.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-[#0A1628] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Why are PAN details required during registration?
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                As per Indian tax laws, TDS compliance is applicable on commissions exceeding ₹10,000. Securely collecting your PAN card upfront ensures frictionless, automatic milestone payouts directly to your UPI or Bank Account.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-[#0A1628] rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xs">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                What is the minimum payout threshold and payment cycle?
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                The minimum payout threshold is ₹1,000. Payouts are transferred automatically via UPI (Google Pay, PhonePe, Paytm, BHIM) or Direct Bank Transfer upon milestone completion.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── Terms & Conditions Responsive Modal ─────────────────── */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowTermsModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0B2545] to-[#13315C] text-white p-5 sm:p-6 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider block">
                  Official Creator Policy
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white">
                  Terms &amp; Conditions
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Modal Body Clauses */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 font-medium">
                Please review the official guidelines governing the Karya Saarthi Creator &amp; Referral Partner Program.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">
                  1. Commission Structure (10% to 20%)
                </strong>
                Creators earn between 10% to 20% direct cash commission on verified, paid project sales and student/business consultations referred through their unique coupon code or referral link.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">
                  2. Payout Cycle &amp; Threshold (₹1,000 Minimum)
                </strong>
                Payouts are processed once the minimum threshold of ₹1,000 is reached. Disbursals are transferred directly via UPI (Google Pay, PhonePe, Paytm, BHIM) or Direct Bank Transfer (IMPS/NEFT) upon milestone verification.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">
                  3. Content &amp; Ethical Promotion Guidelines
                </strong>
                Partners must not engage in misleading marketing claims, send automated spam leads, or violate copyright/trademark regulations. Promoting via illegal ads or deceptive claims is strictly prohibited.
              </div>

              <div>
                <strong className="block text-slate-900 dark:text-white font-bold mb-1">
                  4. Code Validity &amp; Auditing
                </strong>
                Referral coupon codes are non-transferable, assigned specifically to your registered social media community, and subject to periodic audit by Karya Saarthi to safeguard platform integrity.
              </div>
            </div>

            {/* Modal Footer with "I Understand & Accept" Button */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Clicking accept automatically verifies your agreement.
              </span>
              <button
                type="button"
                onClick={() => {
                  setTermsAccepted(true)
                  setShowTermsModal(false)
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                I Understand &amp; Accept
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}
