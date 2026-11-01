/**
 * Database admin client for API routes.
 * Uses native Neon PostgreSQL client when DATABASE_URL is set,
 * or falls back to Supabase client / dummy client.
 *
 * KEY DIFFERENCE from lib/supabase/server.ts:
 * - Uses SERVICE_ROLE_KEY (bypasses RLS) - for server-side only
 * - Does NOT use cookies() - safe for API routes and background tasks
 * - Singleton pattern: reuses the same client across requests in the same
 *   serverless function instance (avoids creating a new TCP connection per request)
 *
 * USAGE: import { supabaseAdmin } from '@/lib/supabase/admin'
 * DO NOT use this on the client side - SERVICE_ROLE_KEY must never be exposed.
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

  if (process.env.DATABASE_URL || process.env.POSTGRES_URL) {
    _client = createNeonClient()
    return _client
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key || url.includes('placeholder')) {
    return createSafeDummyClient() as any
  }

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
    return createSafeDummyClient() as any
  }
}

// Convenience re-export - matches the createClient() call pattern in existing routes
export const supabaseAdmin = getSupabaseAdmin()
