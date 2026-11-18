'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'

interface SidebarProps {
  user?: { id?: number; fullname: string; email: string; client_number?: string } | null
  onChatSupportClick?: () => void
  onClose?: () => void
}

const IconGrid = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
const IconTrack = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
const IconDoc = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
const IconReceipt = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16l3-2 3 2 3-2 3 2 3-2V8z"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/><polyline points="14 2 14 8 20 8"/></svg>
const IconUser = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
const IconChat = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
const IconGlobe = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
const IconLogout = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>

const NAV = [
  { icon: <IconGrid />, label: 'Overview', href: '/dashboard' },
  { icon: <IconTrack />, label: 'Tracking Dashboard', href: '/dashboard#tracking-dashboard' },
  { icon: <IconReceipt />, label: 'Invoices', href: '/dashboard/invoices' },
  { icon: <IconDoc />, label: 'Official MOU', href: '/mou?from=dashboard' },
  { icon: <IconUser />, label: 'Profile', href: '/dashboard/profile' },
]

export default function DashboardSidebar({ user, onChatSupportClick, onClose }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const handleLogout = async () => { await fetch('/api/auth/logout', { method: 'POST' }); router.push('/') }
  const initials = user?.fullname?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'

  return (
    <aside className="dash-sidebar" style={{ width: 236, height: '100vh', background: '#FFFFFF', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, borderRight: '1px solid #E2E8F0', zIndex: 30, overflowY: 'auto', boxShadow: '2px 0 20px rgba(23,43,69,0.05)' }}>
      {/* Official Karya Saarthi Brand Gradient Strip */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: 3.5, height: '100%', background: 'linear-gradient(180deg, #172B45 0%, #159B83 55%, #F2A900 100%)' }} />

      {/* Logo */}
      <div style={{ padding: '22px 20px 18px 20px', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 11, border: '1px solid #E2E8F0', background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 3, boxShadow: '0 2px 6px rgba(23,43,69,0.08)' }}>
          <Image src="/images/karyasaarthi.png" alt="Logo" width={26} height={26} style={{ objectFit: 'contain' }} />
        </div>
        <div>
          <p style={{ fontSize: 14.5, fontWeight: 800, color: '#172B45', letterSpacing: '-0.3px', lineHeight: 1.2 }}>Karya Saarthi</p>
          <p style={{ fontSize: 10, color: '#159B83', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase' }}>Client Workspace</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '14px 12px' }}>
        {NAV.map(item => {
          const active = pathname === item.href || (item.href === '/mou?from=dashboard' && pathname === '/mou')
          return (
            <Link key={item.href} href={item.href} onClick={onClose} className={active ? 'ks-side-link active' : 'ks-side-link'} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              borderRadius: 12, marginBottom: 4, textDecoration: 'none', fontSize: 13,
              fontWeight: active ? 700 : 600, letterSpacing: '-0.1px',
              color: active ? '#FFFFFF' : '#475569',
              background: active ? 'linear-gradient(135deg, #172B45 0%, #159B83 100%)' : 'transparent',
              boxShadow: active ? '0 6px 14px rgba(21,155,131,0.24)' : 'none',
            }}>
              <span className="ks-side-icon" style={{ color: active ? '#F2A900' : '#159B83', flexShrink: 0, display: 'flex' }}>{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
        {onChatSupportClick && (
          <button onClick={onChatSupportClick} className="ks-side-link ks-side-chat" style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
            borderRadius: 12, marginBottom: 4, border: 'none', background: 'transparent', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, color: '#475569', textAlign: 'left',
          }}>
            <span className="ks-side-icon" style={{ color: '#2563EB', flexShrink: 0, display: 'flex' }}><IconChat /></span>
            Chat Support
          </button>
        )}

        {/* Create Account Link */}
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px dashed #E2E8F0' }}>
          <Link href="/signup" onClick={onClose} className="ks-side-signup-btn" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
            padding: '9px 12px', borderRadius: 12, textDecoration: 'none',
            fontSize: 12, fontWeight: 800, color: '#0F766E',
            background: 'linear-gradient(135deg, #ECFDF5 0%, #EFF6FF 100%)',
            border: '1px solid #A7F3D0',
            boxShadow: '0 2px 8px rgba(21,155,131,0.08)',
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 13 }}>←</span>
              <span>Create Account</span>
            </span>
            <span style={{ fontSize: 9.5, fontWeight: 800, background: 'linear-gradient(135deg,#159B83,#F2A900)', color: '#FFFFFF', padding: '2px 7px', borderRadius: 999 }}>
              + NEW
            </span>
          </Link>
        </div>
      </nav>

      {/* Footer (extra bottom padding clears floating WhatsApp widget cleanly) */}
      <div style={{ padding: '12px 12px 86px', borderTop: '1px solid #F1F5F9', background: '#F8FAFC' }}>
        <Link href="/" onClick={onClose} className="ks-side-link" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', borderRadius: 10, textDecoration: 'none', fontSize: 12.5, fontWeight: 600, color: '#475569', marginBottom: 2 }}>
          <span style={{ display: 'flex', flexShrink: 0, color: '#159B83' }}><IconGlobe /></span>View Website
        </Link>
        <button onClick={handleLogout} className="ks-side-logout" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 12px', borderRadius: 10, border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 12.5, fontWeight: 700, color: '#DC2626', textAlign: 'left' }}>
          <span style={{ display: 'flex', flexShrink: 0 }}><IconLogout /></span>Sign Out
        </button>
        {user && (
          <div className="ks-side-profile" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '10px 12px', borderRadius: 12, marginTop: 10, background: '#FFFFFF', border: '1px solid #E2E8F0', boxShadow: '0 2px 10px rgba(23,43,69,0.05)' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#172B45,#159B83)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11.5, fontWeight: 800, color: '#fff', flexShrink: 0, boxShadow: '0 2px 6px rgba(21,155,131,0.28)' }}>{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#172B45', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.fullname}</p>
              <p style={{ fontSize: 10.5, fontFamily: 'monospace', color: '#159B83', fontWeight: 800, letterSpacing: '0.04em' }}>
                {user.client_number || (user.id ? `KS-CLI-${String(user.id).padStart(5, '0')}` : user.email)}
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .ks-side-link {
          transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-side-link:not(.active):hover {
          background: #F0FDF9 !important;
          color: #172B45 !important;
          transform: translateX(4px);
        }
        .ks-side-chat:hover {
          background: #EFF6FF !important;
          color: #1D4ED8 !important;
          transform: translateX(4px);
        }
        .ks-side-signup-btn {
          transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .ks-side-signup-btn:hover {
          background: linear-gradient(135deg, #172B45 0%, #159B83 100%) !important;
          color: #FFFFFF !important;
          border-color: #159B83 !important;
          transform: translateX(4px);
          box-shadow: 0 4px 14px rgba(21,155,131,0.25) !important;
        }
        .ks-side-logout {
          transition: all 180ms ease;
        }
        .ks-side-logout:hover {
          background: #FEF2F2 !important;
          transform: translateX(3px);
        }
        .ks-side-profile {
          transition: all 200ms ease;
        }
        .ks-side-profile:hover {
          border-color: #159B83 !important;
          box-shadow: 0 6px 16px rgba(21,155,131,0.12) !important;
        }
      `}</style>
    </aside>
  )
}
