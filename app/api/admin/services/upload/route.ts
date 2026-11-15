import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth/middleware'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { promises as fs } from 'fs'
import path from 'path'

function getStorageClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  return createSupabaseClient(url, key)
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()
    if (!user || !['super_admin', 'admin', 'staff'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized: Admin access required' }, { status: 403 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Max 10MB for service cards
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Maximum size is 10MB' }, { status: 400 })
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/svg+xml',
      'image/avif',
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only image files are allowed (JPEG, PNG, WebP, GIF, SVG, AVIF)' },
        { status: 400 }
      )
    }

    const ext = file.name.split('.').pop() || 'jpg'
    const safeName = `service_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // 1. Try Supabase Storage first if configured
    const supabase = getStorageClient()
    if (supabase) {
      try {
        const { data, error } = await supabase.storage
          .from('chat-attachments')
          .upload(`services/${safeName}`, arrayBuffer, {
            contentType: file.type,
            upsert: true,
          })

        if (!error && data?.path) {
          const { data: urlData } = supabase.storage.from('chat-attachments').getPublicUrl(data.path)
          if (urlData?.publicUrl) {
            return NextResponse.json({ url: urlData.publicUrl, storage: 'supabase' })
          }
        }
      } catch (err) {
        console.warn('Supabase storage upload skipped or failed, using local storage fallback:', err)
      }
    }

    // 2. Local filesystem storage fallback (saved to /public/uploads/services/)
    try {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'services')
      await fs.mkdir(uploadDir, { recursive: true })
      const filePath = path.join(uploadDir, safeName)
      await fs.writeFile(filePath, buffer)

      const localUrl = `/uploads/services/${safeName}`
      return NextResponse.json({ url: localUrl, storage: 'local' })
    } catch (fsErr) {
      // 3. In memory Base64 data URL fallback if filesystem is read-only (e.g. serverless)
      const base64 = buffer.toString('base64')
      const dataUri = `data:${file.type};base64,${base64}`
      return NextResponse.json({ url: dataUri, storage: 'inline' })
    }
  } catch (error) {
    console.error('Service image upload error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Upload failed' },
      { status: 500 }
    )
  }
}
