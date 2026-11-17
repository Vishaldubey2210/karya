'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react'
import ProviderLogo from './ProviderLogo'
import {
  PAYMENT_PROVIDERS,
  PAYMENT_METHOD_OPTIONS,
  type PaymentGatewayConfig,
  type PaymentProviderId,
  type PaymentMethodKey,
  type GatewayEnvironment,
  type PaymentMethodsConfig,
} from './types'

interface GatewayConfigDrawerProps {
  isOpen: boolean
  editingGateway: PaymentGatewayConfig | null
  existingGateways: PaymentGatewayConfig[]
  onClose: () => void
  onSave: (gateway: PaymentGatewayConfig, isEdit: boolean) => void
}

export default function GatewayConfigDrawer({
  isOpen,
  editingGateway,
  existingGateways,
  onClose,
  onSave,
}: GatewayConfigDrawerProps) {
  const [step, setStep] = useState<'select' | 'configure'>('select')
  const [selectedProvider, setSelectedProvider] = useState<PaymentProviderId>('razorpay')

  // Form state (Frontend UI preview state only — never persisted to localStorage or sent to backend)
  const [gatewayName, setGatewayName] = useState('')
  const [keyIdPlaceholder, setKeyIdPlaceholder] = useState('')
  const [keySecretMasked, setKeySecretMasked] = useState('')
  const [showSecret, setShowSecret] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [description, setDescription] = useState('')
  const [environment, setEnvironment] = useState<GatewayEnvironment>('test')
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodsConfig>({
    upi: true,
    credit_cards: true,
    debit_cards: true,
    net_banking: true,
    wallets: true,
  })
  const [enabled, setEnabled] = useState(false)
  const [isDefault, setIsDefault] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (!isOpen) return
    setShowSecret(false)
    setFormError('')

    if (editingGateway) {
      setSelectedProvider(editingGateway.provider)
      setGatewayName(editingGateway.gatewayName)
      setKeyIdPlaceholder(editingGateway.keyIdPlaceholder)
      setKeySecretMasked(editingGateway.keySecretMasked)
      setDisplayName(editingGateway.displayName)
      setDescription(editingGateway.description)
      setEnvironment(editingGateway.environment)
      setPaymentMethods({ ...editingGateway.paymentMethods })
      setEnabled(editingGateway.enabled)
      setIsDefault(editingGateway.isDefault)
      setStep('configure')
    } else {
      setStep('select')
    }
  }, [isOpen, editingGateway])

  if (!isOpen) return null

  const providerMeta =
    PAYMENT_PROVIDERS.find((p) => p.id === selectedProvider) || PAYMENT_PROVIDERS[0]

  const handleChooseProvider = (providerId: PaymentProviderId) => {
    const meta = PAYMENT_PROVIDERS.find((p) => p.id === providerId) || PAYMENT_PROVIDERS[0]
    setSelectedProvider(providerId)
    setGatewayName(meta.name)
    setKeyIdPlaceholder('')
    setKeySecretMasked('')
    setShowSecret(false)
    setDisplayName(meta.defaultDisplayName)
    setDescription(meta.defaultDescription)
    setEnvironment('test')
    setPaymentMethods({
      upi: providerId !== 'stripe',
      credit_cards: true,
      debit_cards: true,
      net_banking: providerId !== 'stripe',
      wallets: providerId === 'razorpay' || providerId === 'payu' || providerId === 'phonepe',
    })
    setEnabled(false)
    setIsDefault(existingGateways.length === 0)
    setFormError('')
    setStep('configure')
  }

  const toggleMethod = (key: PaymentMethodKey) => {
    setPaymentMethods((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')

    if (!gatewayName.trim()) {
      setFormError('Please enter a Gateway Name.')
      return
    }
    if (!displayName.trim()) {
      setFormError('Please enter a customer-facing Display Name.')
      return
    }
    const anyMethodSelected = Object.values(paymentMethods).some(Boolean)
    if (!anyMethodSelected) {
      setFormError('Select at least one payment method for the UI configuration.')
      return
    }

    const saved: PaymentGatewayConfig = {
      id: editingGateway ? editingGateway.id : `gw-${selectedProvider}-${Date.now()}`,
      provider: selectedProvider,
      gatewayName: gatewayName.trim(),
      keyIdPlaceholder: keyIdPlaceholder.trim() || providerMeta.keyIdExample,
      keySecretMasked: keySecretMasked.trim() ? '••••••••••••••••••••••••' : '••••••••••••••••••••••••',
      displayName: displayName.trim(),
      description: description.trim() || providerMeta.defaultDescription,
      environment,
      paymentMethods,
      enabled,
      isDefault,
      updatedAt: 'Updated just now (UI Preview)',
    }

    onSave(saved, Boolean(editingGateway))
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#172B45]/45 backdrop-blur-[2px] animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={step === 'select' ? 'Add Payment Gateway' : `Configure ${providerMeta.name}`}
    >
      {/* Click backdrop to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Slide-Over Enterprise Drawer */}
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden">
        {/* Top Brand Accent */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#172B45] via-[#286A9B] to-[#159B83] shrink-0"
        />

        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-slate-200/90 flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {step === 'configure' && !editingGateway && (
              <button
                type="button"
                onClick={() => setStep('select')}
                className="w-8 h-8 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-[#172B45] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                title="Back to provider list"
                aria-label="Back to provider list"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-[#172B45] tracking-tight truncate">
                {step === 'select'
                  ? 'Add Payment Gateway'
                  : editingGateway
                  ? `Edit ${providerMeta.name} Configuration`
                  : `Configure ${providerMeta.name}`}
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5 truncate">
                {step === 'select'
                  ? 'Choose an enterprise payment provider to configure for Karya Saarthi.'
                  : 'Frontend UI configuration screen — backend API credentials will be linked server-side.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 hover:text-[#172B45] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 bg-[#F8FAFC]/60">
          {step === 'select' ? (
            <div className="space-y-4">
              {/* Frontend-Only Notice */}
              <div className="rounded-xl bg-white border border-[#286A9B]/20 px-4 py-3 flex items-start gap-3 text-xs text-[#475569] shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-[#159B83] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-[#172B45]">UI Configuration Preview:</strong> Select any provider below to design its configuration, toggle Test/Live modes, and preview how it renders on customer checkout.
                </p>
              </div>

              {/* Providers Catalog List */}
              <div className="space-y-3">
                {PAYMENT_PROVIDERS.map((provider) => {
                  const isConfigured = existingGateways.some((g) => g.provider === provider.id)
                  return (
                    <div
                      key={provider.id}
                      className={`group rounded-2xl bg-white p-5 border transition-all duration-150 shadow-2xs hover:shadow-md ${
                        provider.primary
                          ? 'border-[#159B83]/45 ring-1 ring-[#159B83]/10'
                          : 'border-slate-200/90 hover:border-[#286A9B]/40'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <ProviderLogo provider={provider.id} size="lg" />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm sm:text-base font-extrabold text-[#172B45]">
                                {provider.name}
                              </h3>
                              {provider.primary && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F2A900]/15 text-[#9A6700] border border-[#F2A900]/35">
                                  <Sparkles className="w-2.5 h-2.5" />
                                  Primary Provider
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  isConfigured
                                    ? 'bg-teal-50 text-[#159B83] border border-[#159B83]/25'
                                    : 'bg-slate-100 text-[#64748B] border border-slate-200'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isConfigured ? 'bg-[#159B83]' : 'bg-slate-400'
                                  }`}
                                />
                                {isConfigured ? 'In Draft List (UI)' : 'Not Configured'}
                              </span>
                            </div>
                            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                              {provider.description}
                            </p>
                            <p className="text-[11px] font-medium text-[#286A9B] mt-2">
                              Supported Regions: {provider.supportedRegions}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleChooseProvider(provider.id)}
                          className={`shrink-0 h-9 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                            provider.primary
                              ? 'bg-[#159B83] hover:bg-[#117F6B] text-white shadow-xs'
                              : 'bg-[#172B45] hover:bg-[#286A9B] text-white shadow-xs'
                          }`}
                        >
                          <span>Configure</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <form id="gateway-config-form" onSubmit={handleSubmit} className="space-y-6">
              {/* Selected Provider Summary Banner */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-4 flex items-center justify-between gap-4 shadow-2xs">
                <div className="flex items-center gap-3.5">
                  <ProviderLogo provider={providerMeta.id} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#172B45]">{providerMeta.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-[#475569] border border-slate-200">
                        Provider
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#64748B] mt-0.5">{providerMeta.tagline}</p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider border ${
                    environment === 'live'
                      ? 'bg-teal-50 text-[#159B83] border-[#159B83]/30'
                      : 'bg-[#F2A900]/15 text-[#9A6700] border-[#F2A900]/35'
                  }`}
                >
                  {environment === 'live' ? 'Live Mode (UI)' : 'Test Mode'}
                </span>
              </div>

              {formError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs font-semibold text-rose-800 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Section 1: Basic Configuration */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-4 shadow-2xs">
                <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B45]">
                    1. Basic Configuration
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                    <Lock className="w-3 h-3 text-[#159B83]" />
                    Placeholder Fields Only
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Gateway Name <span className="text-[#159B83]">*</span>
                    </label>
                    <input
                      type="text"
                      value={gatewayName}
                      onChange={(e) => setGatewayName(e.target.value)}
                      placeholder={`e.g. ${providerMeta.name} Primary`}
                      className="w-full h-10 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-xs sm:text-[13px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      Provider
                    </label>
                    <input
                      type="text"
                      value={providerMeta.name}
                      disabled
                      className="w-full h-10 px-3.5 rounded-xl border border-[#E2E8F0] bg-slate-100 text-xs sm:text-[13px] font-semibold text-[#475569] cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      {providerMeta.keyIdLabel}
                    </label>
                    <input
                      type="text"
                      value={keyIdPlaceholder}
                      onChange={(e) => setKeyIdPlaceholder(e.target.value)}
                      placeholder={providerMeta.keyIdExample}
                      autoComplete="off"
                      className="w-full h-10 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-xs font-mono text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                    />
                    <p className="text-[10.5px] text-[#64748B] mt-1">
                      Use placeholder values only — real keys are configured server-side.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                      {providerMeta.secretLabel}
                    </label>
                    <div className="relative">
                      <input
                        type={showSecret ? 'text' : 'password'}
                        value={keySecretMasked}
                        onChange={(e) => setKeySecretMasked(e.target.value)}
                        placeholder="Enter placeholder secret (UI only)"
                        autoComplete="new-password"
                        className="w-full h-10 pl-3.5 pr-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-xs font-mono text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowSecret((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#172B45] p-1 cursor-pointer"
                        aria-label={showSecret ? 'Hide secret' : 'Show secret'}
                      >
                        {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[10.5px] text-[#64748B] mt-1">
                      Masked input preview — never stored in browser storage.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Display Name (Shown on Customer Checkout) <span className="text-[#159B83]">*</span>
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={providerMeta.defaultDisplayName}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-xs sm:text-[13px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B45] mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={providerMeta.defaultDescription}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] focus:bg-white text-xs sm:text-[13px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all resize-none"
                  />
                </div>
              </div>

              {/* Section 2: Environment Configuration */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-4 shadow-2xs">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B45]">
                    2. Environment Configuration
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setEnvironment('test')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      environment === 'test'
                        ? 'bg-[#FFFBEB] border-[#F2A900] ring-2 ring-[#F2A900]/15'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-extrabold text-[#172B45]">Test Mode</span>
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          environment === 'test' ? 'border-[#F2A900]' : 'border-slate-300'
                        }`}
                      >
                        {environment === 'test' && (
                          <span className="w-2 h-2 rounded-full bg-[#F2A900]" />
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Sandbox environment for safe testing without processing live funds.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEnvironment('live')}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      environment === 'live'
                        ? 'bg-teal-50/70 border-[#159B83] ring-2 ring-[#159B83]/15'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-extrabold text-[#172B45]">Live Mode</span>
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          environment === 'live' ? 'border-[#159B83]' : 'border-slate-300'
                        }`}
                      >
                        {environment === 'live' && (
                          <span className="w-2 h-2 rounded-full bg-[#159B83]" />
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Production mode visual state (requires backend server integration to activate).
                    </p>
                  </button>
                </div>

                {environment === 'live' && (
                  <div className="rounded-xl bg-[#FFFBEB] border border-[#F2A900]/40 px-3.5 py-2.5 text-[11px] text-[#9A6700] flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D97706]" />
                    <span>
                      Visual UI Preview: Switching to Live Mode here updates the UI state only. Real production transactions require backend webhook &amp; secret configuration.
                    </span>
                  </div>
                )}
              </div>

              {/* Section 3: Payment Methods (UI Only) */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-4 shadow-2xs">
                <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B45]">
                    3. Payment Methods (UI Preview)
                  </h3>
                  <span className="text-[11px] font-semibold text-[#159B83]">
                    {Object.values(paymentMethods).filter(Boolean).length} of 5 selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PAYMENT_METHOD_OPTIONS.map((m) => {
                    const checked = paymentMethods[m.key]
                    return (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => toggleMethod(m.key)}
                        className={`p-3 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          checked
                            ? 'bg-teal-50/50 border-[#159B83]/50'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#159B83] border-[#159B83] text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {checked && <CheckCircle2 className="w-3 h-3" />}
                        </span>
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-[#172B45]">{m.label}</span>
                          <span className="block text-[10.5px] text-[#64748B] leading-snug mt-0.5">
                            {m.helper}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Section 4: Additional Settings */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 space-y-4 shadow-2xs">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B45]">
                    4. Additional Settings
                  </h3>
                </div>

                {/* Enable / Disable Gateway Toggle */}
                <div className="flex items-center justify-between gap-4 py-1">
                  <div>
                    <p className="text-xs font-bold text-[#172B45]">Enable Payment Gateway</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      Visually show this gateway as Active in the admin list and customer checkout preview.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => setEnabled((v) => !v)}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      enabled ? 'bg-[#159B83]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-0.5 ${
                        enabled ? 'translate-x-5.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>

                {/* Set as Default Toggle */}
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs font-bold text-[#172B45]">Set as Default Payment Gateway</p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      Pre-select this provider on Karya Saarthi&apos;s customer checkout preview.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isDefault}
                    onClick={() => setIsDefault((v) => !v)}
                    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      isDefault ? 'bg-[#172B45]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-0.5 ${
                        isDefault ? 'translate-x-5.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer */}
        {step === 'configure' && (
          <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between gap-3 shrink-0">
            <span className="text-[11px] text-[#64748B] hidden sm:inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#159B83]" />
              Frontend UI State Only
            </span>
            <div className="flex items-center gap-2.5 ml-auto w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none h-10 px-5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#172B45] text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="gateway-config-form"
                className="flex-1 sm:flex-none h-10 px-6 rounded-xl bg-[#159B83] hover:bg-[#117F6B] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                Save Configuration
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
