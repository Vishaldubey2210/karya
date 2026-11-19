'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PaymentButton from '@/components/PaymentButton'
import { ShieldCheck, CheckCircle2, AlertCircle, CreditCard, Lock, Sparkles, Receipt, ArrowRight } from 'lucide-react'

export default function PayPage() {
  const [amount, setAmount] = useState<number>(500)
  const [customAmount, setCustomAmount] = useState<string>('500')
  const [description, setDescription] = useState('Service & Consulting Advance')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [invoiceId, setInvoiceId] = useState('')
  const [agreedToPolicies, setAgreedToPolicies] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null)

  const presetAmounts = [100, 500, 1500, 5000, 10000]

  const handleAmountChange = (val: number) => {
    setAmount(val)
    setCustomAmount(String(val))
  }

  const handleCustomInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '')
    setCustomAmount(val)
    setAmount(Number(val) || 0)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0E9E83]/10 text-[#0E9E83] text-xs font-bold tracking-wide uppercase mb-3">
            <ShieldCheck className="w-4 h-4" />
            100% Encrypted & PCI-DSS Level 1 Secure
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight">
            Karya Saarthi Secure Checkout
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Pay securely for services, project milestones, retainers, and official invoices via Razorpay Gateway.
          </p>
        </div>

        {/* Test Mode Notification */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3 shadow-xs">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold flex items-center gap-2">
              <span>Razorpay Test Mode Active:</span>
              <span className="font-mono bg-amber-100 px-2 py-0.5 rounded text-amber-800 text-xs">rzp_test_U1EqODXn1dpYZg</span>
            </p>
            <p className="text-amber-800/90 text-xs mt-1.5 leading-relaxed">
              <strong>Notice on QR Scanning:</strong> In Test Mode, the QR code is a mock sandbox handle (<code className="font-mono font-bold bg-amber-100/80 px-1 py-0.5 rounded">random@razorpay</code>). Real banking apps (PhonePe, Google Pay, Paytm) reject scanning test QR codes because real money cannot be sent to sandbox. To test successfully, use <strong>Cards</strong> (Test Card: <code className="font-mono font-bold">4111 1111 1111 1111</code>) or <strong>Netbanking</strong> in the popup!
            </p>
          </div>
        </div>

        {/* Checkout Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left / Input Column */}
          <div className="p-6 sm:p-8 md:col-span-7 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#0E9E83]" />
                Payment Details
              </h2>

              {/* Amount Selection */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select or Enter Amount (INR)
                </label>
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleAmountChange(preset)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                        amount === preset
                          ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      ₹{preset >= 1000 ? `${preset / 1000}k` : preset}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-base">
                    ₹
                  </span>
                  <input
                    type="text"
                    value={customAmount}
                    onChange={handleCustomInput}
                    placeholder="Enter amount"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-lg font-bold text-[#0B2545] focus:outline-hidden focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Purpose / Description */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Payment Purpose / Reference
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Website Development Milestone 1"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent transition-all"
                />
              </div>

              {/* Optional Invoice ID */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                  <span>Linked Invoice # (Optional)</span>
                  <span className="text-[10px] text-slate-400 font-normal">If paying for an invoice</span>
                </label>
                <div className="relative">
                  <Receipt className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={invoiceId}
                    onChange={(e) => setInvoiceId(e.target.value)}
                    placeholder="e.g. 1042"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-[#0E9E83] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Contact Information (For Receipt)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#0E9E83] focus:outline-hidden"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#0E9E83] focus:outline-hidden"
                  />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="WhatsApp / Phone Number"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-[#0E9E83] focus:outline-hidden"
                />
              </div>
            </div>

            {/* Security notice */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-500 text-xs">
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span>Payments are processed via 256-bit encrypted Razorpay Checkout.</span>
            </div>
          </div>

          {/* Right / Summary Column */}
          <div className="p-6 sm:p-8 md:col-span-5 bg-slate-50 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Processing Fee</span>
                  <span className="font-semibold text-emerald-600">FREE (Waived)</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>GST (Tax)</span>
                  <span className="font-semibold text-slate-800">Included</span>
                </div>
                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-base font-bold text-[#0B2545]">Total Payable</span>
                  <span className="text-2xl font-black text-[#0E9E83]">
                    ₹{amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Supported payment channels */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 mb-6">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-2">
                  Accepted Payment Methods:
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                  <span className="px-2 py-1 bg-slate-100 rounded-md">UPI (GPay, PhonePe, Paytm)</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-md">Debit / Credit Cards</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-md">Net Banking</span>
                  <span className="px-2 py-1 bg-slate-100 rounded-md">EMI / Wallets</span>
                </div>
              </div>

              {/* Success Result Box */}
              {paymentSuccess && (
                <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                  <p className="font-bold flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Payment Verified Successfully!
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-emerald-700">
                    Payment ID: {paymentSuccess}
                  </p>
                </div>
              )}
            </div>

            {/* Mandatory Policy Agreement Checkbox & Action Button */}
            <div className="space-y-3">
              <label
                htmlFor="checkout-policy-agree"
                className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs leading-relaxed cursor-pointer transition-colors ${
                  agreedToPolicies
                    ? 'bg-emerald-50/70 border-emerald-300 text-slate-800'
                    : 'bg-white border-slate-200 hover:border-[#0E9E83]/60 text-slate-700'
                }`}
              >
                <input
                  id="checkout-policy-agree"
                  type="checkbox"
                  checked={agreedToPolicies}
                  onChange={(e) => setAgreedToPolicies(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0E9E83] focus:ring-[#0E9E83] cursor-pointer shrink-0 accent-[#0E9E83]"
                />
                <span>
                  I have read and agree to the{' '}
                  <Link
                    href="/terms"
                    target="_blank"
                    className="font-bold text-[#0B2545] hover:text-[#0E9E83] underline underline-offset-2"
                  >
                    Terms of Service
                  </Link>
                  ,{' '}
                  <Link
                    href="/refund-policy"
                    target="_blank"
                    className="font-bold text-[#0B2545] hover:text-[#0E9E83] underline underline-offset-2"
                  >
                    Refund Policy
                  </Link>
                  , and{' '}
                  <Link
                    href="/privacy"
                    target="_blank"
                    className="font-bold text-[#0B2545] hover:text-[#0E9E83] underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .{' '}
                  <Link
                    href="/guidelines"
                    target="_blank"
                    className="font-semibold text-[#0E9E83] hover:underline"
                  >
                    (View Official Guidelines)
                  </Link>
                </span>
              </label>

              <PaymentButton
                amount={amount}
                label={`Pay Securely ₹${amount.toLocaleString('en-IN')}`}
                invoiceId={invoiceId ? Number(invoiceId) : undefined}
                description={description}
                customerName={name}
                customerEmail={email}
                customerPhone={phone}
                disabled={!agreedToPolicies}
                className="w-full !py-3.5 !text-base"
                style={{
                  backgroundColor: '#0E9E83',
                }}
                onSuccess={(pId) => {
                  setPaymentSuccess(pId)
                }}
              />
              {!agreedToPolicies && (
                <p className="text-center text-[11px] font-medium text-amber-700">
                  Please tick the agreement checkbox above to enable secure payment.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Testing Guide Section */}
        <div className="mt-12 p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-base font-bold text-[#0B2545] mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0E9E83]" />
            Quick Test Mode Guide for Developers & QA:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 mt-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-[#0B2545] mb-1">1. Netbanking (Easiest & Fastest):</p>
              <p>Popup mein <strong>Netbanking</strong> par click karein, SBI/HDFC choose karein aur mock screen par <strong>"Success"</strong> dabayein.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-[#0B2545] mb-1">2. Test Card:</p>
              <p>Card Number: <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-emerald-700 font-bold">4111 1111 1111 1111</span></p>
              <p className="mt-1 text-slate-500">Expiry: Koi bhi aage ki date, CVV: 123, OTP: 123456.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="font-bold text-[#0B2545] mb-1">3. Live Mode QR Code:</p>
              <p>Real PhonePe / GPay scanner <strong>Live Mode (`rzp_live_...`)</strong> me kaam karta hai. Test Mode me bank NPCI dummy handle ko block karta hai.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
