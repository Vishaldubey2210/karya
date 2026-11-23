/**
 * Legacy URL Alias Handler: /privacy -> /privacypolicy
 * 
 * Provides an App Router level permanent redirect (308) to ensure any legacy
 * /privacy references or shortcuts automatically land on the official
 * canonical route (/privacypolicy) with zero 404 broken link errors.
 */

import { permanentRedirect } from 'next/navigation'

export default function PrivacyPage() {
  permanentRedirect('/privacypolicy')
}
