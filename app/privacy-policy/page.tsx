/**
 * Legacy URL Alias Handler: /privacy-policy -> /privacypolicy
 * 
 * Provides an App Router level permanent redirect (308) to ensure any external
 * backlinks, legacy bookmarks, or search engine hits seamlessly resolve to the
 * official canonical route (/privacypolicy) without 404 broken link errors.
 */

import { permanentRedirect } from 'next/navigation'

export default function PrivacyPolicyPage() {
  permanentRedirect('/privacypolicy')
}
