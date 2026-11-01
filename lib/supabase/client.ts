import { createBrowserClient } from '@supabase/ssr'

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

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
              process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
              process.env.SUPABASE_PUBLISHABLE_KEY

  if (!url || !key || url.includes('placeholder')) {
    return createSafeDummyClient()
  }

  try {
    return createBrowserClient(url, key)
  } catch {
    return createSafeDummyClient()
  }
}
