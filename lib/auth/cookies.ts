export function getAuthCookieDomain(host: string | null): string | undefined {
  const hostname = host?.split(',')[0].trim().split(':')[0].toLowerCase()
  if (hostname === 'karyasaarthi.com' || hostname?.endsWith('.karyasaarthi.com')) {
    return '.karyasaarthi.com'
  }
}
