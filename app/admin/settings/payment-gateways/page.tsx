'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Plus,
  Search,
  CreditCard,
  CheckCircle2,
  PauseCircle,
  FlaskConical,
  Radio,
  Pencil,
  Trash2,
  Power,
  Star,
  Eye,
  ShieldCheck,
  X,
  AlertTriangle,
  SlidersHorizontal,
} from 'lucide-react'
import ProviderLogo from '@/components/admin/payment-gateways/ProviderLogo'
import GatewayConfigDrawer from '@/components/admin/payment-gateways/GatewayConfigDrawer'
import CheckoutPreviewPanel from '@/components/admin/payment-gateways/CheckoutPreviewPanel'
import {
  INITIAL_SAMPLE_GATEWAYS,
  PAYMENT_PROVIDERS,
  type PaymentGatewayConfig,
  type GatewayEnvironment,
} from '@/components/admin/payment-gateways/types'

export default function AdminPaymentGatewaysPage() {
  const [gateways, setGateways] = useState<PaymentGatewayConfig[]>(INITIAL_SAMPLE_GATEWAYS)
  const [activeView, setActiveView] = useState<'manage' | 'preview'>('manage')

  // Filters & search
  const [searchQuery, setSearchQuery] = useState('')
  const [envFilter, setEnvFilter] = useState<'all' | GatewayEnvironment>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')

  // Drawer & Modal state
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingGateway, setEditingGateway] = useState<PaymentGatewayConfig | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PaymentGatewayConfig | null>(null)

  // Toast feedback
  const [toast, setToast] = useState<{ type: 'success' | 'info'; message: string } | null>(null)

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ type, message })
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev))
    }, 3500)
  }

  // Summary metrics
  const totalCount = gateways.length
  const activeCount = gateways.filter((g) => g.enabled).length
  const inactiveCount = totalCount - activeCount
  const liveModeCount = gateways.filter((g) => g.environment === 'live').length
  const defaultGateway = gateways.find((g) => g.isDefault) || gateways[0] || null
  const primaryModeLabel =
    defaultGateway?.environment === 'live'
      ? 'Live Mode'
      : liveModeCount > 0
      ? 'Mixed (Test & Live)'
      : 'Test Mode'

  // Filtered rows
  const filteredGateways = useMemo(() => {
    return gateways.filter((gw) => {
      if (envFilter !== 'all' && gw.environment !== envFilter) return false
      if (statusFilter === 'active' && !gw.enabled) return false
      if (statusFilter === 'inactive' && gw.enabled) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const match =
          gw.gatewayName.toLowerCase().includes(q) ||
          gw.provider.toLowerCase().includes(q) ||
          gw.displayName.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
  }, [gateways, envFilter, statusFilter, searchQuery])

  // Handlers
  const handleOpenAdd = () => {
    setEditingGateway(null)
    setDrawerOpen(true)
  }

  const handleOpenEdit = (gw: PaymentGatewayConfig) => {
    setEditingGateway(gw)
    setDrawerOpen(true)
  }

  const handleSaveGateway = (saved: PaymentGatewayConfig, isEdit: boolean) => {
    setGateways((prev) => {
      let updated = isEdit
        ? prev.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...prev]

      // Ensure only one gateway is marked default if saved.isDefault is true
      if (saved.isDefault) {
        updated = updated.map((item) =>
          item.id === saved.id ? { ...item, isDefault: true } : { ...item, isDefault: false }
        )
      }
      return updated
    })
    setDrawerOpen(false)
    setEditingGateway(null)
    showToast(
      isEdit
        ? `${saved.gatewayName} configuration updated (Frontend UI preview).`
        : `${saved.gatewayName} added to configured gateways (Frontend UI preview).`
    )
  }

  const handleToggleEnabled = (id: string) => {
    const target = gateways.find((g) => g.id === id)
    if (!target) return
    const nextState = !target.enabled
    setGateways((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, enabled: nextState, updatedAt: 'Updated just now (UI Preview)' }
          : g
      )
    )
    showToast(
      `${target.gatewayName} visually set to ${nextState ? 'Active' : 'Inactive'}.`,
      nextState ? 'success' : 'info'
    )
  }

  const handleSetDefault = (id: string) => {
    const target = gateways.find((g) => g.id === id)
    if (!target) return
    setGateways((prev) =>
      prev.map((g) => ({
        ...g,
        isDefault: g.id === id,
      }))
    )
    showToast(`${target.gatewayName} set as Default Payment Gateway (UI preview).`)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    const name = deleteTarget.gatewayName
    setGateways((prev) => prev.filter((g) => g.id !== deleteTarget.id))
    setDeleteTarget(null)
    showToast(`${name} removed from preview list.`, 'info')
  }

  const handleQuickEnableRazorpay = () => {
    const rzp = gateways.find((g) => g.provider === 'razorpay')
    if (rzp) {
      setGateways((prev) =>
        prev.map((g) => (g.id === rzp.id ? { ...g, enabled: true, isDefault: true } : { ...g, isDefault: false }))
      )
      showToast('Razorpay visually enabled for Checkout UI Preview.')
    } else {
      handleOpenAdd()
    }
  }

  return (
    <div
      className="space-y-6 max-w-7xl mx-auto pb-12"
      style={{ fontFamily: `var(--font-inter, 'Inter', system-ui, sans-serif)` }}
    >
      {/* ── Breadcrumb & Page Header ────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-2"
          >
            <Link href="/admin" className="hover:text-[#159B83] transition-colors">
              Admin
            </Link>
            <span>/</span>
            <Link href="/admin/settings" className="hover:text-[#159B83] transition-colors">
              Settings
            </Link>
            <span>/</span>
            <span className="text-[#172B45] font-semibold">Payment Gateways</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172B45] tracking-tight">
              Payment Gateway Management
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#F2A900]/15 text-[#9A6700] border border-[#F2A900]/35">
              <ShieldCheck className="w-3 h-3" />
              Frontend UI Preview
            </span>
          </div>
          <p className="text-sm text-[#64748B] mt-1">
            Manage and configure payment providers for Karya Saarthi.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveView(activeView === 'manage' ? 'preview' : 'manage')}
            className="h-10 px-4 rounded-xl border border-[#172B45]/25 bg-white hover:bg-[#F8FAFC] hover:border-[#159B83] text-[#172B45] hover:text-[#159B83] text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
          >
            <Eye className="w-4 h-4" />
            <span>{activeView === 'manage' ? 'Customer Checkout Preview' : 'Back to Gateways'}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenAdd}
            className="h-10 px-5 rounded-xl bg-[#159B83] hover:bg-[#117F6B] text-white text-xs font-bold inline-flex items-center gap-2 shadow-md shadow-[#159B83]/20 hover:shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Payment Gateway</span>
          </button>
        </div>
      </div>

      {/* ── Inline Toast Feedback Banner ────────────────────────── */}
      {toast && (
        <div
          role="status"
          className={`rounded-2xl px-4 py-3 text-xs font-semibold flex items-center justify-between gap-3 border shadow-xs animate-in fade-in slide-in-from-top-1 duration-150 ${
            toast.type === 'success'
              ? 'bg-teal-50 border-[#159B83]/35 text-[#0F766E]'
              : 'bg-[#F8FAFC] border-slate-300 text-[#172B45]'
          }`}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#159B83] shrink-0" />
            <span>{toast.message}</span>
          </span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ── KPI Summary Cards (4 Balanced Enterprise Metric Cards) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Total Payment Gateways */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Total Payment Gateways
            </span>
            <span className="w-9 h-9 rounded-xl bg-[#172B45]/8 text-[#172B45] flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </span>
          </div>
          <p className="text-3xl font-black text-[#172B45] tracking-tight">{totalCount}</p>
          <p className="text-[11.5px] text-[#64748B] mt-1">
            {PAYMENT_PROVIDERS.length} enterprise providers available
          </p>
        </div>

        {/* Card 2: Active Gateways */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Active Gateways
            </span>
            <span className="w-9 h-9 rounded-xl bg-teal-50 border border-[#159B83]/20 text-[#159B83] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <p className="text-3xl font-black text-[#159B83] tracking-tight">{activeCount}</p>
          <p className="text-[11.5px] text-[#64748B] mt-1">
            Enabled in customer checkout preview
          </p>
        </div>

        {/* Card 3: Inactive Gateways */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Inactive Gateways
            </span>
            <span className="w-9 h-9 rounded-xl bg-slate-100 text-[#64748B] flex items-center justify-center">
              <PauseCircle className="w-4 h-4" />
            </span>
          </div>
          <p className="text-3xl font-black text-[#475569] tracking-tight">{inactiveCount}</p>
          <p className="text-[11.5px] text-[#64748B] mt-1">
            Configured drafts awaiting activation
          </p>
        </div>

        {/* Card 4: Test Mode / Live Mode Visual Status */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Environment Status
            </span>
            <span
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                defaultGateway?.environment === 'live'
                  ? 'bg-teal-50 text-[#159B83] border border-[#159B83]/25'
                  : 'bg-[#FFFBEB] text-[#D97706] border border-[#F2A900]/35'
              }`}
            >
              {defaultGateway?.environment === 'live' ? (
                <Radio className="w-4 h-4" />
              ) : (
                <FlaskConical className="w-4 h-4" />
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${
                defaultGateway?.environment === 'live'
                  ? 'bg-teal-50 text-[#159B83] border-[#159B83]/30'
                  : 'bg-[#FFFBEB] text-[#9A6700] border-[#F2A900]/40'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  defaultGateway?.environment === 'live' ? 'bg-[#159B83] animate-pulse' : 'bg-[#F2A900]'
                }`}
              />
              {primaryModeLabel}
            </span>
          </div>
          <p className="text-[11.5px] text-[#64748B] mt-2">
            Default: <strong className="text-[#172B45]">{defaultGateway?.gatewayName || 'None'}</strong>
          </p>
        </div>
      </div>

      {/* ── View Switcher Tabs (Gateway Management | Checkout UI Preview) ── */}
      <div className="border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveView('manage')}
          className={`px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-2 ${
            activeView === 'manage'
              ? 'border-[#159B83] text-[#172B45]'
              : 'border-transparent text-[#64748B] hover:text-[#172B45]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-[#159B83]" />
          <span>Configured Gateways ({totalCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveView('preview')}
          className={`px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-2 ${
            activeView === 'preview'
              ? 'border-[#159B83] text-[#172B45]'
              : 'border-transparent text-[#64748B] hover:text-[#172B45]'
          }`}
        >
          <Eye className="w-4 h-4 text-[#286A9B]" />
          <span>Customer Checkout UI Preview</span>
        </button>
      </div>

      {/* ── Main Tab View ────────────────────────────────────────── */}
      {activeView === 'manage' ? (
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
          {/* Search & Filter Toolbar */}
          <div className="p-4 sm:p-5 border-b border-slate-100 bg-[#F8FAFC]/60 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 lg:max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gateways or providers..."
                aria-label="Search payment gateways"
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-xs sm:text-[13px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#159B83]/20 focus:border-[#159B83] transition-all"
              />
            </div>

            {/* Filter Selects */}
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={envFilter}
                onChange={(e) => setEnvFilter(e.target.value as 'all' | GatewayEnvironment)}
                aria-label="Filter by environment"
                className="h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#172B45] focus:outline-none focus:border-[#159B83] cursor-pointer"
              >
                <option value="all">All Environments</option>
                <option value="test">Test Mode</option>
                <option value="live">Live Mode</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
                aria-label="Filter by status"
                className="h-10 px-3.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#172B45] focus:outline-none focus:border-[#159B83] cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Only</option>
                <option value="inactive">Inactive Only</option>
              </select>

              {(searchQuery || envFilter !== 'all' || statusFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setEnvFilter('all')
                    setStatusFilter('all')
                  }}
                  className="h-10 px-3 rounded-xl text-xs font-bold text-[#286A9B] hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Configured Gateways Table */}
          {filteredGateways.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-[#64748B] flex items-center justify-center mx-auto mb-3">
                <CreditCard className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-[#172B45]">No payment gateways matched</p>
              <p className="text-xs text-[#64748B] mt-1 mb-5 max-w-sm mx-auto">
                Adjust your search filters or click &ldquo;Add Payment Gateway&rdquo; to configure Razorpay or another provider.
              </p>
              <button
                type="button"
                onClick={handleOpenAdd}
                className="h-9 px-4 rounded-xl bg-[#159B83] hover:bg-[#117F6B] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Payment Gateway</span>
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    <th className="py-3.5 px-5">Gateway</th>
                    <th className="py-3.5 px-4">Environment</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Default</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredGateways.map((gw) => {
                    const enabledMethodsCount = Object.values(gw.paymentMethods).filter(Boolean).length
                    return (
                      <tr
                        key={gw.id}
                        className="hover:bg-[#F8FAFC]/80 transition-colors"
                      >
                        {/* Gateway Info */}
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-3.5">
                            <ProviderLogo provider={gw.provider} size="md" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-sm text-[#172B45]">
                                  {gw.gatewayName}
                                </span>
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] bg-slate-100 px-2 py-0.5 rounded-md">
                                  {gw.provider}
                                </span>
                              </div>
                              <p className="text-[11.5px] text-[#64748B] mt-0.5 truncate max-w-xs">
                                {gw.displayName} • {enabledMethodsCount} payment method{enabledMethodsCount !== 1 ? 's' : ''}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Environment */}
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                              gw.environment === 'live'
                                ? 'bg-teal-50 text-[#159B83] border-[#159B83]/30'
                                : 'bg-[#FFFBEB] text-[#9A6700] border-[#F2A900]/40'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                gw.environment === 'live' ? 'bg-[#159B83]' : 'bg-[#F2A900]'
                              }`}
                            />
                            {gw.environment === 'live' ? 'Live Mode' : 'Test Mode'}
                          </span>
                        </td>

                        {/* Status */}
                        <td className="py-4 px-4">
                          <div className="inline-flex items-center gap-2.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                                gw.enabled
                                  ? 'bg-emerald-50 text-[#059669] border-emerald-200'
                                  : 'bg-slate-100 text-[#64748B] border-slate-200'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  gw.enabled ? 'bg-[#059669]' : 'bg-slate-400'
                                }`}
                              />
                              {gw.enabled ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                        </td>

                        {/* Default */}
                        <td className="py-4 px-4">
                          {gw.isDefault ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#172B45] text-white shadow-2xs">
                              <Star className="w-3 h-3 text-[#F2A900] fill-[#F2A900]" />
                              Yes
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSetDefault(gw.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-[#64748B] hover:border-[#172B45] hover:text-[#172B45] transition-colors cursor-pointer"
                              title="Set as Default Payment Gateway"
                            >
                              No · Set Default
                            </button>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(gw)}
                              className="h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-[#F8FAFC] hover:border-[#286A9B] text-[#172B45] text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#286A9B]" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleEnabled(gw.id)}
                              className={`h-8 px-3 rounded-lg border text-[11.5px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                gw.enabled
                                  ? 'border-amber-200 bg-[#FFFBEB] hover:bg-amber-100/70 text-[#9A6700]'
                                  : 'border-[#159B83]/35 bg-teal-50 hover:bg-[#159B83] text-[#159B83] hover:text-white'
                              }`}
                            >
                              <Power className="w-3.5 h-3.5" />
                              <span>{gw.enabled ? 'Disable' : 'Enable'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteTarget(gw)}
                              className="h-8 w-8 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-400 hover:text-rose-600 inline-flex items-center justify-center transition-colors cursor-pointer"
                              title="Delete gateway configuration"
                              aria-label={`Delete ${gw.gatewayName}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Table Security Footer Notice */}
          <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#159B83] shrink-0" />
              Frontend UI Preview Only — API keys and live webhook verification will be wired by the backend engineering team.
            </span>
            <span className="font-mono text-slate-500">Karyanex Private Limited</span>
          </div>
        </div>
      ) : (
        <CheckoutPreviewPanel
          gateways={gateways}
          onQuickEnableRazorpay={handleQuickEnableRazorpay}
        />
      )}

      {/* ── Add / Edit Payment Gateway Drawer ───────────────────── */}
      <GatewayConfigDrawer
        isOpen={drawerOpen}
        editingGateway={editingGateway}
        existingGateways={gateways}
        onClose={() => {
          setDrawerOpen(false)
          setEditingGateway(null)
        }}
        onSave={handleSaveGateway}
      />

      {/* ── Delete Confirmation Modal ───────────────────────────── */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172B45]/50 backdrop-blur-[2px] animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete payment gateway"
        >
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6">
            <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#172B45]">
              Delete {deleteTarget.gatewayName}?
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
              This will remove <strong className="text-[#172B45]">{deleteTarget.gatewayName}</strong> ({deleteTarget.displayName}) from the frontend configuration list. You can re-add it anytime from &ldquo;Add Payment Gateway&rdquo;.
            </p>
            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-10 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#172B45] text-xs font-bold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="h-10 px-5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
              >
                Delete Gateway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
