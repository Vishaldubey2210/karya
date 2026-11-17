'use client'

import React, { useState, useMemo } from 'react'
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  Info,
  X,
} from 'lucide-react'
import ProviderLogo from './ProviderLogo'
import {
  PAYMENT_METHOD_OPTIONS,
  type PaymentGatewayConfig,
  type PaymentMethodKey,
} from './types'

interface CheckoutPreviewPanelProps {
  gateways: PaymentGatewayConfig[]
  onQuickEnableRazorpay: () => void
}

const SAMPLE_PROJECTS = [
  {
    id: 'KS-PRJ-2026-084',
    name: 'Full-Stack Enterprise Web Platform — Milestone 1',
    category: 'Software & Web Development',
    subtotal: 12711,
    gst: 2288,
    total: 14999,
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav.sharma@example.com',
    customerPhone: '+91 98XXX XXXXX',
  },
  {
    id: 'KS-ACA-2026-119',
    name: 'PhD Thesis Formatting & Statistical Review (APA 7th)',
    category: 'Academic & Research Support',
    subtotal: 2118,
    gst: 381,
    total: 2499,
    customerName: 'Dr. Meera Nair',
    customerEmail: 'meera.nair@university.edu',
    customerPhone: '+91 97XXX XXXXX',
  },
]

function MethodIcon({ method }: { method: PaymentMethodKey }) {
  if (method === 'upi') return <Smartphone className="w-4 h-4" />
  if (method === 'net_banking') return <Building2 className="w-4 h-4" />
  if (method === 'wallets') return <Wallet className="w-4 h-4" />
  return <CreditCard className="w-4 h-4" />
}

export default function CheckoutPreviewPanel({
  gateways,
  onQuickEnableRazorpay,
}: CheckoutPreviewPanelProps) {
  const [sampleIdx, setSampleIdx] = useState(0)
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodKey>('upi')
  const [showSimModal, setShowSimModal] = useState(false)

  const activeGateways = useMemo(() => gateways.filter((g) => g.enabled), [gateways])

  // Prefer active default gateway -> first active gateway -> default configured gateway (for preview)
  const previewGateway = useMemo(() => {
    return (
      activeGateways.find((g) => g.isDefault) ||
      activeGateways[0] ||
      gateways.find((g) => g.isDefault) ||
      gateways[0] ||
      null
    )
  }, [activeGateways, gateways])

  const [selectedGatewayId, setSelectedGatewayId] = useState<string | null>(null)

  const currentGateway = useMemo(() => {
    if (selectedGatewayId) {
      const found = gateways.find((g) => g.id === selectedGatewayId)
      if (found) return found
    }
    return previewGateway
  }, [selectedGatewayId, gateways, previewGateway])

  const availableMethods = useMemo(() => {
    if (!currentGateway) return PAYMENT_METHOD_OPTIONS
    const list = PAYMENT_METHOD_OPTIONS.filter((m) => currentGateway.paymentMethods[m.key])
    return list.length > 0 ? list : PAYMENT_METHOD_OPTIONS
  }, [currentGateway])

  const effectiveMethod = availableMethods.some((m) => m.key === selectedMethod)
    ? selectedMethod
    : availableMethods[0]?.key || 'upi'

  const project = SAMPLE_PROJECTS[sampleIdx]

  return (
    <div className="space-y-6">
      {/* Preview Context Banner */}
      <div className="rounded-2xl bg-white border border-[#286A9B]/25 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-xl bg-teal-50 border border-[#159B83]/25 text-[#159B83] flex items-center justify-center shrink-0">
            <Info className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[#172B45]">
              Customer Checkout Experience — Visual UI Preview
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
              Live simulation of how enabled payment gateways and methods appear on Karya Saarthi&apos;s client checkout screen. No real payments are processed.
            </p>
          </div>
        </div>

        {/* Sample Project Switcher */}
        <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-slate-200 shrink-0">
          {SAMPLE_PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSampleIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                sampleIdx === idx
                  ? 'bg-[#172B45] text-white shadow-2xs'
                  : 'text-[#64748B] hover:text-[#172B45]'
              }`}
            >
              {idx === 0 ? 'Enterprise Project' : 'Academic Service'}
            </button>
          ))}
        </div>
      </div>

      {/* Warning if no gateway is enabled yet */}
      {activeGateways.length === 0 && (
        <div className="rounded-2xl bg-[#FFFBEB] border border-[#F2A900]/45 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9A6700]">
          <span>
            <strong>Preview Note:</strong> No payment gateway is currently toggled <strong>Active</strong>. Showing draft configuration preview below.
          </span>
          <button
            type="button"
            onClick={onQuickEnableRazorpay}
            className="px-3.5 py-1.5 rounded-lg bg-[#159B83] hover:bg-[#117F6B] text-white font-bold text-xs transition-colors cursor-pointer shrink-0 w-fit"
          >
            Enable Razorpay (UI Preview)
          </button>
        </div>
      )}

      {/* Simulated Browser / Checkout Canvas */}
      <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-5 sm:p-8 shadow-sm">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Project Summary & Customer Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#159B83] block">
                    Project Payment Summary
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#64748B]">
                    Ref: {project.id}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F8FAFC] border border-slate-200 text-[#172B45]">
                  Milestone Escrow
                </span>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                  Project Name
                </p>
                <h4 className="text-base font-extrabold text-[#172B45] mt-1 leading-snug">
                  {project.name}
                </h4>
                <span className="inline-block mt-2 text-[11px] font-semibold text-[#286A9B] bg-[#286A9B]/10 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
              </div>

              {/* Price Breakdown */}
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#64748B]">
                  <span>Milestone Fee</span>
                  <span className="font-semibold text-[#1E293B]">
                    ₹{project.subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#64748B]">
                  <span>GST (18% Tax Invoice)</span>
                  <span className="font-semibold text-[#1E293B]">
                    ₹{project.gst.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="pt-2.5 mt-2 border-t border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-[#172B45] text-sm">Project Amount</span>
                  <span className="font-black text-[#172B45] text-xl">
                    ₹{project.total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Customer Details */}
              <div className="pt-1 space-y-2 text-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#172B45]">
                  Customer Details
                </p>
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-3.5 space-y-1.5 text-[#475569]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748B]">Client Name</span>
                    <span className="font-semibold text-[#172B45]">{project.customerName}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748B]">Email</span>
                    <span className="font-semibold text-[#172B45] truncate">{project.customerEmail}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#64748B]">Phone</span>
                    <span className="font-semibold text-[#172B45]">{project.customerPhone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Payment Gateway & Methods Selector */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
              {/* Select Configured Gateway */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="text-sm font-extrabold text-[#172B45]">
                    Select Payment Gateway
                  </h4>
                  {currentGateway && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        currentGateway.environment === 'live'
                          ? 'bg-teal-50 text-[#159B83] border-[#159B83]/30'
                          : 'bg-[#FFFBEB] text-[#9A6700] border-[#F2A900]/40'
                      }`}
                    >
                      {currentGateway.environment === 'live' ? 'Live Mode UI' : 'Test Mode'}
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {(activeGateways.length > 0 ? activeGateways : gateways.slice(0, 2)).map((gw) => {
                    const isSelected = currentGateway?.id === gw.id
                    return (
                      <button
                        key={gw.id}
                        type="button"
                        onClick={() => setSelectedGatewayId(gw.id)}
                        className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-teal-50/40 border-[#159B83] ring-2 ring-[#159B83]/15'
                            : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <ProviderLogo provider={gw.provider} size="md" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-[#172B45]">
                                {gw.displayName}
                              </span>
                              {gw.isDefault && (
                                <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F2A900]/15 text-[#9A6700] border border-[#F2A900]/35">
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#64748B] truncate mt-0.5">
                              {gw.description}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#159B83]' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-[#159B83]" />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Available Payment Methods */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#172B45] mb-3">
                  Available Payment Methods
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableMethods.map((m) => {
                    const isPicked = effectiveMethod === m.key
                    return (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setSelectedMethod(m.key)}
                        className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-white border-[#159B83] shadow-2xs ring-1 ring-[#159B83]/20'
                            : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isPicked
                              ? 'bg-[#159B83] text-white'
                              : 'bg-white border border-slate-200 text-[#172B45]'
                          }`}
                        >
                          <MethodIcon method={m.key} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-[#172B45]">{m.label}</span>
                          <span className="block text-[10.5px] text-[#64748B] truncate">
                            {m.helper}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Pay Now Preview CTA */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowSimModal(true)}
                  className="w-full h-12 rounded-xl bg-[#159B83] hover:bg-[#117F6B] text-white font-bold text-sm shadow-md shadow-[#159B83]/20 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Pay Now ₹{project.total.toLocaleString('en-IN')}</span>
                </button>
                <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#159B83]" />
                    256-bit SSL Encrypted Checkout UI
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#159B83]" />
                    Karyanex Private Limited Verified Billing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Non-Transactional UI Preview Modal */}
      {showSimModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B45]/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-7 relative">
            <button
              type="button"
              onClick={() => setShowSimModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
              aria-label="Close preview modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-[#159B83]/25 text-[#159B83] flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-extrabold text-[#172B45] mb-2">
              Checkout UI Preview Only
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-5">
              This is a frontend visual preview using{' '}
              <strong className="text-[#172B45]">{currentGateway?.displayName || 'Razorpay'}</strong>{' '}
              ({currentGateway?.environment === 'live' ? 'Live Mode UI' : 'Test Mode'}). No real payment transaction was initiated. Live checkout processing will be connected by the backend engineering team.
            </p>
            <button
              type="button"
              onClick={() => setShowSimModal(false)}
              className="w-full h-10 rounded-xl bg-[#172B45] hover:bg-[#286A9B] text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
