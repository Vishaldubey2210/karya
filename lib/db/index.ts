import { neon, Pool, Client } from '@neondatabase/serverless'

const getDatabaseUrl = () => {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
}

// Low-latency serverless SQL tagged template function
export const getSql = () => {
  const url = getDatabaseUrl()
  if (!url) {
    throw new Error('DATABASE_URL is not configured in environment variables')
  }
  return neon(url)
}

// Parameterized query execution helper with value placeholders ($1, $2, etc.)
export async function dbQuery<T = any>(queryString: string, params: any[] = []): Promise<T[]> {
  const url = getDatabaseUrl()
  if (!url) {
    console.warn('DATABASE_URL is missing. Returning empty array.')
    return []
  }
  const sql = neon(url)
  // Neon serverless query with value placeholders: sql.query(queryString, params)
  const result = await (sql as any).query(queryString, params)
  return (result?.rows || result || []) as T[]
}

// Client for transactions or multi-statement commands
export function getDbClient() {
  const url = getDatabaseUrl()
  if (!url) {
    throw new Error('DATABASE_URL is not configured in environment variables')
  }
  return new Client(url)
}

// Singleton Pool for persistent connections
let _pool: Pool | null = null
export function getDbPool() {
  if (!_pool) {
    const url = getDatabaseUrl()
    if (!url) {
      throw new Error('DATABASE_URL is not configured in environment variables')
    }
    _pool = new Pool({ connectionString: url })
  }
  return _pool
}
