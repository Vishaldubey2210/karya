/**
 * Karya Saarthi CRM Bridge Client
 * Communicates with the Unified CRM Backend over secure REST APIs via JWT Bearer authentication.
 * Keeps architectures modular and avoids merging disparate databases.
 */

const CRM_API_URL = process.env.CRM_API_URL || 'http://localhost:8000/api/v1';
const CRM_BRIDGE_KEY = process.env.CRM_BRIDGE_KEY || 'ks_bridge_live_9a7d3f2e1c8b4e6a0d5c3b1e';

let cachedToken: string | null = null;
let tokenExpiresAt = 0;

/**
 * Obtains an Admin JWT access token using the CRM Bridge Secret.
 * Automatically caches token until near expiration.
 */
export async function getCrmAdminToken(): Promise<string> {
  const now = Date.now();
  if (cachedToken && tokenExpiresAt > now + 60000) {
    return cachedToken;
  }

  try {
    const res = await fetch(`${CRM_API_URL}/admin/bridge/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bridgeSecret: CRM_BRIDGE_KEY }),
      cache: 'no-store',
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Failed to obtain CRM Admin Token (${res.status}): ${err}`);
    }

    const json = await res.json();
    const data = json.data !== undefined ? json.data : json;
    cachedToken = data.accessToken;
    // Set expiry to 6 days (token is valid for 7 days)
    tokenExpiresAt = now + 6 * 24 * 60 * 60 * 1000;
    return cachedToken as string;
  } catch (error) {
    console.error('[CRM Bridge] Token retrieval error:', error);
    throw error;
  }
}

/**
 * Performs authenticated REST API request to CRM Backend.
 */
export async function crmFetch<T = any>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = await getCrmAdminToken();
  const url = `${CRM_API_URL}${path.startsWith('/') ? path : `/${path}`}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
    ...(options.headers as Record<string, string>),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    let parsedError;
    try {
      parsedError = JSON.parse(errorBody);
    } catch {
      parsedError = { message: errorBody };
    }
    throw new Error(parsedError.message || `CRM API error (${response.status})`);
  }

  const json = await response.json();
  return (json.data !== undefined ? json.data : json) as T;
}

/**
 * Logs visitor actions from www.karyasaarthi.com directly to CRM Interactions.
 */
export async function logWebsiteActivity(activity: {
  page: string;
  action: string;
  email?: string;
  phone?: string;
  name?: string;
  visitorId?: string;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  metadata?: Record<string, any>;
}) {
  try {
    const url = `${CRM_API_URL}/admin/bridge/activity`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-bridge-api-key': CRM_BRIDGE_KEY,
      },
      body: JSON.stringify({
        ...activity,
        surface: 'SITE_COM',
      }),
      cache: 'no-store',
    });
    const json = await res.json();
    return json.data !== undefined ? json.data : json;
  } catch (err) {
    console.warn('[CRM Bridge] Activity logging fallback:', err);
    return { success: false };
  }
}

/**
 * Ingests a new Lead into the Unified CRM with automatic Person identity resolution.
 */
export async function createCrmLead(leadData: {
  name: string;
  email?: string;
  phone?: string;
  source?: string;
  service_interest?: string;
  budget?: number;
  stage?: string;
  priority?: string;
  segment?: string;
  pillar?: string;
  notes?: string;
  next_followup?: string;
  assigned_to?: string;
  score?: number;
}) {
  return crmFetch('/admin/bridge/leads', {
    method: 'POST',
    body: JSON.stringify(leadData),
  });
}

/**
 * Fetches filtered leads from Unified CRM.
 */
export async function getCrmLeads(params: URLSearchParams | string) {
  const queryStr = typeof params === 'string' ? params : params.toString();
  return crmFetch(`/admin/bridge/leads?${queryStr}`, {
    method: 'GET',
    cache: 'no-store',
  });
}

/**
 * Updates a lead stage or notes in Unified CRM.
 */
export async function updateCrmLead(id: string | number, updateData: any) {
  return crmFetch(`/admin/bridge/leads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updateData),
  });
}

/**
 * Fetches unified persons from CRM database.
 */
export async function getCrmUsers(params: URLSearchParams | string) {
  const queryStr = typeof params === 'string' ? params : params.toString();
  return crmFetch(`/admin/bridge/users?${queryStr}`, {
    method: 'GET',
    cache: 'no-store',
  });
}
