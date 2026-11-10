'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Copy,
  Check,
  Share2,
  ExternalLink,
  IndianRupee,
  Users,
  MousePointerClick,
  FileText,
  ArrowRight,
  TrendingUp,
  Send,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Search,
  Filter,
  Sparkles,
  X,
  ChevronRight,
  AlertCircle,
  Building2,
  Smartphone,
} from 'lucide-react'

export interface ReferralConversion {
  id: string
  date: string
  clientName: string
  referralId: string
  service: string
  category: string
  orderValue: number
  commission: number
  rate: string
  status: 'Converted' | 'Pending' | 'Paid'
}

export interface PayoutTransaction {
  id: string
  date: string
  txnId: string
  amount: number
  method: string
  status: 'Transferred' | 'Processing'
}

interface InfluencerDashboardProps {
  influencerName?: string
  influencerHandle?: string
  influencerCode?: string
  shareLink?: string
  primaryPlatform?: string
}

const MOCK_REFERRALS: ReferralConversion[] = [
  {
    id: 'ref-101',
    date: '09 Nov 2026',
    clientName: 'Pooja Sharma',
    referralId: 'KS-9102',
    service: 'Full-Stack Web App (Next.js & Supabase)',
    category: 'Web Development',
    orderValue: 35000,
    commission: 3500,
    rate: '10%',
    status: 'Paid',
  },
  {
    id: 'ref-102',
    date: '06 Nov 2026',
    clientName: 'Aman Verma',
    referralId: 'KS-9088',
    service: 'M.Tech Thesis Guidance & Deep Learning Code',
    category: 'Thesis Guidance',
    orderValue: 22000,
    commission: 3300,
    rate: '15%',
    status: 'Converted',
  },
  {
    id: 'ref-103',
    date: '08 Nov 2026',
    clientName: 'Rohan Kapoor',
    referralId: 'KS-9055',
    service: 'AI Research Paper Benchmark & Simulation',
    category: 'AI & Data Science',
    orderValue: 28000,
    commission: 4200,
    rate: '15%',
    status: 'Pending',
  },
  {
    id: 'ref-104',
    date: '02 Nov 2026',
    clientName: 'Simran Kaur',
    referralId: 'KS-9041',
    service: 'Final Year B.Tech IoT Cloud Platform',
    category: 'Web Development',
    orderValue: 14000,
    commission: 1400,
    rate: '10%',
    status: 'Converted',
  },
  {
    id: 'ref-105',
    date: '05 Nov 2026',
    clientName: 'Kunal Mehta',
    referralId: 'KS-9032',
    service: 'Cross-Platform Mobile App (Flutter & Node.js)',
    category: 'Mobile Dev',
    orderValue: 48000,
    commission: 4800,
    rate: '10%',
    status: 'Pending',
  },
  {
    id: 'ref-106',
    date: '27 Oct 2026',
    clientName: 'Neha Singhal',
    referralId: 'KS-9019',
    service: 'PhD Literature Survey & Statistical Modeling',
    category: 'Thesis Guidance',
    orderValue: 16000,
    commission: 2400,
    rate: '15%',
    status: 'Paid',
  },
  {
    id: 'ref-107',
    date: '03 Nov 2026',
    clientName: 'Ankit Srivastava',
    referralId: 'KS-8994',
    service: 'SaaS UI/UX Design System in Figma',
    category: 'UI/UX Design',
    orderValue: 20000,
    commission: 2000,
    rate: '10%',
    status: 'Converted',
  },
  {
    id: 'ref-108',
    date: '07 Nov 2026',
    clientName: 'Deepak Joshi',
    referralId: 'KS-8971',
    service: 'Cloud DevOps Pipeline & Kubernetes Migration',
    category: 'Web Development',
    orderValue: 30000,
    commission: 3000,
    rate: '10%',
    status: 'Pending',
  },
]

const MOCK_PAYOUT_HISTORY: PayoutTransaction[] = [
  {
    id: 'tx-1',
    date: '01 Nov 2026',
    txnId: 'TXN-98402194',
    amount: 16500,
    method: 'UPI (damini@okhdfcbank)',
    status: 'Transferred',
  },
  {
    id: 'tx-2',
    date: '01 Oct 2026',
    txnId: 'TXN-82019401',
    amount: 11500,
    method: 'Bank IMPS (HDFC Bank •••• 4892)',
    status: 'Transferred',
  },
]

export default function InfluencerDashboard({
  influencerName = 'Damini Yadav',
  influencerHandle = '@damini_creator',
  influencerCode = 'KS-INFLUENCER-10',
  shareLink = 'https://karyasaarthi.com/?ref=KS-INFLUENCER-10',
  primaryPlatform = 'Instagram',
}: InfluencerDashboardProps) {
  // ── States ───────────────────────────────────────────────────────────
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)
  const [activeTab, setActiveTab] = useState<'All' | 'Converted' | 'Pending' | 'Paid'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Payout Modals & Data
  const [showPayoutModal, setShowPayoutModal] = useState(false)
  const [payoutRequested, setPayoutRequested] = useState(false)
  const [showEditBankModal, setShowEditBankModal] = useState(false)
  const [upiId, setUpiId] = useState('damini@okhdfcbank')
  const [bankAccount, setBankAccount] = useState('HDFC Bank •••• 4892')
  const [ifsc, setIfsc] = useState('HDFC0001234')

  // ── Copy Handlers ───────────────────────────────────────────────────
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2200)
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(influencerCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2200)
  }

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Hey guys! I have officially partnered with Karya Saarthi for technical project execution, software development, and academic research. Use my exclusive coupon code *${influencerCode}* on your inquiry to get an instant 20% discount:\n${shareLink}`
    )
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  // ── Filtered Referrals ──────────────────────────────────────────────
  const filteredReferrals = useMemo(() => {
    return MOCK_REFERRALS.filter((item) => {
      // Tab filter
      if (activeTab !== 'All' && item.status !== activeTab) {
        return false
      }
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesClient = item.clientName.toLowerCase().includes(q)
        const matchesId = item.referralId.toLowerCase().includes(q)
        const matchesService = item.service.toLowerCase().includes(q)
        if (!matchesClient && !matchesId && !matchesService) {
          return false
        }
      }
      return true
    })
  }, [activeTab, selectedCategory, searchQuery])

  // Tab counts
  const counts = useMemo(() => {
    return {
      all: MOCK_REFERRALS.length,
      converted: MOCK_REFERRALS.filter((r) => r.status === 'Converted').length,
      pending: MOCK_REFERRALS.filter((r) => r.status === 'Pending').length,
      paid: MOCK_REFERRALS.filter((r) => r.status === 'Paid').length,
    }
  }, [])

  return (
    <div className="w-full bg-slate-50 text-slate-900 pb-20 font-sans antialiased">
      {/* ── 1. Header & Identity Section ──────────────────────────────── */}
      <section className="bg-slate-900 text-white border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Creator Identity */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Verified Creator Partner
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold text-xs border border-slate-700">
                  {primaryPlatform}
                </span>
                <span className="text-xs text-slate-400 font-mono">{influencerHandle}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                {influencerName}&apos;s Partner Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                Real-time tracking of community clicks, client leads, project conversions, and instant commission payouts.
              </p>
            </div>

            {/* Shareable Referral Code & Link Box */}
            <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-4 sm:p-5 shadow-xl max-w-md w-full">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Your Custom Partner Code
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-extrabold text-[10px]">
                  10% – 20% Direct Commission
                </span>
              </div>

              {/* Code Snippet */}
              <div className="flex items-center justify-between gap-2 bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2 mb-3">
                <span className="font-mono text-base sm:text-lg font-black text-emerald-400 tracking-wider">
                  {influencerCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 fill-current" />
                  <span>Share WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Key Performance Metric Cards (KPIs) ────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* KPI 1: Total Clicks / Impressions */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Clicks</span>
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                <MousePointerClick className="w-4 h-4 text-slate-600" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">2,840</div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold">
              <TrendingUp className="w-3 h-3" />
              <span>+24.5% vs last month</span>
            </div>
          </div>

          {/* KPI 2: Leads Generated */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Leads Generated</span>
              <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-700">
                <Users className="w-4 h-4 text-teal-600" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">64</div>
            <div className="flex items-center gap-1 text-[11px] text-teal-700 font-bold">
              <span>18 active consultations</span>
            </div>
          </div>

          {/* KPI 3: Successful Conversions */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Paid Clients</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">22</div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-bold">
              <span>34.4% conversion rate</span>
            </div>
          </div>

          {/* KPI 4: Total Commission Earned */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Earned</span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700">
                <IndianRupee className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">₹34,500</div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
              <span>₹28,000 paid out</span>
            </div>
          </div>

          {/* KPI 5: Pending Payout & Request Payout CTA */}
          <div className="bg-gradient-to-br from-[#0B2545] to-[#13315C] text-white rounded-2xl p-5 border border-slate-700 shadow-md sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Available Balance</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 mb-1">₹6,500</div>
              <p className="text-[10px] text-slate-300">Min. threshold ₹1,000 met</p>
            </div>

            <button
              type="button"
              onClick={() => setShowPayoutModal(true)}
              className="mt-3 w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-95"
            >
              <span>Request Payout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── 3. Detailed Conversions & Referral History Table ──────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header & Controls */}
          <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                <span>Conversions &amp; Referral History</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  {counts.all} Total
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every project referred through your link or custom coupon code.
              </p>
            </div>

            {/* Search and Category Filters */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search */}
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client, ID, service..."
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E9E83]"
                />
              </div>

              {/* Category Filter */}
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-auto px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E9E83] cursor-pointer"
                >
                  <option value="All">All Services</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Thesis Guidance">Thesis Guidance</option>
                  <option value="AI & Data Science">AI &amp; Data Science</option>
                  <option value="Mobile Dev">Mobile Dev</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="px-6 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-2 pt-3">
            {(
              [
                { label: 'All', count: counts.all },
                { label: 'Converted', count: counts.converted },
                { label: 'Pending', count: counts.pending },
                { label: 'Paid', count: counts.paid },
              ] as const
            ).map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === tab.label
                    ? 'border-[#0E9E83] text-teal-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    activeTab === tab.label
                      ? 'bg-teal-100 text-teal-800 font-black'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200/80 font-bold">
                  <th className="py-3.5 px-6">Date</th>
                  <th className="py-3.5 px-4">Referral ID / Client</th>
                  <th className="py-3.5 px-4">Service Availed</th>
                  <th className="py-3.5 px-4 text-right">Order Value</th>
                  <th className="py-3.5 px-4 text-right">Commission</th>
                  <th className="py-3.5 px-6 text-center">Status Badge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredReferrals.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      <div className="max-w-xs mx-auto space-y-2">
                        <Users className="w-8 h-8 text-slate-300 mx-auto" />
                        <p className="text-xs font-semibold text-slate-600">No matching referrals found</p>
                        <p className="text-[11px] text-slate-400">
                          Try searching another term or resetting your tab filter.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredReferrals.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-4 px-6 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {item.date}
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{item.clientName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{item.referralId}</div>
                      </td>

                      <td className="py-4 px-4 max-w-xs">
                        <div className="text-slate-900 font-semibold truncate">{item.service}</div>
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600 font-medium">
                          {item.category}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                        ₹{item.orderValue.toLocaleString('en-IN')}
                      </td>

                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="font-black text-[#0E9E83]">
                          ₹{item.commission.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10px] text-slate-400">{item.rate} cut</div>
                      </td>

                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        {item.status === 'Paid' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Transferred
                          </span>
                        )}
                        {item.status === 'Converted' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-teal-50 text-teal-800 border border-teal-200">
                            <CheckCircle2 className="w-3 h-3 text-teal-600" />
                            Approved
                          </span>
                        )}
                        {item.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            Pending Milestone
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <span>
              Showing <strong>{filteredReferrals.length}</strong> of <strong>{MOCK_REFERRALS.length}</strong> conversions
            </span>
            <span className="text-[11px] text-slate-400">
              Commissions are audited and approved upon client milestone completion.
            </span>
          </div>
        </div>
      </section>

      {/* ── 4. Bank & UPI Payout Section ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Linked Payment Method Display */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-teal-600" />
                  <span>Linked Payout Method</span>
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-[10px] border border-emerald-200">
                  Active
                </span>
              </div>

              {/* UPI Box */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-4">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                  Primary UPI ID (Instant Payout)
                </span>
                <div className="font-mono text-sm font-extrabold text-slate-900">{upiId}</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-1">
                  Google Pay / PhonePe / Paytm / BHIM
                </div>
              </div>

              {/* Direct Bank Account */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                  Secondary Bank Account
                </span>
                <div className="font-mono text-sm font-extrabold text-slate-900">{bankAccount}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 font-mono">IFSC: {ifsc}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowEditBankModal(true)}
              className="mt-5 w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors cursor-pointer text-center"
            >
              Edit / Update Payout Details
            </button>
          </div>

          {/* Recent Payout History Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#0B2545]" />
                    <span>Recent Payout History</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Transfers dispatched to your verified payout channels.</p>
                </div>
                <span className="text-xs font-bold text-emerald-600 font-mono">Total Transferred: ₹28,000</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-bold text-[10px] uppercase">
                      <th className="py-2.5">Date</th>
                      <th className="py-2.5">Transaction ID</th>
                      <th className="py-2.5">Method</th>
                      <th className="py-2.5 text-right">Amount</th>
                      <th className="py-2.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {MOCK_PAYOUT_HISTORY.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60">
                        <td className="py-3 text-slate-600 font-mono text-[11px]">{p.date}</td>
                        <td className="py-3 font-mono text-[11px] text-slate-900 font-bold">{p.txnId}</td>
                        <td className="py-3 text-slate-600 truncate max-w-[180px]">{p.method}</td>
                        <td className="py-3 text-right font-black text-emerald-600">
                          ₹{p.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Automatic payout processing cycle threshold: ₹1,000.</span>
              <button
                type="button"
                onClick={() => alert('Downloading official GST & TDS payment statements...')}
                className="inline-flex items-center gap-1 text-teal-700 font-bold hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Payout Statements</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Request Payout Modal ──────────────────────────────────────── */}
      {showPayoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowPayoutModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 text-slate-900 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B2545] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider block">
                  Payout Clearance
                </span>
                <h3 className="text-lg font-black text-white">Instant Payout Request</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPayoutModal(false)
                  setPayoutRequested(false)
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              {payoutRequested ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-lg text-slate-900">Payout Request Submitted!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                    ₹6,500 will be credited directly to <strong>{upiId}</strong> within 12–24 business hours. Confirmation dispatch will follow on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPayoutModal(false)
                      setPayoutRequested(false)
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#0B2545] text-white font-bold text-xs cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-center">
                    <span className="text-xs text-teal-800 font-bold block mb-0.5">Available Balance</span>
                    <span className="text-3xl font-black text-teal-700 font-mono">₹6,500</span>
                    <span className="text-[11px] text-teal-600 block mt-1">₹0 transfer fees • Instant IMPS / UPI</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-bold text-slate-700">Destination Account (UPI ID):</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-[#0E9E83] focus:outline-none"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Payout requests meeting the minimum ₹1,000 threshold are processed automatically via bank-grade instant UPI pipelines.
                  </p>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPayoutModal(false)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayoutRequested(true)}
                      className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-black text-xs shadow-md cursor-pointer"
                    >
                      Confirm Payout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Payout Method Modal ──────────────────────────────────── */}
      {showEditBankModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowEditBankModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 text-slate-900 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B2545] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider block">Preferences</span>
                <h3 className="text-lg font-black text-white">Update Payout Details</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditBankModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Primary UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. damini@okhdfcbank"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-[#0E9E83] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Bank Name &amp; Account Number</label>
                <input
                  type="text"
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  placeholder="e.g. HDFC Bank •••• 4892"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#0E9E83] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">IFSC Code</label>
                <input
                  type="text"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                  placeholder="e.g. HDFC0001234"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-[#0E9E83] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditBankModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditBankModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-black text-xs shadow-md cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
