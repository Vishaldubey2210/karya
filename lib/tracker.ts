/**
 * Karya Saarthi Website Activity Tracker
 * Detects visitor page views, CTA clicks, form starts and syncs with Unified CRM Backend.
 */

function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'server';
  let id = localStorage.getItem('ks_vid');
  if (!id) {
    id = 'vis_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    localStorage.setItem('ks_vid', id);
  }
  return id;
}

function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'server';
  let id = sessionStorage.getItem('ks_sid');
  if (!id) {
    id = 'ses_' + Math.random().toString(36).substring(2, 11);
    sessionStorage.setItem('ks_sid', id);
  }
  return id;
}

export interface ActivityPayload {
  action: string;
  page?: string;
  metadata?: Record<string, any>;
  email?: string;
  phone?: string;
  name?: string;
}

export function trackWebsiteEvent(payload: ActivityPayload) {
  if (typeof window === 'undefined') return;

  const body = {
    page: payload.page || window.location.pathname,
    action: payload.action,
    visitorId: getOrCreateVisitorId(),
    sessionId: getOrCreateSessionId(),
    email: payload.email,
    phone: payload.phone,
    name: payload.name,
    metadata: payload.metadata || {},
  };

  try {
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Fail silently in browser
  }
}

