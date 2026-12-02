'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { SESSION_INACTIVITY_LIMIT_MS } from '@/lib/auth/jwt'

const ACTIVITY_EVENTS: Array<keyof WindowEventMap> = [
  'mousemove',
  'mousedown',
  'keydown',
  'scroll',
  'touchstart',
  'click',
]
const CHECK_INTERVAL_MS = 30_000
const HEARTBEAT_INTERVAL_MS = 30_000

type ActivityResponse = { lastActivity: number }

export default function SessionInactivityGuard() {
  const pathname = usePathname()

  useEffect(() => {
    let active = false
    let lastActivity = 0
    let lastHeartbeat = 0
    let lastStorageWrite = 0
    let heartbeatPending = false
    let disposed = false
    let interval: ReturnType<typeof setInterval> | undefined

    const endSession = async () => {
      if (!active || disposed) return
      active = false
      localStorage.clear()
      sessionStorage.clear()
      localStorage.setItem('ks_auth_state', 'logged_out')

      try {
        const response = await fetch('/api/auth/logout', { method: 'POST' })
        if (!response.ok) console.error('Session expiration logout failed:', response.status)
      } catch (error) {
        console.error('Session expiration logout failed:', error)
      }

      window.dispatchEvent(new Event('ks:session-ended'))
      window.location.replace('/login?reason=session_expired')
    }

    const sendHeartbeat = async () => {
      if (!active || heartbeatPending || lastActivity <= lastHeartbeat) return
      heartbeatPending = true
      try {
        const response = await fetch('/api/auth/activity', { method: 'POST' })
        if (response.status === 401) {
          await endSession()
          return
        }
        if (!response.ok) {
          console.error('Session activity update failed:', response.status)
          return
        }
        const data = await response.json() as ActivityResponse
        lastHeartbeat = data.lastActivity
      } catch (error) {
        console.error('Session activity update failed:', error)
      } finally {
        heartbeatPending = false
      }
    }

    const handleActivity = () => {
      if (!active) return
      const now = Date.now()
      lastActivity = now
      if (now - lastStorageWrite >= 1000) {
        localStorage.setItem('ks_last_activity', String(now))
        lastStorageWrite = now
      }
      if (now - lastHeartbeat >= HEARTBEAT_INTERVAL_MS) void sendHeartbeat()
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'ks_auth_state' && event.newValue !== 'authenticated') {
        active = false
        if (interval) clearInterval(interval)
        return
      }
      if (event.key === 'ks_last_activity' && event.newValue) {
        const timestamp = Number(event.newValue)
        if (Number.isFinite(timestamp) && timestamp <= Date.now() + 60_000) {
          lastActivity = Math.max(lastActivity, timestamp)
        }
      }
    }

    const startSession = async () => {
      try {
        const response = await fetch('/api/auth/activity', { cache: 'no-store' })
        if (disposed) return
        if (response.status === 401) {
          const previouslyAuthenticated = localStorage.getItem('ks_auth_state') === 'authenticated'
          localStorage.removeItem('ks_last_activity')
          if (previouslyAuthenticated) {
            active = true
            await endSession()
          }
          return
        }
        if (!response.ok) {
          console.error('Session activity check failed:', response.status)
          return
        }

        const data = await response.json() as ActivityResponse
        const storedTimestamp = Number(localStorage.getItem('ks_last_activity'))
        const latestActivity = Number.isFinite(storedTimestamp) && storedTimestamp <= Date.now() + 60_000
          ? Math.max(data.lastActivity, storedTimestamp)
          : data.lastActivity

        if (!Number.isFinite(latestActivity) || Date.now() - latestActivity >= SESSION_INACTIVITY_LIMIT_MS) {
          active = true
          await endSession()
          return
        }

        active = true
        lastActivity = latestActivity
        lastHeartbeat = data.lastActivity
        localStorage.setItem('ks_auth_state', 'authenticated')
        localStorage.setItem('ks_last_activity', String(latestActivity))

        ACTIVITY_EVENTS.forEach(event => window.addEventListener(event, handleActivity, { passive: true }))
        interval = setInterval(() => {
          if (Date.now() - lastActivity >= SESSION_INACTIVITY_LIMIT_MS) {
            void endSession()
            return
          }
          if (Date.now() - lastHeartbeat >= HEARTBEAT_INTERVAL_MS) void sendHeartbeat()
        }, CHECK_INTERVAL_MS)
      } catch (error) {
        console.error('Session activity check failed:', error)
      }
    }

    const handleAuthStateChange = (event: StorageEvent) => {
      if (event.key === 'ks_auth_state' && event.newValue === 'authenticated' && !active) {
        void startSession()
      }
    }

    window.addEventListener('storage', handleStorage)
    window.addEventListener('storage', handleAuthStateChange)
    void startSession()

    return () => {
      disposed = true
      if (interval) clearInterval(interval)
      ACTIVITY_EVENTS.forEach(event => window.removeEventListener(event, handleActivity))
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('storage', handleAuthStateChange)
    }
  }, [pathname])

  return null
}
