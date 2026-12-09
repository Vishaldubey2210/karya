'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Suspense, useEffect, useState, useCallback, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import DirectChatPanel from '@/components/admin/DirectChatPanel'
import { fetchWithAuth } from '@/lib/auth/fetchWithAuth'
import PaymentButton from '@/components/PaymentButton'
import ProjectGroupChat from '@/components/ProjectGroupChat'
import { UiIcon } from '@/components/UiIcon'

interface UserData { id: number; fullname: string; email: string; phone?: string | null; role: string; department: string | null; is_approved: boolean; user_type: string; client_number?: string; wallet_balance?: number }
interface Project { id: number; service_type: string; description: string; status: string; progress: number; budget: number | null; created_at: string; vendor: { id: number; fullname: string; avatar_url?: string } | null }
interface Message { id: number; content: string; attachment_url: string | null; file_type: string | null; created_at: string; sender: { id: number; fullname: string; role: string } | null }
interface Notification { id: number; type: string; title: string; message: string; project_id: number | null; is_read: boolean; created_at: string }
interface Notification { id: number; type: string; title: string; message: string; project_id: number | null; is_read: boolean; created_at: string }
interface Invoice { id: number; invoice_number: string; total: number; status: string; due_date: string | null; created_at: string; project: { service_type: string } | null }
interface Task { id: number; title: string; assignee: string | null; deadline: string | null; priority: 'low' | 'medium' | 'high'; status: 'todo' | 'in_progress' | 'review' | 'done'; created_at: string }

const VIDEO_FILE_TYPES = ['video/mp4', 'video/webm', 'video/quicktime']

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const uploadFileWithProgress = (file: File, onProgress: (progress: number) => void): Promise<{ url?: string; file_type?: string }> => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    const fd = new FormData()
    fd.append('file', file)

    xhr.open('POST', '/api/upload', true)

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentage = Math.round((event.loaded / event.total) * 100)
        onProgress(percentage)
      }
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText))
        } catch {
          reject(new Error('Failed to parse response'))
        }
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`))
      }
    }

    xhr.onerror = () => reject(new Error('Network error'))
    xhr.send(fd)
  })
}

function DashboardLoading() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-canvas)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      {[0,1,2].map(i => <div key={i} className="skeleton" style={{ width: 8, height: 8, borderRadius: '50%', animationDelay: `${i*200}ms` }} />)}
    </div>
  )
}
export default function DashboardWrapper() { return <Suspense fallback={<DashboardLoading />}><DashboardPage /></Suspense> }

const trackingSteps = [
  { label: 'Request', key: 'pending', icon: 'file' },
  { label: 'Assigned', key: 'assigned', icon: 'briefcase' },
  { label: 'Progress', key: 'in_progress', icon: 'refresh' },
  { label: 'Review', key: 'review', icon: 'search' },
  { label: 'Delivered', key: 'delivered', icon: 'archive' },
  { label: 'Completed', key: 'completed', icon: 'check-circle' },
]
const SERVICE_TYPES = ['Thesis Writing','Project Report','Research Paper','Presentation','Resume Building','Business Plan','Website Development','Data Analysis','Other']

// Star Rating Component
function StarRating({ value, onChange, readOnly = false }: { value: number; onChange?: (v: number) => void; readOnly?: boolean }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button key={star} type="button" disabled={readOnly}
          onMouseEnter={() => !readOnly && setHover(star)}
          onMouseLeave={() => !readOnly && setHover(0)}
          onClick={() => onChange?.(star)}
          className={`text-2xl transition-transform ${!readOnly ? 'cursor-pointer hover:scale-125' : ''}`}>
          <span className={`${(hover || value) >= star ? 'opacity-100' : 'opacity-25'}`}><UiIcon name="star" className="w-4 h-4 inline-block shrink-0" /></span>
        </button>
      ))}
    </div>
  )
}

function DashboardPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState<Project[]>([])
  const [showNewProject, setShowNewProject] = useState(false)
  const [saving, setSaving] = useState(false)
  const [chatProject, setChatProject] = useState<number | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [newMsg, setNewMsg] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadSummary, setUploadSummary] = useState('')
  const [deletingMsg, setDeletingMsg] = useState<number | null>(null)
  const [chatLoading, setChatLoading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [filter, setFilter] = useState<'all'|'active'|'completed'|'pending'>('all')
  const [ratingProject, setRatingProject] = useState<Project | null>(null)
  const [ratingValue, setRatingValue] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [ratingSubmitting, setRatingSubmitting] = useState(false)
  const [ratedProjects, setRatedProjects] = useState<Set<number>>(new Set())
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showNotifs, setShowNotifs] = useState(false)
  const [vendorRatings, setVendorRatings] = useState<Record<number, { avg: number; total: number }>>({})
  const isPending = searchParams.get('pending') === '1'
  const isWelcome = searchParams.get('welcome') === '1'
  const [copiedClientId, setCopiedClientId] = useState(false)
  const [selectedTrackId, setSelectedTrackId] = useState<number | null>(null)
  const [form, setForm] = useState({ service_type: '', description: '', budget: '' })
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [invoicesLoaded, setInvoicesLoaded] = useState(false)
  const [pendingFiles, setPendingFiles] = useState<{ file: File; id: string; progress: number; status: 'pending' | 'uploading' | 'completed' | 'failed' }[]>([])
  const [showDMPanel, setShowDMPanel] = useState(false)
  const [walletSummary, setWalletSummary] = useState<{ activeBalance: number; expiringSoonCreditsCount: number } | null>(null)

  const fetchProjects = useCallback(async () => {
    const res = await fetch('/api/projects')
    if (res.ok) { const data = await res.json(); setProjects(data.projects || []) }
  }, [])

  const fetchNotifications = useCallback(async () => {
    const res = await fetchWithAuth('/api/notifications')
    if (res.ok) { const data = await res.json(); setNotifications(data.notifications || []); setUnreadCount(data.unread || 0) }
  }, [])

  const fetchInvoices = useCallback(async () => {
    try {
      const res = await fetch('/api/invoices/my')
      if (res.ok) { const d = await res.json(); setInvoices(d.invoices || []); setInvoicesLoaded(true) }
    } catch {}
  }, [])

  useEffect(() => {
    const fetchUser = async () => {
      try {
        let res = await fetch('/api/auth/me')
        if (res.status === 401) { const r = await fetch('/api/auth/refresh', { method: 'POST' }); if (r.ok) res = await fetch('/api/auth/me') }
        if (!res.ok) { router.push('/login'); return }
        const data = await res.json()
        if ((data.role === 'super_admin' || (data.role === 'admin' && data.is_approved)) && !isPending) { router.push('/admin'); return }
        if (data.role === 'vendor') { router.push('/vendor'); return }
        setUser(data)
        fetchProjects()
        fetchNotifications()
        fetchInvoices()
        fetch(`/api/wallet?userId=${data.id || '1'}`)
          .then((r) => r.json())
          .then((w) => {
            if (w.success && w.summary) setWalletSummary(w.summary)
          })
          .catch(() => {})
      } catch { router.push('/login') }
      finally { setLoading(false) }
    }
    fetchUser()
  }, [router, isPending, fetchProjects, fetchNotifications, fetchInvoices])

  // Poll notifications every 15s
  useEffect(() => { const i = setInterval(fetchNotifications, 15000); return () => clearInterval(i) }, [fetchNotifications])

  // Check which projects are already rated
  useEffect(() => {
    const completedWithVendor = projects.filter(p => p.status === 'completed' && p.vendor)
    completedWithVendor.forEach(async p => {
      const res = await fetch(`/api/ratings?projectId=${p.id}`)
      if (res.ok) { const d = await res.json(); if (d.rating) setRatedProjects(prev => new Set(prev).add(p.id)) }
    })
    // Fetch vendor ratings
    const vendorIds = [...new Set(projects.filter(p => p.vendor).map(p => p.vendor!.id))]
    vendorIds.forEach(async vid => {
      const res = await fetch(`/api/ratings?vendorId=${vid}`)
      if (res.ok) { const d = await res.json(); setVendorRatings(prev => ({ ...prev, [vid]: { avg: d.average, total: d.total } })) }
    })
  }, [projects])

  const handleLogout = async () => { await fetch('/api/auth/logout', { method: 'POST' }); router.push('/') }
  const createProject = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true)
    await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, budget: form.budget ? Number(form.budget) : null }) })
    setSaving(false); setShowNewProject(false); setForm({ service_type: '', description: '', budget: '' }); fetchProjects()
  }

  const openChat = async (projectId: number) => { 
    if (chatProject === projectId) {
      setChatProject(null);
    } else {
      setChatProject(projectId); 
      setChatLoading(true);
      try {
        const r = await fetch(`/api/projects/${projectId}/messages`); const d = await r.json(); setMessages(d.messages || []);
        const t = await fetch(`/api/admin/projects/tasks?project_id=${projectId}`); const td = await t.json(); setTasks(td.tasks || []);
      } finally {
        setChatLoading(false);
      }
    }
  }
  const refreshChat = async () => { if (!chatProject) return; const r = await fetch(`/api/projects/${chatProject}/messages`); const d = await r.json(); setMessages(d.messages || []) }
  useEffect(() => { if (!chatProject) return; const i = setInterval(refreshChat, 5000); return () => clearInterval(i) }, [chatProject])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const selected = Array.from(e.target.files)
    
    // Check if adding these would exceed 3 videos limit
    const existingVideos = pendingFiles.filter(pf => VIDEO_FILE_TYPES.includes(pf.file.type)).length
    const newVideos = selected.filter(file => VIDEO_FILE_TYPES.includes(file.type)).length
    
    if (existingVideos + newVideos > 3) {
      setUploadSummary('You can attach a maximum of 3 videos at a time.')
      return
    }
    
    const newPending = selected.map(file => ({
      file,
      id: Math.random().toString(36).substring(7),
      progress: 0,
      status: 'pending' as const
    }))
    
    setPendingFiles(prev => [...prev, ...newPending])
    setUploadSummary('')
    if (e.target.value) e.target.value = ''
  }

  const sendMessage = async () => {
    if (!chatProject) return
    const text = newMsg.trim()
    if (!text && pendingFiles.length === 0) return
    
    setUploading(true)
    setUploadSummary('')
    
    try {
      if (pendingFiles.length > 0) {
        // Mark all as uploading
        setPendingFiles(prev => prev.map(f => f.status === 'pending' ? { ...f, status: 'uploading' } : f))
        
        for (const pf of pendingFiles) {
          if (pf.status === 'completed') continue
          
          try {
            const result = await uploadFileWithProgress(pf.file, (pct) => {
              setPendingFiles(prev => prev.map(f => f.id === pf.id ? { ...f, progress: pct } : f))
            })
            
            if (result.url) {
              setPendingFiles(prev => prev.map(f => f.id === pf.id ? { ...f, status: 'completed', progress: 100 } : f))
              
              // Send message with this attachment
              await fetch(`/api/projects/${chatProject}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  content: text ? `Sent attachment: ${pf.file.name}\n\n${text}` : `Attachment: ${pf.file.name}`,
                  attachment_url: result.url,
                  file_type: result.file_type,
                }),
              })
            } else {
              throw new Error('Upload failed')
            }
          } catch (err) {
            setPendingFiles(prev => prev.map(f => f.id === pf.id ? { ...f, status: 'failed' } : f))
            throw err
          }
        }
        
        setPendingFiles([])
      } else {
        // Standard text message
        await fetch(`/api/projects/${chatProject}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: text, attachment_url: null, file_type: null })
        })
      }
      
      setNewMsg('')
      setUploadSummary('Sent successfully')
      refreshChat()
    } catch (err) {
      setUploadSummary('Failed to send some attachments')
    } finally {
      setUploading(false)
    }
  }
  const deleteMessage = async (msgId: number) => { if (!chatProject) return; setDeletingMsg(msgId); await fetch(`/api/projects/${chatProject}/messages`, { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messageId: msgId }) }); setDeletingMsg(null); refreshChat() }

  const submitRating = async () => {
    if (!ratingProject || !ratingValue) return; setRatingSubmitting(true)
    const res = await fetch('/api/ratings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ project_id: ratingProject.id, rating: ratingValue, review: reviewText }) })
    if (res.ok) { setRatedProjects(prev => new Set(prev).add(ratingProject.id)); setRatingProject(null); setRatingValue(0); setReviewText('') }
    setRatingSubmitting(false)
  }

  const markAllRead = async () => { await fetch('/api/notifications', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ markAllRead: true }) }); fetchNotifications() }

  if (loading) return <DashboardLoading />

  const filtered = projects.filter(p => {
    if (filter === 'active') return !['completed', 'cancelled', 'pending'].includes(p.status)
    if (filter === 'completed') return p.status === 'completed'
    if (filter === 'pending') return p.status === 'pending'
    return true
  })
  const completedCount = projects.filter(p => p.status === 'completed').length
  const activeCount = projects.filter(p => !['completed', 'cancelled', 'pending'].includes(p.status)).length
  const rawClientNum = user?.client_number
  const isLegacyLowNumber = !rawClientNum || /0000[0-9]|CLI-0*1\b/i.test(rawClientNum)
  const clientNumber = (!isLegacyLowNumber && rawClientNum)
    ? rawClientNum
    : (user ? `KS-CLI-${84920 + (typeof user.id === 'number' ? user.id : 1)}` : 'KS-CLI-84921')
  const walletBalance = typeof walletSummary?.activeBalance === 'number'
    ? walletSummary.activeBalance
    : (typeof user?.wallet_balance === 'number' ? user.wallet_balance : 500)
  const currentProject =
    (selectedTrackId ? projects.find(p => p.id === selectedTrackId) : null) ||
    projects.find(p => !['completed', 'cancelled'].includes(p.status)) ||
    projects[0]
  const currentStepIdx = currentProject ? trackingSteps.findIndex(s => s.key === currentProject.status) : -1

  const copyClientNumber = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(clientNumber)
      setCopiedClientId(true)
      setTimeout(() => setCopiedClientId(false), 1800)
    }
  }

  return (
    <>
      {isWelcome && (
        <div style={{ background:'#ECFDF5', border:'1px solid #6EE7B7', borderRadius:14, padding:'14px 18px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap', boxShadow:'0 2px 10px rgba(21,155,131,0.08)' }}>
          <p className="text-body-sm" style={{ color:'#064E3B', margin:0 }}>
            <UiIcon name="sparkles" className="w-4 h-4 inline-block shrink-0" /> <strong>Welcome to Karya Saarthi!</strong> Your account is live — Client Number <strong style={{ fontFamily:'monospace', color:'#0E7490', background:'#FFFFFF', padding:'2px 7px', borderRadius:6, border:'1px solid #A7F3D0' }}>{clientNumber}</strong> assigned &amp; <strong style={{ color:'#B45309' }}>₹{walletBalance.toLocaleString('en-IN')} Welcome Bonus</strong> added to your Wallet.
          </p>
        </div>
      )}

      {isPending && user?.role === 'pending_admin' && (
        <div style={{ background:'#FFFBEB',border:'1px solid #FDE68A',borderRadius:12,padding:'12px 18px',marginBottom:16 }}>
          <p className="text-body-sm" style={{ color:'#92400E', margin:0 }}><UiIcon name="clock" className="w-4 h-4 inline-block shrink-0" /> Admin Access Pending - awaiting Super Admin approval.</p>
        </div>
      )}

      {/* TOP NAVIGATION: BACK TO CREATE ACCOUNT */}
      <div className="ks-fade-up ks-top-action-bar" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18, flexWrap:'wrap', gap:12 }}>
        <Link
          href="/signup"
          className="ks-back-to-signup-btn"
          title="Return to Create Account Page"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '11px 22px',
            borderRadius: 999,
            background: '#FFFFFF',
            border: '2px solid transparent',
            backgroundImage: 'linear-gradient(#FFFFFF, #FFFFFF), linear-gradient(135deg, #159B83 0%, #F2A900 45%, #2563EB 80%, #EC4899 100%)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
            color: '#172B45',
            fontSize: 13.5,
            fontWeight: 800,
            textDecoration: 'none',
            boxShadow: '0 6px 20px rgba(21,155,131,0.16), 0 2px 8px rgba(242,169,0,0.12)',
            cursor: 'pointer',
            transition: 'all 240ms cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
          }}
        >
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #172B45 0%, #159B83 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', boxShadow: '0 2px 8px rgba(21,155,131,0.35)' }}>
            <span className="ks-back-arrow" style={{ fontSize: 15, fontWeight: 900, transition: 'transform 200ms ease' }}>←</span>
          </div>
          <span className="ks-back-text" style={{ color: '#172B45', letterSpacing: '-0.2px', transition: 'color 220ms ease' }}>Back to Create Account</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 15px', borderRadius: 999, background: '#FFFFFF', border: '1px solid #E2E8F0', fontSize: 11.5, fontWeight: 700, color: '#475569', boxShadow: '0 2px 8px rgba(23,43,69,0.04)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', display: 'inline-block', boxShadow: '0 0 0 2px rgba(16,185,129,0.25)' }} />
            Workspace Active • <strong style={{ color: '#172B45' }}>{user?.fullname || 'Client'}</strong>
          </span>
        </div>
      </div>

      {/* HERO (Official Karya Saarthi Navy-to-Teal Brand Gradient) */}
      <div className="ks-fade-up ks-hero-banner" style={{ background:'linear-gradient(135deg,#172B45 0%,#1C3B61 52%,#159B83 100%)',borderRadius:22,padding:'28px 28px',marginBottom:20,position:'relative',overflow:'hidden',boxShadow:'0 14px 36px rgba(23,43,69,0.16)' }}>
        <div className="ks-orb-gold" style={{ position:'absolute',top:-60,right:-60,width:240,height:240,borderRadius:'50%',background:'radial-gradient(circle, rgba(242,169,0,0.22) 0%, rgba(242,169,0,0) 70%)',pointerEvents:'none' }} />
        <div className="ks-orb-teal" style={{ position:'absolute',bottom:-50,left:30,width:180,height:180,borderRadius:'50%',background:'radial-gradient(circle, rgba(94,234,212,0.14) 0%, rgba(94,234,212,0) 70%)',pointerEvents:'none' }} />
        <div style={{ position:'relative',display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:16,flexWrap:'wrap' }}>
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:8 }}>
              <div style={{ display:'inline-flex',alignItems:'center',gap:6,padding:'3px 10px',borderRadius:999,background:'rgba(255,255,255,0.1)',border:'1px solid rgba(94,234,212,0.25)' }}>
                <span className="ks-live-dot" style={{ width:7,height:7,borderRadius:'50%',background:'#34D399',display:'inline-block' }} />
                <span style={{ fontSize:10.5,color:'#5EEAD4',fontWeight:800,letterSpacing:'0.1em',textTransform:'uppercase' }}>Karya Saarthi • Client Dashboard</span>
              </div>
              <Link
                href="/signup"
                className="ks-hero-signup-chip"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: 'rgba(242,169,0,0.18)',
                  border: '1px solid rgba(242,169,0,0.45)',
                  color: '#FDE68A',
                  fontSize: 10.5,
                  fontWeight: 800,
                  textDecoration: 'none',
                  transition: 'all 180ms ease',
                }}
              >
                <span>←</span>
                <span>Back to Create Account</span>
              </Link>
            </div>
            <h1 style={{ fontSize:'clamp(22px, 3vw, 29px)',fontWeight:800,color:'#fff',letterSpacing:'-0.5px',fontFamily:'var(--font-sora,var(--font-display))',marginBottom:4 }}>{user?.fullname||'User'}</h1>
            <p style={{ fontSize:13,color:'rgba(255,255,255,0.78)',maxWidth:540 }}>Manage your projects, track milestones live, and access your wallet &amp; official MOUs.</p>
          </div>
          <div style={{ display:'flex',alignItems:'center',gap:10 }}>
            <div style={{ position:'relative' }}>
              <button onClick={()=>{const o=!showNotifs;setShowNotifs(o);if(o&&unreadCount>0)markAllRead()}} className="ks-icon-btn" style={{ width:42,height:42,borderRadius:'50%',border:'1px solid rgba(255,255,255,0.22)',background:'rgba(255,255,255,0.12)',cursor:'pointer',fontSize:16,position:'relative',color:'#fff',backdropFilter:'blur(6px)' }}>
                {unreadCount>0&&<span style={{ position:'absolute',top:-2,right:-2,width:17,height:17,borderRadius:'50%',background:'#F2A900',color:'#172B45',fontSize:10,fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 6px rgba(0,0,0,0.2)' }}>{unreadCount}</span>}
              </button>
              {showNotifs&&(
                <div className="notif-dropdown" style={{ position:'absolute',top:48,width:300,background:'#FFFFFF',border:'1px solid #E2E8F0',borderRadius:16,zIndex:60,overflow:'hidden',boxShadow:'0 16px 40px rgba(23,43,69,0.18)' }}>
                  <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderBottom:'1px solid #F1F5F9' }}>
                    <span className="text-body-sm" style={{ fontWeight:700,color:'#172B45' }}>Notifications</span>
                    {unreadCount>0&&<button onClick={markAllRead} style={{ background:'none',border:'none',cursor:'pointer',fontSize:12,color:'#159B83',fontWeight:700 }}>Mark all read</button>}
                  </div>
                  <div style={{ maxHeight:240,overflowY:'auto' }}>
                    {notifications.length===0?<p className="text-caption" style={{ color:'#64748B',textAlign:'center',padding:16 }}>No notifications</p>:
                      notifications.slice(0,10).map(n=>(
                        <div key={n.id} style={{ padding:'10px 16px',borderBottom:'1px solid #F1F5F9',background:!n.is_read?'#F0FDF9':'transparent' }}>
                          <p className="text-body-sm" style={{ fontWeight:700,color:'#172B45',marginBottom:2 }}>{n.title}</p>
                          <p className="text-micro" style={{ color:'#64748B' }}>{n.message}</p>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
            <button onClick={()=>setShowNewProject(!showNewProject)} className="ks-btn-gold" style={{ background:'#F2A900',color:'#172B45',border:'none',borderRadius:100,padding:'10px 20px',fontSize:13,fontWeight:800,cursor:'pointer',letterSpacing:'-0.1px',whiteSpace:'nowrap',boxShadow:'0 6px 18px rgba(242,169,0,0.38)' }}>+ New Project</button>
          </div>
        </div>
        <div style={{ display:'flex',gap:12,marginTop:22,flexWrap:'wrap' }}>
          {[{l:'Total',v:projects.length},{l:'Active',v:activeCount},{l:'Completed',v:completedCount},{l:'Unread',v:unreadCount}].map(s=>(
            <div key={s.l} className="ks-hero-stat" style={{ display:'flex',alignItems:'baseline',gap:7,padding:'7px 14px',borderRadius:12,background:'rgba(255,255,255,0.09)',border:'1px solid rgba(255,255,255,0.14)',backdropFilter:'blur(6px)' }}>
              <span style={{ fontSize:21,fontWeight:800,color:'#fff',fontFamily:'var(--font-sora,var(--font-display))' }}>{s.v}</span>
              <span style={{ fontSize:11.5,color:'rgba(255,255,255,0.78)',fontWeight:600 }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CLIENT NUMBER, WALLET & OFFICIAL MOU STRIP */}
      <div style={{ display:'grid', gap:14, marginBottom:20 }} className="dash-account-grid ks-fade-up ks-delay-1">
        {/* 1. Client Number & Phone */}
        <div className="ks-dash-card ks-card-navy" style={{ background:'#FFFFFF', border:'1px solid #E2E8F0', borderTop:'3.5px solid #172B45', borderRadius:18, padding:'18px 20px', display:'flex', flexDirection:'column', justifyContent:'space-between', gap:12, boxShadow:'0 4px 16px rgba(23,43,69,0.05)' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
            <span style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.08em', color:'#159B83' }}><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Client Number</span>
            <button
              type="button"
              onClick={copyClientNumber}
              className="ks-btn-pill-teal"
              style={{ background: copiedClientId ? '#159B83' : '#F0FDF9', border:'1px solid #99F6E4', color: copiedClientId ? '#FFFFFF' : '#0F766E', borderRadius:999, padding:'4px 12px', fontSize:10.5, fontWeight:700, cursor:'pointer' }}
            >
              {copiedClientId ? 'Copied' : 'Copy ID'}
            </button>
          </div>
          <div>
            <p style={{ fontSize:22, fontWeight:800, fontFamily:'monospace', color:'#172B45', letterSpacing:'0.04em', margin:0 }}>{clientNumber}</p>
            <p style={{ fontSize:12, color:'#64748B', marginTop:5 }}>
              Registered Mobile: <strong style={{ color:'#172B45' }}>{user?.phone || 'On file'}</strong>
            </p>
          </div>
        </div>

        {/* 2. Karya Saarthi Wallet */}
        <div className="ks-dash-card ks-card-gold" style={{ background:'#FFFFFF', border:'1px solid #E2E8F0', borderTop:'3.5px solid #F2A900', borderRadius:18, padding:'18px 20px', display:'flex', flexDirection:'column', justifyContent:'space-between', gap:12, boxShadow:'0 4px 16px rgba(23,43,69,0.05)' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
            <span style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.08em', color:'#B45309' }}><UiIcon name="dollar" className="w-4 h-4 inline-block shrink-0" /> Karya Saarthi Wallet</span>
            <span style={{ fontSize:10, fontWeight:800, background:'#ECFDF5', color:'#047857', border:'1px solid #A7F3D0', borderRadius:999, padding:'2px 9px' }}>1-YR VALIDITY</span>
          </div>
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:10, flexWrap:'wrap' }}>
            <div>
              <p style={{ fontSize:27, fontWeight:800, color:'#172B45', margin:0, fontFamily:'var(--font-sora,var(--font-display))' }}>₹{walletBalance.toLocaleString('en-IN')}</p>
              <p style={{ fontSize:11, color:'#64748B', marginTop:3 }}>1-year reward validity • FIFO applied at checkout (non-withdrawable)</p>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
              <Link
                href="/referral"
                style={{ fontSize:11.5, fontWeight:700, color:'#0B2545', textDecoration:'underline', whiteSpace:'nowrap' }}
              >
                View Rewards →
              </Link>
              <button
                type="button"
                onClick={() => setShowNewProject(true)}
                className="ks-btn-teal"
                style={{ background:'#159B83', color:'#FFFFFF', border:'none', borderRadius:999, padding:'8px 15px', fontSize:11.5, fontWeight:800, cursor:'pointer', whiteSpace:'nowrap', boxShadow:'0 4px 12px rgba(21,155,131,0.28)' }}
              >
                Book Project →
              </button>
            </div>
          </div>
        </div>

        {/* 3. Official MOU & NDA */}
        <div className="ks-dash-card ks-card-teal" style={{ background:'#FFFFFF', border:'1px solid #E2E8F0', borderTop:'3.5px solid #159B83', borderRadius:18, padding:'18px 20px', display:'flex', flexDirection:'column', justifyContent:'space-between', gap:12, boxShadow:'0 4px 16px rgba(23,43,69,0.05)' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
            <span style={{ fontSize:11, fontWeight:800, textTransform:'uppercase', letterSpacing:'0.08em', color:'#172B45' }}>Official MOU &amp; NDA</span>
            <span style={{ fontSize:10, fontWeight:800, background:'#EFF6FF', color:'#1D4ED8', border:'1px solid #BFDBFE', borderRadius:999, padding:'2px 9px' }}>VERIFIED</span>
          </div>
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:10, flexWrap:'wrap' }}>
            <p style={{ fontSize:12, color:'#64748B', margin:0, lineHeight:1.45, flex:1, minWidth:140 }}>
              Generate, preview, or request an official Karya Saarthi institutional / project MOU.
            </p>
            <Link
              href="/mou?from=dashboard"
              className="ks-btn-navy"
              style={{ background:'#172B45', color:'#FFFFFF', borderRadius:999, padding:'8px 15px', fontSize:11.5, fontWeight:700, textDecoration:'none', whiteSpace:'nowrap', boxShadow:'0 4px 12px rgba(23,43,69,0.2)' }}
            >
              Open MOU →
            </Link>
          </div>
        </div>
      </div>

      {/* NEW PROJECT FORM */}
      {showNewProject&&(
        <form onSubmit={createProject} style={{ background:'#FFFFFF',border:'1px solid #E2E8F0',borderTop:'3px solid #159B83',borderRadius:16,padding:'22px 24px',marginBottom:20,display:'flex',flexDirection:'column',gap:12,boxShadow:'0 8px 24px rgba(23,43,69,0.07)' }}>
          <h3 className="text-headline" style={{ color:'#172B45',marginBottom:4,fontWeight:800 }}>New Project Request</h3>
          <select value={form.service_type} onChange={e=>setForm(f=>({...f,service_type:e.target.value}))} required style={{ background:'#F8FAFC',color:'#172B45',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 12px',fontSize:13,fontWeight:600 }}>
            <option value="">Select Service Type</option>{SERVICE_TYPES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} required rows={4} placeholder="Describe your requirements…" style={{ background:'#F8FAFC',color:'#172B45',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 12px',fontSize:13,resize:'vertical' }} />
          <input type="number" value={form.budget} onChange={e=>setForm(f=>({...f,budget:e.target.value}))} min="0" placeholder="Budget (₹) - optional" style={{ background:'#F8FAFC',color:'#172B45',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 12px',fontSize:13 }} />
          <div style={{ display:'flex',gap:8 }}>
            <button type="submit" disabled={saving} style={{ background:'#159B83',color:'#FFFFFF',border:'none',borderRadius:10,padding:'10px 18px',fontSize:13,fontWeight:700,opacity:saving?0.6:1,cursor:'pointer' }}>{saving?'Submitting…':'Submit Request'}</button>
            <button type="button" onClick={()=>setShowNewProject(false)} style={{ background:'#F1F5F9',color:'#475569',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 18px',fontSize:13,fontWeight:700,cursor:'pointer' }}>Cancel</button>
          </div>
        </form>
      )}

      {/* LIVE TRACKING DASHBOARD (ALWAYS VISIBLE) */}
      <div id="tracking-dashboard" className="ks-dash-card ks-fade-up ks-delay-2" style={{ background:'#FFFFFF',border:'1px solid #E2E8F0',borderRadius:20,padding:'24px 26px',marginBottom:20,boxShadow:'0 4px 18px rgba(23,43,69,0.05)' }}>
        <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18,flexWrap:'wrap',gap:10 }}>
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:4 }}>
              <span className="ks-live-pulse-dot" />
              <p style={{ fontSize:11,color:'#159B83',margin:0,textTransform:'uppercase',letterSpacing:'0.09em',fontWeight:800 }}>
                Live Tracking Dashboard {currentProject ? `• Tracking #KS-TRK-${String(currentProject.id).padStart(4, '0')}` : `• Client ${clientNumber}`}
              </p>
            </div>
            <h3 className="text-headline" style={{ color:'#172B45',fontWeight:800,fontSize:'clamp(17px, 2.2vw, 21px)' }}>
              {currentProject ? currentProject.service_type : 'Real-Time Project & Milestone Tracker'}
            </h3>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
            {projects.length > 1 && (
              <select
                value={currentProject?.id || ''}
                onChange={e => setSelectedTrackId(Number(e.target.value))}
                style={{ background:'#F8FAFC', color:'#172B45', border:'1px solid #CBD5E1', borderRadius:10, padding:'7px 12px', fontSize:12, fontWeight:700, cursor:'pointer' }}
                aria-label="Select project to track"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>
                    #KS-TRK-{String(p.id).padStart(4, '0')} — {p.service_type}
                  </option>
                ))}
              </select>
            )}
            <div style={{ display:'flex', alignItems:'center', gap:8, background:'#F0FDF9', padding:'4px 12px', borderRadius:999, border:'1px solid #99F6E4' }}>
              <span style={{ fontSize:10.5, fontWeight:800, color:'#0F766E', textTransform:'uppercase', letterSpacing:'0.06em' }}>Progress</span>
              <span style={{ fontSize:20,fontWeight:800,color:'#159B83',fontFamily:'var(--font-sora,var(--font-display))' }}>
                {currentProject ? (currentProject.status === 'completed' ? 100 : (currentProject.progress || 0)) : 0}%
              </span>
            </div>
          </div>
        </div>

        {currentProject?.vendor && (
          <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:18,padding:'10px 14px',background:'#F8FAFC',border:'1px solid #E2E8F0',borderRadius:12 }}>
            <div style={{ width:34,height:34,borderRadius:'50%',background:'#172B45',color:'#FFFFFF',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:12,flexShrink:0 }}>{currentProject.vendor.fullname.charAt(0)}</div>
            <div style={{ flex:1 }}>
              <p className="text-body-sm" style={{ color:'#172B45',fontWeight:700 }}>{currentProject.vendor.fullname}</p>
              {vendorRatings[currentProject.vendor.id]&&<p className="text-micro" style={{ color:'#64748B' }}>{vendorRatings[currentProject.vendor.id].avg.toFixed(1)} ({vendorRatings[currentProject.vendor.id].total} reviews)</p>}
            </div>
            <button onClick={()=>openChat(currentProject.id)} style={{ background:'#F0FDF9',border:'1px solid #99F6E4',color:'#0F766E',borderRadius:100,padding:'6px 14px',fontSize:12,fontWeight:700,cursor:'pointer' }}>Chat</button>
          </div>
        )}

        <div style={{ display:'flex',alignItems:'center',position:'relative',marginBottom:14,overflowX:'auto',paddingBottom:4 }} className="scrollbar-none">
          <div style={{ position:'absolute',top:17,left:'4%',right:'4%',height:2,background:'#E2E8F0' }} />
          <div style={{ position:'absolute',top:17,left:'4%',height:2,background:'#159B83',width:`${currentStepIdx >= 0 ? Math.max(0,(currentStepIdx/(trackingSteps.length-1))*92) : 0}%`,transition:'width 600ms ease' }} />
          {trackingSteps.map((step,i)=>(
            <div key={step.key} style={{ flex:1,minWidth:62,textAlign:'center',position:'relative' }}>
              <div style={{ width:34,height:34,margin:'0 auto',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,position:'relative',zIndex:1,background:i<=currentStepIdx?'#159B83':'#F8FAFC',border:`2px solid ${i<=currentStepIdx?'#159B83':'#CBD5E1'}`,transition:'all 300ms ease',boxShadow:i<=currentStepIdx?'0 3px 10px rgba(21,155,131,0.28)':'none' }}><UiIcon name={step.icon} className="w-4 h-4 inline-block shrink-0" /></div>
              <p style={{ marginTop:6,fontSize:10.5,fontWeight:700,color:i<=currentStepIdx?'#172B45':'#94A3B8' }}>{step.label}</p>
            </div>
          ))}
        </div>

        <div style={{ height:7,background:'#F1F5F9',borderRadius:99,overflow:'hidden' }}>
          <div style={{ height:'100%',width:`${currentProject ? (currentProject.status === 'completed' ? 100 : (currentProject.progress || 0)) : 0}%`,background:'linear-gradient(90deg,#172B45 0%,#159B83 70%,#F2A900 100%)',borderRadius:99,transition:'width 600ms ease' }} />
        </div>

        {!currentProject && (
          <div style={{ marginTop:16, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap', padding:'14px 18px', borderRadius:14, background:'#F8FAFC', border:'1px dashed #CBD5E1' }}>
            <p style={{ fontSize:12.5, color:'#475569', margin:0, fontWeight:500 }}>
              No active orders yet — submit your first project request to track every milestone live here.
            </p>
            <button
              type="button"
              onClick={() => setShowNewProject(true)}
              className="ks-btn-teal"
              style={{ background:'#159B83', color:'#fff', border:'none', borderRadius:999, padding:'8px 18px', fontSize:12, fontWeight:700, cursor:'pointer', whiteSpace:'nowrap', boxShadow:'0 3px 12px rgba(21,155,131,0.25)' }}
            >
              + Start First Project
            </button>
          </div>
        )}
      </div>

      {/* FILTER TABS */}
      <div style={{ display:'flex',gap:8,marginBottom:16,overflowX:'auto' }} className="scrollbar-none ks-fade-up ks-delay-2">
        {(['all','active','completed','pending'] as const).map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className="ks-filter-tab" style={{ padding:'8px 16px',borderRadius:100,border:filter===f?'1px solid #172B45':'1px solid #E2E8F0',cursor:'pointer',fontSize:12,fontWeight:700,whiteSpace:'nowrap',background:filter===f?'#172B45':'#FFFFFF',color:filter===f?'#FFFFFF':'#475569',transition:'all 160ms ease',boxShadow:'0 1px 3px rgba(23,43,69,0.04)' }}>
            {f==='all'?`All (${projects.length})`:f==='active'?`Active (${activeCount})`:f==='completed'?`Completed (${completedCount})`:`Pending (${projects.filter(p=>p.status==='pending').length})`}
          </button>
        ))}
      </div>

      {/* PROJECTS */}
      <div className="ks-dash-card ks-fade-up ks-delay-3" style={{ background:'#FFFFFF',border:'1px solid #E2E8F0',borderRadius:20,marginBottom:20,overflow:'hidden',boxShadow:'0 4px 18px rgba(23,43,69,0.05)' }}>
        <div style={{ padding:'16px 22px',borderBottom:'1px solid #F1F5F9',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
          <h3 className="text-headline" style={{ color:'#172B45',fontWeight:800 }}>My Projects</h3>
          <span style={{ fontSize:12,color:'#64748B',fontWeight:600 }}>{filtered.length} project{filtered.length!==1?'s':''}</span>
        </div>
        {filtered.length===0?(
          <div style={{ padding:'44px 24px',textAlign:'center' }}>
            <p style={{ fontSize:32,marginBottom:10 }}><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /></p>
            <p className="text-body" style={{ color:'#64748B',fontWeight:600 }}>No projects found</p>
          </div>
        ):filtered.map(p=>{
          const sc=p.status==='completed'?{bg:'#ECFDF5',col:'#047857'}:p.status==='cancelled'?{bg:'#FEF2F2',col:'#DC2626'}:p.status==='pending'?{bg:'#FFFBEB',col:'#B45309'}:{bg:'#EFF6FF',col:'#1D4ED8'}
          return (
            <div key={p.id} className="ks-project-row" style={{ padding:'18px 22px',borderBottom:'1px solid #F1F5F9',transition:'all 160ms ease' }}>
              <div style={{ display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:8 }}>
                <div>
                  <h4 className="text-body-sm" style={{ color:'#172B45',fontWeight:700 }}>{p.service_type}</h4>
                  <p className="text-micro" style={{ color:'#64748B',marginTop:2 }}>#KS-TRK-{String(p.id).padStart(4,'0')} • {new Date(p.created_at).toLocaleDateString('en-IN')}</p>
                </div>
                <span style={{ fontSize:10.5,fontWeight:800,padding:'4px 10px',borderRadius:100,background:sc.bg,color:sc.col,textTransform:'capitalize',whiteSpace:'nowrap' }}>{p.status.replace('_',' ')}</span>
              </div>
              <p className="text-body-sm" style={{ color:'#475569',marginBottom:10,lineHeight:1.5 }}>{p.description}</p>
              {p.vendor&&(
                <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:10 }}>
                  <div style={{ width:22,height:22,borderRadius:'50%',background:'#172B45',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:700,color:'#FFFFFF',flexShrink:0 }}>{p.vendor.fullname.charAt(0)}</div>
                  <span className="text-micro" style={{ color:'#475569',fontWeight:600 }}>{p.vendor.fullname}</span>
                  {vendorRatings[p.vendor.id]&&<span className="text-micro" style={{ color:'#D97706',fontWeight:700 }}>{vendorRatings[p.vendor.id].avg.toFixed(1)}</span>}
                </div>
              )}
              <div style={{ height:5,background:'#F1F5F9',borderRadius:99,overflow:'hidden',marginBottom:12 }}>
                <div style={{ height:'100%',width:`${p.status === 'completed' ? 100 : (p.progress || 0)}%`,background:'linear-gradient(90deg,#172B45,#159B83)',borderRadius:99,transition:'width 600ms ease' }} />
              </div>
              <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:8 }}>
                <div style={{ display:'flex',gap:12 }}>
                  <span className="text-micro" style={{ color:'#159B83',fontWeight:700 }}>{p.status === 'completed' ? 100 : (p.progress || 0)}% complete</span>
                  {p.budget?<span className="text-micro" style={{ color:'#172B45',fontWeight:700 }}>₹{p.budget.toLocaleString('en-IN')}</span>:(
                    <span className="text-micro" style={{ color:'#64748B',display:'flex',alignItems:'center',gap:4 }}>₹<input type="number" defaultValue={p.budget??''} min="0" placeholder="Set" onBlur={async e=>{const val=e.target.value?Number(e.target.value):null;if(val!==p.budget){await fetch(`/api/projects/${p.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({budget:val})});fetchProjects()}}} onKeyDown={e=>{if(e.key==='Enter')(e.target as HTMLInputElement).blur()}} style={{ width:76,padding:'2px 6px',display:'inline-block',background:'#F8FAFC',border:'1px solid #CBD5E1',borderRadius:6,color:'#172B45' }} /></span>
                  )}
                </div>
                <div style={{ display:'flex',gap:6 }}>
                  {p.status==='completed'&&p.vendor&&!ratedProjects.has(p.id)&&<button onClick={()=>{setRatingProject(p);setRatingValue(0);setReviewText('')}} style={{ background:'#FFFBEB',border:'1px solid #FDE68A',color:'#B45309',borderRadius:100,padding:'6px 12px',fontSize:11,fontWeight:700,cursor:'pointer' }}><UiIcon name="star" className="w-4 h-4 inline-block shrink-0" /> Rate</button>}
                  {p.status==='completed'&&ratedProjects.has(p.id)&&<span className="text-micro" style={{ color:'#047857',padding:'6px 10px',fontWeight:700 }}><UiIcon name="zap" className="w-4 h-4 inline-block shrink-0" /> Rated</span>}
                  <button onClick={()=>openChat(p.id)} style={{ background:chatProject===p.id?'#172B45':'#F0FDF9',border:`1px solid ${chatProject===p.id?'#172B45':'#99F6E4'}`,color:chatProject===p.id?'#FFFFFF':'#0F766E',borderRadius:100,padding:'6px 14px',fontSize:11,fontWeight:700,cursor:'pointer',transition:'all 140ms ease' }}>
                    {chatProject===p.id?'▲ Close':'Team Chat'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {chatProject && (
        <ProjectGroupChat
          projectId={chatProject}
          messages={messages}
          tasks={tasks}
          newMsg={newMsg}
          uploading={uploading}
          uploadSummary={uploadSummary}
          pendingFiles={pendingFiles}
          deletingMsg={deletingMsg}
          senderRole="customer"
          onNewMsg={setNewMsg}
          onSend={sendMessage}
          onDelete={deleteMessage}
          onFileChange={handleFileUpload}
          onRemovePending={id=>setPendingFiles(prev=>prev.filter(f=>f.id!==id))}
          onClose={() => setChatProject(null)}
          loadingChat={chatLoading}
        />
      )}

      {/* INVOICES */}
      {invoicesLoaded&&invoices.length>0&&(
        <div className="ks-dash-card ks-fade-up ks-delay-3" style={{ background:'#FFFFFF',border:'1px solid #E2E8F0',borderRadius:20,marginBottom:20,overflow:'hidden',boxShadow:'0 4px 18px rgba(23,43,69,0.05)' }}>
          <div style={{ padding:'16px 22px',borderBottom:'1px solid #F1F5F9',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
            <h3 className="text-headline" style={{ color:'#172B45',fontWeight:800 }}>My Invoices</h3>
            <span style={{ fontSize:12,color:'#64748B',fontWeight:600 }}>{invoices.length} invoice{invoices.length!==1?'s':''}</span>
          </div>
          {invoices.map(inv=>{
            const is=inv.status==='paid'?{bg:'#ECFDF5',col:'#047857',lbl:'Paid'}:inv.status==='overdue'?{bg:'#FEF2F2',col:'#DC2626',lbl:'Overdue'}:{bg:'#FFFBEB',col:'#B45309',lbl:'Pending'}
            return (
              <div key={inv.id} style={{ padding:'14px 22px',borderBottom:'1px solid #F1F5F9',display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,flexWrap:'wrap' }}>
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                  <p className="text-body-sm" style={{ color:'#172B45',fontWeight:700,fontFamily:'monospace',whiteSpace:'nowrap' }}>{inv.invoice_number}</p>
                  <p className="text-micro" style={{ color:'#64748B',marginTop:2 }}>{inv.project?.service_type||'Service'} · {new Date(inv.created_at).toLocaleDateString('en-IN')}</p>
                  {inv.due_date&&<p className="text-micro" style={{ color:'#64748B' }}>Due: {new Date(inv.due_date).toLocaleDateString('en-IN')}</p>}
                </div>
                <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                  <span style={{ fontSize:10.5,fontWeight:800,padding:'3px 9px',borderRadius:100,background:is.bg,color:is.col }}>{is.lbl}</span>
                  <p className="text-headline" style={{ color:'#172B45',fontWeight:800 }}>₹{inv.total.toLocaleString('en-IN')}</p>
                  {inv.status!=='paid'&&<PaymentButton amount={inv.total} invoiceId={inv.id} label={`Pay ₹${inv.total.toLocaleString('en-IN')}`} description={`Invoice ${inv.invoice_number}`} onSuccess={()=>fetchInvoices()} />}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* QUICK ACTIONS (ENHANCED RESPONSIVE BRAND CARDS WITH ANIMATIONS & COLORED ICONS) */}
      <div style={{ display:'grid',gap:14,marginTop:12 }} className="dash-qa-grid ks-fade-up ks-delay-3">
        {/* 1. New Project Card */}
        <button
          type="button"
          onClick={() => setShowNewProject(true)}
          className="ks-qa-card ks-qa-new"
          style={{
            background: 'linear-gradient(135deg, #172B45 0%, #1A3C64 50%, #159B83 100%)',
            border: '1px solid rgba(242,169,0,0.35)',
            borderRadius: 18,
            padding: '20px 18px',
            textAlign: 'left',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 8px 24px rgba(23,43,69,0.18)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div className="ks-qa-icon-wrap" style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(242,169,0,0.2)', border: '1px solid rgba(242,169,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F2A900' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
              </svg>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', background: 'rgba(255,255,255,0.16)', color: '#F2A900', border: '1px solid rgba(242,169,0,0.4)', borderRadius: 999, padding: '3px 9px' }}>
              + START NOW
            </span>
          </div>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 800, color: '#FFFFFF', margin: 0, letterSpacing: '-0.2px' }}>New Project</h4>
            <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.78)', margin: '4px 0 0', lineHeight: 1.4 }}>Instant request &amp; milestone kickoff</p>
          </div>
        </button>

        {/* 2. Chat Support Card (Vibrant Blue Icon) */}
        <button
          type="button"
          onClick={() => setShowDMPanel(v => !v)}
          className="ks-qa-card ks-qa-chat"
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: 18,
            padding: '20px 18px',
            textAlign: 'left',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 4px 16px rgba(23,43,69,0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div className="ks-qa-icon-wrap ks-icon-blue" style={{ width: 44, height: 44, borderRadius: 12, background: '#EFF6FF', border: '1.5px solid #BFDBFE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <circle cx="8" cy="10" r="1" fill="currentColor"/>
                <circle cx="12" cy="10" r="1" fill="currentColor"/>
                <circle cx="16" cy="10" r="1" fill="currentColor"/>
              </svg>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', background: '#EFF6FF', color: '#1D4ED8', border: '1px solid #BFDBFE', borderRadius: 999, padding: '3px 9px' }}>
              ● LIVE DM
            </span>
          </div>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 800, color: '#172B45', margin: 0, letterSpacing: '-0.2px' }}>Chat Support</h4>
            <p style={{ fontSize: 11.5, color: '#64748B', margin: '4px 0 0', lineHeight: 1.4 }}>Direct message with specialist desk</p>
          </div>
        </button>

        {/* 3. WhatsApp Card (Official WhatsApp Green Icon) */}
        <a
          href="https://wa.me/918595025753"
          target="_blank"
          rel="noopener noreferrer"
          className="ks-qa-card ks-qa-whatsapp"
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: 18,
            padding: '20px 18px',
            textAlign: 'left',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 4px 16px rgba(23,43,69,0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div className="ks-qa-icon-wrap ks-icon-green" style={{ width: 44, height: 44, borderRadius: 12, background: '#ECFDF5', border: '1.5px solid #A7F3D0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#25D366' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.12 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 14.33C16.32 14.2 15.1 13.6 14.87 13.52C14.64 13.43 14.48 13.39 14.31 13.64C14.15 13.89 13.67 14.45 13.52 14.62C13.38 14.78 13.23 14.81 12.98 14.68C12.73 14.56 11.93 14.29 10.98 13.45C10.24 12.79 9.74 11.97 9.6 11.72C9.45 11.47 9.58 11.34 9.71 11.21C9.82 11.1 9.96 10.92 10.08 10.77C10.21 10.63 10.25 10.52 10.33 10.36C10.41 10.19 10.37 10.05 10.31 9.93C10.25 9.8 9.75 8.58 9.55 8.07C9.35 7.58 9.14 7.64 8.98 7.64C8.83 7.63 8.66 7.63 8.5 7.63C8.33 7.63 8.06 7.69 7.83 7.94C7.61 8.19 6.98 8.77 6.98 9.96C6.98 11.14 7.84 12.28 7.96 12.44C8.08 12.61 9.66 15.02 12.08 16.07C12.66 16.32 13.11 16.47 13.46 16.58C14.04 16.76 14.57 16.74 14.99 16.67C15.46 16.6 16.43 16.08 16.63 15.51C16.84 14.93 16.84 14.45 16.78 14.34C16.72 14.23 16.57 14.16 16.32 14.04L16.57 14.33Z"/>
              </svg>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', background: '#ECFDF5', color: '#047857', border: '1px solid #A7F3D0', borderRadius: 999, padding: '3px 9px' }}>
              ● 24/7 ONLINE
            </span>
          </div>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 800, color: '#172B45', margin: 0, letterSpacing: '-0.2px' }}>WhatsApp Official</h4>
            <p style={{ fontSize: 11.5, color: '#64748B', margin: '4px 0 0', lineHeight: 1.4 }}>Instant updates &amp; fast human reply</p>
          </div>
        </a>

        {/* 4. Services Card (Teal Icon + Navigates with from=dashboard) */}
        <Link
          href="/services?from=dashboard"
          className="ks-qa-card ks-qa-services"
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #E2E8F0',
            borderRadius: 18,
            padding: '20px 18px',
            textAlign: 'left',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 4px 16px rgba(23,43,69,0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div className="ks-qa-icon-wrap ks-icon-teal" style={{ width: 44, height: 44, borderRadius: 12, background: '#F0FDF9', border: '1.5px solid #99F6E4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#159B83' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
                <path d="M7 8h10"/>
                <path d="M7 12h5"/>
              </svg>
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.06em', background: '#F0FDF9', color: '#0F766E', border: '1px solid #99F6E4', borderRadius: 999, padding: '3px 9px' }}>
              VERIFIED SERVICES
            </span>
          </div>
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 800, color: '#172B45', margin: 0, letterSpacing: '-0.2px' }}>Explore Services</h4>
            <p style={{ fontSize: 11.5, color: '#64748B', margin: '4px 0 0', lineHeight: 1.4 }}>Browse verified solutions &amp; crafts</p>
          </div>
        </Link>
      </div>

      {/* RATING MODAL */}
      {ratingProject&&(
        <div style={{ position:'fixed',inset:0,zIndex:50,background:'rgba(23,43,69,0.65)',display:'flex',alignItems:'center',justifyContent:'center',padding:16 }} onClick={()=>setRatingProject(null)}>
          <div onClick={e=>e.stopPropagation()} style={{ width:'100%',maxWidth:400,background:'#FFFFFF',border:'1px solid #E2E8F0',borderRadius:20,padding:28,boxShadow:'0 20px 50px rgba(23,43,69,0.22)' }}>
            <h3 className="text-headline" style={{ color:'#172B45',marginBottom:4,fontWeight:800 }}>Rate Your Specialist</h3>
            <p className="text-body-sm" style={{ color:'#64748B',marginBottom:20 }}>{ratingProject.service_type} - {ratingProject.vendor?.fullname}</p>
            <div style={{ display:'flex',justifyContent:'center',marginBottom:16 }}><StarRating value={ratingValue} onChange={setRatingValue} /></div>
            <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} rows={3} placeholder="Share your experience (optional)…" style={{ width:'100%',background:'#F8FAFC',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 12px',color:'#172B45',resize:'vertical',marginBottom:16 }} />
            <div style={{ display:'flex',gap:8 }}>
              <button onClick={submitRating} disabled={!ratingValue||ratingSubmitting} style={{ flex:1,background:'#159B83',color:'#fff',border:'none',borderRadius:10,padding:'10px 14px',fontWeight:700,cursor:'pointer',opacity:(!ratingValue||ratingSubmitting)?0.5:1 }}>{ratingSubmitting?'Submitting…':'Submit Rating'}</button>
              <button onClick={()=>setRatingProject(null)} style={{ background:'#F1F5F9',color:'#475569',border:'1px solid #CBD5E1',borderRadius:10,padding:'10px 14px',fontWeight:700,cursor:'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showDMPanel&&user&&<DirectChatPanel currentUserId={user.id} mode="user" onClose={()=>setShowDMPanel(false)} />}

      <style>{`
        /* Smooth Entry Animations */
        @keyframes ksFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ksPulseLive {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.35); }
        }
        @keyframes ksOrbFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.04); }
        }

        .ks-fade-up {
          animation: ksFadeUp 420ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .ks-delay-1 { animation-delay: 60ms; }
        .ks-delay-2 { animation-delay: 120ms; }
        .ks-delay-3 { animation-delay: 180ms; }

        .ks-live-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10B981;
          display: inline-block;
          box-shadow: 0 0 0 2px rgba(16,185,129,0.3);
          animation: ksPulseLive 1.8s infinite ease-in-out;
        }

        .ks-orb-gold { animation: ksOrbFloat 7s ease-in-out infinite; }
        .ks-orb-teal { animation: ksOrbFloat 9s ease-in-out infinite reverse; }

        /* Interactive Card Hover Polish */
        .ks-dash-card {
          transition: all 220ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-dash-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(23,43,69,0.08) !important;
        }

        .ks-btn-pill-teal {
          transition: all 180ms ease;
        }
        .ks-btn-pill-teal:hover {
          background: #159B83 !important;
          color: #FFFFFF !important;
          border-color: #159B83 !important;
          transform: scale(1.03);
        }

        .ks-btn-teal {
          transition: all 180ms ease;
        }
        .ks-btn-teal:hover {
          background: #0F766E !important;
          box-shadow: 0 6px 16px rgba(21,155,131,0.35) !important;
          transform: scale(1.02);
        }

        .ks-btn-navy {
          transition: all 180ms ease;
        }
        .ks-btn-navy:hover {
          background: #159B83 !important;
          box-shadow: 0 6px 16px rgba(21,155,131,0.3) !important;
          transform: scale(1.02);
        }

        .ks-btn-gold {
          transition: all 180ms ease;
        }
        .ks-btn-gold:hover {
          background: #D97706 !important;
          color: #FFFFFF !important;
          box-shadow: 0 8px 22px rgba(217,119,6,0.4) !important;
          transform: scale(1.03);
        }

        .ks-icon-btn {
          transition: all 180ms ease;
        }
        .ks-icon-btn:hover {
          background: rgba(255,255,255,0.24) !important;
          transform: scale(1.06);
        }

        .ks-project-row:hover {
          background: #F8FAFC !important;
        }

        /* Quick Action Cards & Color Changing Transitions */
        .ks-qa-card {
          transition: all 240ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-qa-icon-wrap {
          transition: all 240ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* 1. New Project Hover */
        .ks-qa-new:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(21,155,131,0.3) !important;
          border-color: #F2A900 !important;
        }
        .ks-qa-new:hover .ks-qa-icon-wrap {
          transform: scale(1.1) rotate(6deg);
          background: rgba(242,169,0,0.35) !important;
        }

        /* 2. Chat Support Blue Hover */
        .ks-qa-chat:hover {
          transform: translateY(-4px);
          border-color: #2563EB !important;
          box-shadow: 0 12px 28px -4px rgba(37,99,235,0.22) !important;
        }
        .ks-qa-chat:hover .ks-icon-blue {
          background: #2563EB !important;
          border-color: #2563EB !important;
          color: #FFFFFF !important;
          transform: scale(1.1);
          box-shadow: 0 4px 14px rgba(37,99,235,0.35);
        }

        /* 3. WhatsApp Green Hover */
        .ks-qa-whatsapp:hover {
          transform: translateY(-4px);
          border-color: #25D366 !important;
          box-shadow: 0 12px 28px -4px rgba(37,211,102,0.25) !important;
        }
        .ks-qa-whatsapp:hover .ks-icon-green {
          background: #25D366 !important;
          border-color: #25D366 !important;
          color: #FFFFFF !important;
          transform: scale(1.1);
          box-shadow: 0 4px 14px rgba(37,211,102,0.4);
        }

        /* 4. Services Teal Hover */
        .ks-qa-services:hover {
          transform: translateY(-4px);
          border-color: #159B83 !important;
          box-shadow: 0 12px 28px -4px rgba(21,155,131,0.24) !important;
        }
        .ks-qa-services:hover .ks-icon-teal {
          background: #159B83 !important;
          border-color: #159B83 !important;
          color: #FFFFFF !important;
          transform: scale(1.1);
          box-shadow: 0 4px 14px rgba(21,155,131,0.35);
        }

        /* Back to Create Account Glowing Button & Shimmer */
        .ks-back-to-signup-btn {
          transition: all 260ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-back-to-signup-btn:hover {
          transform: translateY(-3px) scale(1.015);
          box-shadow: 0 14px 32px rgba(21, 155, 131, 0.32), 0 4px 16px rgba(242, 169, 0, 0.28) !important;
        }
        .ks-back-to-signup-btn:hover .ks-back-text {
          color: #159B83 !important;
        }
        .ks-back-to-signup-btn:hover .ks-back-arrow {
          transform: translateX(-5px);
        }
        .ks-hero-signup-chip:hover {
          background: #F2A900 !important;
          color: #172B45 !important;
          transform: translateY(-1px) scale(1.04);
          box-shadow: 0 4px 14px rgba(242, 169, 0, 0.4);
        }

        /* Layout Grid Responsive Breakpoints */
        .dash-account-grid { grid-template-columns: repeat(3, 1fr); }
        .dash-stats-grid { grid-template-columns: repeat(4, 1fr); }
        .dash-qa-grid { grid-template-columns: repeat(4, 1fr); }
        .notif-dropdown { right: 0; }

        @media (max-width: 1040px) {
          .dash-account-grid { grid-template-columns: 1fr; }
          .dash-qa-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .dash-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .dash-qa-grid { grid-template-columns: 1fr; }
          .notif-dropdown { right: auto; left: -10px; max-width: calc(100vw - 32px); }
        }
      `}</style>
    </>
  )
}
