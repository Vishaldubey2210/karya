/**
 * Database admin client for API routes.
 * Connects directly to Supabase when real credentials are provided,
 * or falls back to Neon PostgreSQL / dummy client.
 */

import { createClient } from '@supabase/supabase-js'
import { createNeonClient } from '@/lib/db/neon-adapter'

function createSafeDummyClient() {
  const handler: ProxyHandler<any> = {
    get(target, prop) {
      if (prop === 'then') {
        return (resolve: (val: any) => void) => resolve({ data: [], error: null })
      }
      if (prop === 'auth') {
        return {
          admin: {
            getUserById: async () => ({ data: { user: null }, error: null }),
            listUsers: async () => ({ data: { users: [] }, error: null }),
          },
          getUser: async () => ({ data: { user: null }, error: null }),
          getSession: async () => ({ data: { session: null }, error: null }),
        }
      }
      return () => new Proxy({}, handler)
    },
  }
  return new Proxy({}, handler)
}

let _client: any = null

export function getSupabaseAdmin() {
  if (_client) return _client

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 
              process.env.SUPABASE_SECRET_KEY ||
              process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
              process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
              process.env.SUPABASE_PUBLISHABLE_KEY

  // If real Supabase credentials are provided, connect directly to Supabase
  if (url && key && !url.includes('placeholder')) {
    try {
      _client = createClient(url, key, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
        global: {
          headers: { 'x-client-info': 'karyasaarthi-server' },
        },
      })
      return _client
    } catch {
      // Fallback
    }
  }

  // Fallback to Neon PostgreSQL if DATABASE_URL is set
  if (process.env.DATABASE_URL || process.env.POSTGRES_URL) {
    _client = createNeonClient()
    return _client
  }

  return createSafeDummyClient() as any
}

// Convenience re-export - matches the createClient() call pattern in existing routes
export const supabaseAdmin = getSupabaseAdmin()
