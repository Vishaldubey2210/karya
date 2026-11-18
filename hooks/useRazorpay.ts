'use client'

import { useCallback, useState } from 'react'

export interface RazorpayOptions {
  amount: number
  currency?: string
  invoiceId?: number
  serviceId?: number
  description?: string
  customerName?: string
  customerEmail?: string
  customerPhone?: string
  onSuccess?: (paymentId: string, orderId: string) => void
  onFailure?: (error: string) => void
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open(): void
      on(event: string, callback: (response: any) => void): void
    }
  }
}

/**
 * Step 7: Load official Razorpay Checkout SDK Script
 */
function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false)
    if (window.Razorpay) return resolve(true)

    // Check if script is already present in document
    const existingScript = document.querySelector('script[src*="checkout.razorpay.com"]')
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(true))
      existingScript.addEventListener('error', () => resolve(false))
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export function useRazorpay() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const initiatePayment = useCallback(async (options: RazorpayOptions) => {
    setLoading(true)
    setError(null)

    try {
      // 1. Ensure Razorpay Checkout script is loaded
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        throw new Error('Failed to load Razorpay Checkout SDK. Please check your network connection.')
      }

      // 2. Step 5: Server-side order creation
      const res = await fetch('/api/payments/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: options.amount,
          currency: options.currency || 'INR',
          invoice_id: options.invoiceId,
          service_id: options.serviceId,
          description: options.description,
          customer_name: options.customerName,
          customer_email: options.customerEmail,
          customer_phone: options.customerPhone,
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to initiate Razorpay order.')
      }

      const keyId = data.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID

      // 3. Step 8 & 9: Open standard Razorpay Checkout popup
      const rzp = new window.Razorpay({
        key: keyId,
        amount: data.amount,
        currency: data.currency || 'INR',
        order_id: data.orderId,
        name: 'Karya Saarthi',
        description: options.description || 'Project & Service Payment',
        image: '/images/karyasaarthi.png',
        prefill: {
          name: options.customerName || data.prefill?.name || '',
          email: options.customerEmail || data.prefill?.email || '',
          contact: options.customerPhone || data.prefill?.contact || '',
        },
        theme: {
          color: '#0E9E83', // Karya Saarthi Brand Teal
        },
        modal: {
          ondismiss: function () {
            setLoading(false)
          },
          backdropclose: false,
          escape: true,
        },
        // 4. Step 10 & 11: Payment success & HMAC-SHA256 signature verification
        handler: async function (response: {
          razorpay_payment_id: string
          razorpay_order_id: string
          razorpay_signature: string
        }) {
          try {
            setLoading(true)
            const verifyRes = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                invoice_id: options.invoiceId,
                service_id: options.serviceId,
              }),
            })

            const verifyData = await verifyRes.json()

            if (!verifyRes.ok || !verifyData.isAuthentic) {
              throw new Error(verifyData.error || 'Payment signature verification failed on the server.')
            }

            setLoading(false)
            options.onSuccess?.(response.razorpay_payment_id, response.razorpay_order_id)
          } catch (verifyErr: any) {
            setLoading(false)
            const errMsg = verifyErr.message || 'Payment verification failed'
            setError(errMsg)
            options.onFailure?.(errMsg)
          }
        },
      })

      // Error handler on the instance
      rzp.on('payment.failed', function (resp: any) {
        setLoading(false)
        const reason = resp?.error?.description || 'Payment was unsuccessful or cancelled.'
        setError(reason)
        options.onFailure?.(reason)
      })

      rzp.open()
    } catch (err: any) {
      setLoading(false)
      const msg = err instanceof Error ? err.message : 'Unable to complete transaction.'
      setError(msg)
      options.onFailure?.(msg)
    }
  }, [])

  return { initiatePayment, loading, error, setError }
}
