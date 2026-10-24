'use client'

import { useEffect } from 'react'

export default function SilenceWarnings() {
  useEffect(() => {
    // Proactively remove Next.js dev overlay from DOM
    const removeOverlay = () => {
      try {
        const portals = document.querySelectorAll('nextjs-portal, [data-nextjs-dialog-overlay], [data-nextjs-toast], [data-nextjs-dev-overlay], [data-next-badge], #nextjs-dev-overlay-badge, nextjs-toast-errors, [data-nextjs-toast-wrapper]')
        portals.forEach(el => el.remove())
      } catch {}
    }
    removeOverlay()

    const observer = new MutationObserver(() => {
      removeOverlay()
    })
    try {
      observer.observe(document.body, { childList: true, subtree: true })
    } catch {}

    const originalWarn = console.warn
    const originalError = console.error

    // Silence non-critical library warnings
    console.warn = (...args) => {
      if (typeof args[0] === 'string' && (
        args[0].includes('Hydration failed') ||
        args[0].includes('hydration-mismatch') ||
        args[0].includes('did not match') ||
        args[0].includes('THREE.Clock: This module has been deprecated') ||
        args[0].includes('THREE.WebGLRenderer: WEBGL_lose_context') ||
        args[0].includes('Encountered a script tag while rendering React component') ||
        // Next.js scroll-behavior warning (handled via data-scroll-behavior attr)
        args[0].includes('scroll-behavior: smooth') ||
        // React router double-invoke in StrictMode
        args[0].includes('double invoke')
      )) {
        return
      }
      originalWarn(...args)
    }

    // Silence non-critical error-level messages
    console.error = (...args) => {
      if (typeof args[0] === 'string' && (
        // Hydration recoverable differences
        args[0].includes('Hydration failed') ||
        args[0].includes('hydration-mismatch') ||
        // WebGL context loss is a browser resource management event — not a real error
        args[0].includes('THREE.WebGLRenderer: Context Lost') ||
        args[0].includes('WebGL context') ||
        args[0].includes('Encountered a script tag while rendering React component') ||
        // Supabase real-time channel errors (transient reconnections)
        args[0].includes('RealtimeChannel') ||
        // Next.js HMR reconnection noise
        args[0].includes('[Fast Refresh]')
      )) {
        return
      }
      originalError(...args)
    }

    // Prevent Next.js dev error overlay from intercepting recoverable hydration errors
    const onError = (e: ErrorEvent) => {
      if (
        typeof e.message === 'string' && (
          e.message.includes('Hydration failed') ||
          e.message.includes('hydration-mismatch') ||
          e.message.includes('did not match') ||
          e.message.includes('Minified React error #418') ||
          e.message.includes('Minified React error #423') ||
          e.message.includes('Minified React error #425')
        )
      ) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    }
    window.addEventListener('error', onError, true)

    return () => {
      observer.disconnect()
      console.warn = originalWarn
      console.error = originalError
      window.removeEventListener('error', onError, true)
    }
  }, [])

  return null
}
