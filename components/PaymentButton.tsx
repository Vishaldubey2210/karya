'use client'

import { useState } from 'react'
import { useRazorpay } from '@/hooks/useRazorpay'

interface PaymentButtonProps {
  amount: number
  label?: string
  invoiceId?: number
  serviceId?: number
  description?: string
  customerName?: string
  customerEmail?: string
  customerPhone?: string
  className?: string
  style?: React.CSSProperties
  disabled?: boolean
  onSuccess?: (paymentId: string) => void
  onFailure?: (error: string) => void
}

export default function PaymentButton({
  amount,
  label,
  invoiceId,
  serviceId,
  description,
  customerName,
  customerEmail,
  customerPhone,
  className,
  style,
  disabled = false,
  onSuccess,
  onFailure,
}: PaymentButtonProps) {
  const { initiatePayment, loading, error, setError } = useRazorpay()
  const [paid, setPaid] = useState(false)
  const [paymentId, setPaymentId] = useState<string | null>(null)

  const handlePay = () => {
    setError(null)
    initiatePayment({
      amount,
      invoiceId,
      serviceId,
      description,
      customerName,
      customerEmail,
      customerPhone,
      onSuccess: (pId) => {
        setPaid(true)
        setPaymentId(pId)
        onSuccess?.(pId)
      },
      onFailure: (err) => {
        console.error('[PaymentButton] Payment failed:', err)
        onFailure?.(err)
      },
    })
  }

  if (paid) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-semibold shadow-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Paid Successfully {paymentId ? `(#${paymentId.slice(-8)})` : ''}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handlePay}
        disabled={loading || amount <= 0 || disabled}
        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white text-xs sm:text-sm cursor-pointer shadow-md hover:shadow-lg hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className || ''}`}
        style={
          style || {
            backgroundColor: '#0E9E83',
          }
        }
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <svg
              className="w-4 h-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
            <span>{label || `Pay ₹${amount.toLocaleString('en-IN')}`}</span>
          </>
        )}
      </button>

      {error && (
        <p className="text-[11px] font-medium text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200 max-w-xs break-words">
          ⚠️ {error}
        </p>
      )}
    </div>
  )
}
