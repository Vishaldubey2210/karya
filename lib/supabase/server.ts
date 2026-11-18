import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { createNeonClient } from '@/lib/db/neon-adapter'

function createSafeDummyClient() {
  const handler: ProxyHandler<any> = {
    get(target, prop) {
      if (prop === 'then') {
        return (resolve: (val: any) => void) => resolve({ data: [], error: null })
      }
      if (prop === 'auth') {
        return {
          getUser: async () => ({ data: { user: null }, error: null }),
          getSession: async () => ({ data: { session: null }, error: null }),
          onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        }
      }
      return () => new Proxy({}, handler)
    },
  }
  return new Proxy({}, handler)
}

function isPlaceholderValue(val?: string | null): boolean {
  if (!val) return true
  const v = val.trim().toLowerCase()
  return (
    v.length < 10 ||
    v.includes('placeholder') ||
    v.includes('your-project') ||
    v.includes('your_project') ||
    v.includes('your-anon') ||
    v.includes('your-service') ||
    v.includes('example.com')
  )
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY

  if (url && key && !isPlaceholderValue(url) && !isPlaceholderValue(key)) {
    return true
  }
  if (process.env.DATABASE_URL || process.env.POSTGRES_URL) {
    return true
  }
  return false
}

export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 
              process.env.SUPABASE_SECRET_KEY ||
              process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
              process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
              process.env.SUPABASE_PUBLISHABLE_KEY

  // If real Supabase credentials are provided, connect directly to Supabase
  if (url && key && !isPlaceholderValue(url) && !isPlaceholderValue(key)) {
    try {
      const cookieStore = await cookies()

      return createServerClient(url, key, {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            try {
              cookieStore.set({ name, value, ...options })
            } catch {
              // Server Component
            }
          },
          remove(name: string, options: CookieOptions) {
            try {
              cookieStore.set({ name, value: '', ...options })
            } catch {
              // Server Component
            }
          },
        },
      })
    } catch {
      // Fallback
    }
  }

  // Fallback to Neon PostgreSQL if DATABASE_URL is set
  if (process.env.DATABASE_URL || process.env.POSTGRES_URL) {
    return createNeonClient() as any
  }

  return createSafeDummyClient()
}
