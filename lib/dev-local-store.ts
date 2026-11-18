import fs from 'fs'
import os from 'os'
import path from 'path'
import { isDatabaseConfigured } from '@/lib/supabase/server'

export interface DevUser {
  id: number
  fullname: string
  email: string
  phone: string
  password: string
  role: string
  user_type: string | null
  department: string | null
  pillar_role: string | null
  is_approved: boolean
  status: string
  avatar_url: string | null
  created_at: string
}

interface DevOtp {
  email: string
  otp_hash: string
  purpose: string
  used: boolean
  attempts: number
  expires_at: string
  created_at: string
}

export interface DevProject {
  id: number
  user_id: number
  service_type: string
  description: string
  budget: number | null
  status: string
  progress: number
  created_at: string
  vendor: { id: number; fullname: string; email?: string } | null
}

interface DevStoreData {
  nextUserId: number
  nextProjectId: number
  users: DevUser[]
  otps: DevOtp[]
  projects: DevProject[]
}

const STORE_PATH = path.join(os.tmpdir(), 'karyasaarthi-local-dev-store.json')

/**
 * Strictly enabled ONLY during local development (`NODE_ENV !== 'production'`)
 * when real Supabase/Neon credentials are not configured in `.env.local`.
 * Always returns false in production deployments.
 */
export function isLocalDevStoreEnabled(): boolean {
  return process.env.NODE_ENV !== 'production' && !isDatabaseConfigured()
}

function readStore(): DevStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'))
      return {
        nextUserId: parsed.nextUserId || 1,
        nextProjectId: parsed.nextProjectId || 1,
        users: Array.isArray(parsed.users) ? parsed.users : [],
        otps: Array.isArray(parsed.otps) ? parsed.otps : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      }
    }
  } catch {
    // Re-initialize cleanly if corrupted
  }
  return { nextUserId: 1, nextProjectId: 1, users: [], otps: [], projects: [] }
}

function writeStore(data: DevStoreData): void {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8')
}

export function devFindUserByEmail(email: string): DevUser | null {
  const norm = email.trim().toLowerCase()
  return readStore().users.find((u) => u.email.toLowerCase() === norm) || null
}

export function devFindUserById(id: number): DevUser | null {
  return readStore().users.find((u) => u.id === id) || null
}

export function devCreateUser(input: {
  fullname: string
  email: string
  phone: string
  password: string
  role: string
  user_type: string | null
  is_approved: boolean
}): DevUser {
  const store = readStore()
  const user: DevUser = {
    id: store.nextUserId++,
    fullname: input.fullname,
    email: input.email.trim().toLowerCase(),
    phone: input.phone,
    password: input.password,
    role: input.role,
    user_type: input.user_type,
    department: null,
    pillar_role: null,
    is_approved: input.is_approved,
    status: 'active',
    avatar_url: null,
    created_at: new Date().toISOString(),
  }
  store.users.push(user)
  writeStore(store)
  return user
}

export function devSaveOtp(email: string, otpHash: string, purpose: string): void {
  const store = readStore()
  const norm = email.trim().toLowerCase()
  for (const r of store.otps) {
    if (r.email === norm && r.purpose === purpose && !r.used) {
      r.used = true
    }
  }
  store.otps.push({
    email: norm,
    otp_hash: otpHash,
    purpose,
    used: false,
    attempts: 0,
    expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
  })
  writeStore(store)
}

export function devGetLatestOtp(email: string, purpose: string): DevOtp | null {
  const store = readStore()
  const norm = email.trim().toLowerCase()
  const matching = store.otps.filter((r) => r.email === norm && r.purpose === purpose && !r.used)
  return matching.length > 0 ? matching[matching.length - 1] : null
}

export function devMarkOtpUsed(email: string, purpose: string): void {
  const store = readStore()
  const norm = email.trim().toLowerCase()
  for (const r of store.otps) {
    if (r.email === norm && r.purpose === purpose && !r.used) {
      r.used = true
    }
  }
  writeStore(store)
}

export function devGetProjects(userId: number, role: string): DevProject[] {
  const store = readStore()
  if (role === 'customer') {
    return store.projects.filter((p) => p.user_id === userId).reverse()
  }
  return [...store.projects].reverse()
}

export function devCreateProject(input: {
  user_id: number
  service_type: string
  description: string
  budget: number | null
}): DevProject {
  const store = readStore()
  const project: DevProject = {
    id: store.nextProjectId++,
    user_id: input.user_id,
    service_type: input.service_type,
    description: input.description,
    budget: input.budget,
    status: 'pending',
    progress: 15,
    created_at: new Date().toISOString(),
    vendor: null,
  }
  store.projects.push(project)
  writeStore(store)
  return project
}
