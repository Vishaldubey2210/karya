'use client'

import React, { useState, useMemo } from 'react'
import ReferralWalletSection from '@/components/ReferralWalletSection'
import {
  Copy,
  Check,
  Share2,
  ExternalLink,
  TrendingUp,
  Users,
  CheckCircle2,
  Wallet,
  IndianRupee,
  Clock,
  ArrowUpRight,
  Search,
  Filter,
  Download,
  CreditCard,
  Building2,
  Sparkles,
  Smartphone,
  Send,
  Eye,
  AlertCircle,
  X,
  ChevronRight,
} from 'lucide-react'
import { UiIcon } from '@/components/UiIcon'

// ── Types ─────────────────────────────────────────────────────────────
export interface LeadRecord {
  id: string
  date: string
  name: string
  clientCode: string
  service: string
  category: string
  orderValue: number
  commission: number
  rate: string
  status: 'Completed' | 'Pending' | 'Rejected'
  payoutStatus: 'Paid' | 'Processing' | 'Unpaid'
}

export interface PayoutRecord {
  id: string
  txnId: string
  date: string
  amount: number
  method: string
  status: 'Completed' | 'Processing'
}

// ── Mock Data ─────────────────────────────────────────────────────────
const MOCK_LEADS: LeadRecord[] = [
  {
    id: 'lead-1',
    date: '08 Nov 2026',
    name: 'Pooja Sharma',
    clientCode: 'KS-9102',
    service: 'Full-Stack Web App (Next.js & Supabase)',
    category: 'Web & Software',
    orderValue: 35000,
    commission: 3500,
    rate: '10%',
    status: 'Completed',
    payoutStatus: 'Paid',
  },
  {
    id: 'lead-2',
    date: '04 Nov 2026',
    name: 'Aman Verma',
    clientCode: 'KS-9088',
    service: 'M.Tech Thesis Guidance & PyTorch Code',
    category: 'Thesis & Research',
    orderValue: 18000,
    commission: 1800,
    rate: '10%',
    status: 'Completed',
    payoutStatus: 'Paid',
  },
  {
    id: 'lead-3',
    date: '09 Nov 2026',
    name: 'Rohan Kapoor',
    clientCode: 'KS-9055',
    service: 'AI Research Paper & LLM Benchmark',
    category: 'AI & Data Science',
    orderValue: 24000,
    commission: 2400,
    rate: '10%',
    status: 'Pending',
    payoutStatus: 'Processing',
  },
  {
    id: 'lead-4',
    date: '28 Oct 2026',
    name: 'Simran Kaur',
    clientCode: 'KS-9041',
    service: 'B.Tech Final Year IoT Cloud Dashboard',
    category: 'Web & Software',
    orderValue: 12000,
    commission: 1200,
    rate: '10%',
    status: 'Completed',
    payoutStatus: 'Paid',
  },
  {
    id: 'lead-5',
    date: '07 Nov 2026',
    name: 'Kunal Mehta',
    clientCode: 'KS-9032',
    service: 'E-Commerce Mobile App (Flutter & Node.js)',
    category: 'Mobile Dev',
    orderValue: 45000,
    commission: 4500,
    rate: '10%',
    status: 'Pending',
    payoutStatus: 'Unpaid',
  },
  {
    id: 'lead-6',
    date: '21 Oct 2026',
    name: 'Neha Singhal',
    clientCode: 'KS-9019',
    service: 'PhD Literature Review & Data Analysis',
    category: 'Thesis & Research',
    orderValue: 15000,
    commission: 1500,
    rate: '10%',
    status: 'Completed',
    payoutStatus: 'Paid',
  },
  {
    id: 'lead-7',
    date: '05 Nov 2026',
    name: 'Ankit Srivastava',
    clientCode: 'KS-8994',
    service: 'UI/UX SaaS Redesign & Figma System',
    category: 'Design & UI/UX',
    orderValue: 20000,
    commission: 2000,
    rate: '10%',
    status: 'Pending',
    payoutStatus: 'Processing',
  },
  {
    id: 'lead-8',
    date: '18 Oct 2026',
    name: 'Vikas Rawat',
    clientCode: 'KS-8977',
    service: 'Ineligible / Unverified Consultation',
    category: 'Other',
    orderValue: 0,
    commission: 0,
    rate: '0%',
    status: 'Rejected',
    payoutStatus: 'Unpaid',
  },
]

const MOCK_PAYOUTS: PayoutRecord[] = [
  {
    id: 'p-1',
    txnId: 'TXN-84920193',
    date: '01 Nov 2026',
    amount: 14500,
    method: 'UPI (damini@okhdfcbank)',
    status: 'Completed',
  },
  {
    id: 'p-2',
    txnId: 'TXN-79401824',
    date: '01 Oct 2026',
    amount: 9500,
    method: 'Bank IMPS (HDFC Bank •••• 4892)',
    status: 'Completed',
  },
  {
    id: 'p-3',
    txnId: 'TXN-61849200',
    date: '01 Sep 2026',
    amount: 4500,
    method: 'UPI (damini@okhdfcbank)',
    status: 'Completed',
  },
]

export default function ReferralDashboard() {
  // ── User & Affiliate Context ─────────────────────────────────────────
  const affiliateName = 'Damini Yadav'
  const affiliateCode = 'KS-DAMINI-500'
  const referralLink = `https://karyasaarthi.com/?ref=${affiliateCode}`

  // ── States ───────────────────────────────────────────────────────────
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)
  const [activeTab, setActiveTab] = useState<'All' | 'Completed' | 'Pending' | 'Rejected'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [promoChannel, setPromoChannel] = useState<'whatsapp' | 'linkedin' | 'instagram'>('whatsapp')
  const [copiedPromo, setCopiedPromo] = useState(false)

  // Modals
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [withdrawSubmitted, setWithdrawSubmitted] = useState(false)
  const [showEditPayoutModal, setShowEditPayoutModal] = useState(false)

  // Payout Config State
  const [upiId, setUpiId] = useState('damini@okhdfcbank')
  const [bankAccount, setBankAccount] = useState('HDFC Bank •••• 4892')
  const [ifsc, setIfsc] = useState('HDFC0001234')

  // ── Copy Handlers ───────────────────────────────────────────────────
  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2200)
  }

  const handleCopyCode = () => {
    navigator.clipboard.writeText(affiliateCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2200)
  }

  const handleWhatsAppShare = () => {
    const message = encodeURIComponent(
      `Hey! If you need help with your Software Development, Web/App Projects, or Academic Thesis, check out Karya Saarthi.\n\nUse my exclusive partner code *${affiliateCode}* to get an instant 20% discount on your project!\n\nLink: ${referralLink}`
    )
    window.open(`https://wa.me/?text=${message}`, '_blank')
  }

  // ── Promotional Messages ─────────────────────────────────────────────
  const promoMessages = {
    whatsapp: `Hey friends! If you need professional assistance for software development, final year engineering projects, or M.Tech/PhD thesis research, check out Karya Saarthi.\n\nGet an instant 20% discount on any service using my personal partner link:\n${referralLink}\n\nOr enter code *${affiliateCode}* at checkout!`,
    linkedin: `Excited to be an Official Partner with Karya Saarthi — empowering students, researchers, and enterprises with end-to-end technical execution, web/cloud development, and thesis guidance across 195+ countries.\n\nLooking to build or scale your tech project? Use my exclusive community referral link for an instant 20% fee waiver:\n${referralLink}\n\n#SoftwareDevelopment #TechSolutions #ResearchGuidance #KaryaSaarthi`,
    instagram: `Working on a big college project or building your dream software startup? I've partnered with Karya Saarthi to give my followers an exclusive 20% discount!\n\nTap the link in my bio or visit ${referralLink} and quote code ${affiliateCode}!`,
  }

  const handleCopyPromo = () => {
    navigator.clipboard.writeText(promoMessages[promoChannel])
    setCopiedPromo(true)
    setTimeout(() => setCopiedPromo(false), 2200)
  }

  // ── Filtered Leads ──────────────────────────────────────────────────
  const filteredLeads = useMemo(() => {
    return MOCK_LEADS.filter((lead) => {
      // Tab filter
      if (activeTab !== 'All' && lead.status !== activeTab) {
        return false
      }
      // Category filter
      if (selectedCategory !== 'All' && lead.category !== selectedCategory) {
        return false
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesName = lead.name.toLowerCase().includes(q)
        const matchesCode = lead.clientCode.toLowerCase().includes(q)
        const matchesService = lead.service.toLowerCase().includes(q)
        if (!matchesName && !matchesCode && !matchesService) {
          return false
        }
      }
      return true
    })
  }, [activeTab, selectedCategory, searchQuery])

  // Count by status
  const counts = useMemo(() => {
    return {
      all: MOCK_LEADS.length,
      completed: MOCK_LEADS.filter((l) => l.status === 'Completed').length,
      pending: MOCK_LEADS.filter((l) => l.status === 'Pending').length,
      rejected: MOCK_LEADS.filter((l) => l.status === 'Rejected').length,
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased pb-24">
      {/* ── Top Dashboard Header ──────────────────────────────────────── */}
      <header className="bg-slate-900 text-white border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* User Profile & Status */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Affiliate
                </span>
                <span className="text-xs text-slate-400 font-medium">Partner Tier: Gold</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Welcome back, {affiliateName}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Karya Saarthi Creator &amp; Referral Partner Dashboard • Track leads, conversions &amp; payouts.
              </p>
            </div>

            {/* Shareable Referral Card */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 sm:p-5 shadow-lg max-w-md w-full">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Your Unique Referral Code
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/30 text-amber-300 font-extrabold text-[10px]">
                  ₹500 / 10% Cash Reward
                </span>
              </div>

              {/* Code Box */}
              <div className="flex items-center justify-between gap-2 bg-slate-900/90 border border-slate-700 rounded-xl px-3 py-2 mb-3">
                <span className="font-mono text-base sm:text-lg font-black text-emerald-400 tracking-wider">
                  {affiliateCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                  title="Copy Code"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Action Buttons: Copy Link & WhatsApp Share */}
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
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Dashboard Body ───────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-6 relative z-10 space-y-8">
        {/* ── 2. Metric / KPI Stat Cards ─────────────────────────────── */}
        <section aria-label="Key Performance Metrics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* KPI 1: Total Clicks */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Clicks</span>
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                  <Eye className="w-4 h-4 text-slate-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">1,428</div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold">
                <TrendingUp className="w-3 h-3" />
                <span>+18.4% this month</span>
              </div>
            </div>

            {/* KPI 2: Total Referrals */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Leads</span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
                  <Users className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">48</div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold">
                <span>+12 new this week</span>
              </div>
            </div>

            {/* KPI 3: Successful Conversions */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Conversions</span>
                <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">19</div>
              <div className="flex items-center gap-1 text-[11px] text-teal-700 font-bold">
                <span>39.5% conversion rate</span>
              </div>
            </div>

            {/* KPI 4: Total Lifetime Earned */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Earned</span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700">
                  <IndianRupee className="w-4 h-4 text-amber-600" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">₹28,500</div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold">
                <span>₹24,000 paid out</span>
              </div>
            </div>

            {/* KPI 5: Pending Payout & Withdrawal CTA */}
            <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white rounded-2xl p-5 border border-slate-700 shadow-md sm:col-span-2 lg:col-span-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Payout</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 mb-1">₹4,500</div>
                <p className="text-[10px] text-slate-400">Available for instant withdrawal to UPI</p>
              </div>

              <button
                type="button"
                onClick={() => setShowWithdrawModal(true)}
                className="mt-3 w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02] active:scale-95"
              >
                <span>Request Withdrawal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ── 2B. 1-Year Validity Refer & Earn Wallet Breakdown (FIFO) ── */}
        <section aria-label="Referral Wallet & 1-Year Expiration Breakdown">
          <ReferralWalletSection userId="1" />
        </section>

        {/* ── 3. Earnings & Lead Tracker Table ───────────────────────── */}
        <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Table Header Controls */}
          <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                <span>Earnings &amp; Lead Tracker</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  {counts.all} Total
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time status of clients who registered using your referral code or custom link.
              </p>
            </div>

            {/* Search and Category Filter */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Bar */}
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client, ID, service..."
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Service Category Dropdown */}
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full sm:w-auto px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                >
                  <option value="All">All Categories</option>
                  <option value="Web & Software">Web &amp; Software</option>
                  <option value="Thesis & Research">Thesis &amp; Research</option>
                  <option value="AI & Data Science">AI &amp; Data Science</option>
                  <option value="Mobile Dev">Mobile Dev</option>
                  <option value="Design & UI/UX">Design &amp; UI/UX</option>
                </select>
              </div>
            </div>
          </div>

          {/* Status Tabs */}
          <div className="px-6 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-2 pt-3">
            {(
              [
                { label: 'All', count: counts.all },
                { label: 'Completed', count: counts.completed },
                { label: 'Pending', count: counts.pending },
                { label: 'Rejected', count: counts.rejected },
              ] as const
            ).map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === tab.label
                    ? 'border-emerald-600 text-emerald-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    activeTab === tab.label
                      ? 'bg-emerald-100 text-emerald-800 font-black'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50/80 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200/80 font-bold">
                  <th className="py-3.5 px-6">Date</th>
                  <th className="py-3.5 px-4">Client / Lead</th>
                  <th className="py-3.5 px-4">Project &amp; Category</th>
                  <th className="py-3.5 px-4 text-right">Order Value</th>
                  <th className="py-3.5 px-4 text-right">Commission</th>
                  <th className="py-3.5 px-4 text-center">Project Status</th>
                  <th className="py-3.5 px-6 text-center">Payout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      <div className="max-w-xs mx-auto space-y-2">
                        <Users className="w-8 h-8 text-slate-300 mx-auto" />
                        <p className="text-xs font-semibold text-slate-600">No matching referrals found</p>
                        <p className="text-[11px] text-slate-400">
                          Try adjusting your search terms or status tab filter.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Date */}
                      <td className="py-4 px-6 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {lead.date}
                      </td>

                      {/* Client / ID */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{lead.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{lead.clientCode}</div>
                      </td>

                      {/* Service / Project */}
                      <td className="py-4 px-4 max-w-xs">
                        <div className="text-slate-900 font-semibold truncate">{lead.service}</div>
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600 font-medium">
                          {lead.category}
                        </span>
                      </td>

                      {/* Order Value */}
                      <td className="py-4 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
                        {lead.orderValue > 0 ? `₹${lead.orderValue.toLocaleString('en-IN')}` : '—'}
                      </td>

                      {/* Commission */}
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        {lead.commission > 0 ? (
                          <>
                            <div className="font-extrabold text-emerald-600">
                              ₹{lead.commission.toLocaleString('en-IN')}
                            </div>
                            <div className="text-[10px] text-slate-400">{lead.rate} cut</div>
                          </>
                        ) : (
                          <span className="text-slate-400">₹0</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4 text-center whitespace-nowrap">
                        {lead.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Completed
                          </span>
                        )}
                        {lead.status === 'Pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            In Progress
                          </span>
                        )}
                        {lead.status === 'Rejected' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-600 border border-slate-200">
                            Rejected
                          </span>
                        )}
                      </td>

                      {/* Payout */}
                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        {lead.payoutStatus === 'Paid' && (
                          <span className="text-[11px] font-bold text-emerald-600"><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Transferred</span>
                        )}
                        {lead.payoutStatus === 'Processing' && (
                          <span className="text-[11px] font-bold text-amber-600">Processing</span>
                        )}
                        {lead.payoutStatus === 'Unpaid' && (
                          <span className="text-[11px] font-semibold text-slate-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <span>
              Showing <strong>{filteredLeads.length}</strong> of <strong>{MOCK_LEADS.length}</strong> referrals
            </span>
            <span className="text-[11px] text-slate-400">
              Commissions are automatically credited upon milestone confirmation.
            </span>
          </div>
        </section>

        {/* ── 4. Payout & Bank/UPI Details Section ─────────────────────── */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Linked Payment Method Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  <span>Linked Payout Method</span>
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-[10px] border border-emerald-200">
                  Verified
                </span>
              </div>

              {/* UPI Box */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-4">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                  Primary UPI ID (Instant Payout)
                </span>
                <div className="font-mono text-sm font-extrabold text-slate-900">{upiId}</div>
                <div className="text-[10px] text-emerald-600 font-semibold mt-1">
                  Google Pay • PhonePe • Paytm Enabled
                </div>
              </div>

              {/* Direct Bank Account */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                  Secondary Bank Transfer
                </span>
                <div className="font-mono text-sm font-extrabold text-slate-900">{bankAccount}</div>
                <div className="text-[10px] text-slate-500 mt-0.5 font-mono">IFSC: {ifsc}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowEditPayoutModal(true)}
              className="mt-5 w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors cursor-pointer text-center"
            >
              Update Payout &amp; Bank Details
            </button>
          </div>

          {/* Payout History Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                    <Clock className="w-5 h-5 text-teal-600" />
                    <span>Payout History</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Itemized record of completed commission transfers.</p>
                </div>
                <span className="text-xs font-bold text-slate-500 font-mono">Total Paid: ₹24,000</span>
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
                    {MOCK_PAYOUTS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60">
                        <td className="py-3 text-slate-600 font-mono text-[11px]">{p.date}</td>
                        <td className="py-3 font-mono text-[11px] text-slate-900 font-bold">{p.txnId}</td>
                        <td className="py-3 text-slate-600 truncate max-w-[180px]">{p.method}</td>
                        <td className="py-3 text-right font-black text-emerald-600">
                          ₹{p.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Automatic transfers execute on the 1st of each calendar month.</span>
              <button
                type="button"
                onClick={() => alert('Downloading official tax invoice & payout ledger...')}
                className="inline-flex items-center gap-1 text-teal-700 font-bold hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Statements</span>
              </button>
            </div>
          </div>
        </section>

        {/* ── 5. How to Earn More / Quick Share Banner ─────────────────── */}
        <section className="bg-gradient-to-r from-slate-900 via-[#0B2545] to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Growth Accelerator</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Maximize Your Payouts with 1-Click Promotional Scripts
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Copy ready-to-post messages tailored for WhatsApp groups, LinkedIn posts, or Instagram stories. Every student or business referred earns you ₹500 or 10% direct commission!
              </p>

              {/* Channel Tabs */}
              <div className="flex items-center gap-2 mt-4">
                {(['whatsapp', 'linkedin', 'instagram'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      setPromoChannel(ch)
                      setCopiedPromo(false)
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      promoChannel === ch
                        ? 'bg-emerald-500 text-slate-950 font-black shadow-xs'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            {/* Pre-written Copy Card */}
            <div className="w-full lg:max-w-md bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 shadow-md flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">
                {promoChannel.toUpperCase()} Post Preview
              </span>
              <p className="text-xs text-slate-200 font-mono bg-slate-900/80 p-3 rounded-xl border border-slate-700 line-clamp-4 leading-relaxed whitespace-pre-line select-all">
                {promoMessages[promoChannel]}
              </p>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopyPromo}
                  className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedPromo ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPromo ? 'Copied Message!' : 'Copy Script'}</span>
                </button>
                {promoChannel === 'whatsapp' && (
                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors cursor-pointer"
                  >
                    Share Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Withdrawal Request Modal ──────────────────────────────────── */}
      {showWithdrawModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowWithdrawModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 text-slate-900 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block">
                  Payout Request
                </span>
                <h3 className="text-lg font-black text-white">Instant Commission Withdrawal</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowWithdrawModal(false)
                  setWithdrawSubmitted(false)
                }}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {withdrawSubmitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-lg text-slate-900">Withdrawal Request Received!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                    ₹4,500 will be credited directly to <strong>{upiId}</strong> within 12–24 business hours. A confirmation receipt will be sent to your WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowWithdrawModal(false)
                      setWithdrawSubmitted(false)
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                    <span className="text-xs text-emerald-800 font-bold block mb-0.5">Amount to Withdraw</span>
                    <span className="text-3xl font-black text-emerald-700 font-mono">₹4,500</span>
                    <span className="text-[11px] text-emerald-600 block mt-1">Zero withdrawal charges applied</span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <label className="font-bold text-slate-700">Destination Account (UPI ID):</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Payouts are processed instantly via UPI IMPS transfer. Ensure your UPI ID is linked to your bank account.
                  </p>

                  <div className="pt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowWithdrawModal(false)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithdrawSubmitted(true)}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-md"
                    >
                      Confirm Withdrawal
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Payout Method Modal ──────────────────────────────────── */}
      {showEditPayoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowEditPayoutModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 text-slate-900 overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider block">Settings</span>
                <h3 className="text-lg font-black text-white">Update Payout Preferences</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditPayoutModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
              >
                <UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" />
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Bank Name &amp; Account Number</label>
                <input
                  type="text"
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  placeholder="e.g. HDFC Bank •••• 4892"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">IFSC Code</label>
                <input
                  type="text"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                  placeholder="e.g. HDFC0001234"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditPayoutModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditPayoutModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-md"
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
