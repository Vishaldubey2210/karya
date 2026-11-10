/**
 * Referral & Influencer Code Generation Utilities for Karya Saarthi
 *
 * Supports 3 designated code formats:
 * 1. Students / Normal Users: Name + Number (e.g. KS-RAHUL77, AMIT50, KS-PRIYA9, SNEHA25)
 * 2. Influencers: Name + Discount (e.g. TECHGURU20, VLOG10, FITNESS500, STUDY15, DAMINI20)
 * 3. Pure System Generated: Random & Secure (e.g. KS-8X4Y, KS-M2N5, KS-7Q9Z, KS-4T6W)
 */

export type CodeStyle = 'student' | 'influencer' | 'random' | 'custom'

/**
 * Generates pure system-generated random code (4 alphanumeric chars, uppercase)
 * e.g. KS-8X4Y, KS-M2N5, KS-7Q9Z, KS-4T6W
 */
export function generateRandomCode(prefix = 'KS'): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ' // Clean charset without 0/O or 1/I
  let segment = ''
  for (let i = 0; i < 4; i++) {
    segment += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `${prefix}-${segment}`
}

/**
 * Generates Student / Normal User code: Name + Number
 * e.g. KS-RAHUL77, AMIT50, KS-PRIYA9, SNEHA25, KS-DAMINI50
 */
export function generateStudentCode(fullNameOrFirst: string, style: 'prefix' | 'direct' = 'prefix'): string {
  const firstName = fullNameOrFirst.trim().split(' ')[0] || 'USER'
  const cleanName = firstName.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 8) || 'USER'
  const popularNumbers = [50, 77, 25, 9, 99, 10, 20]
  const num = popularNumbers[Math.floor(Math.random() * popularNumbers.length)]

  if (style === 'direct') {
    return `${cleanName}${num}` // e.g. AMIT50, SNEHA25
  }
  return `KS-${cleanName}${num}` // e.g. KS-RAHUL77, KS-PRIYA9, KS-DAMINI50
}

/**
 * Generates Influencer code: Name / Handle / Niche + Discount
 * e.g. TECHGURU20, VLOG10, FITNESS500, STUDY15, DAMINI20
 */
export function generateInfluencerCode(
  nameOrHandle: string,
  options?: { discount?: string; niche?: string }
): string {
  const discount = options?.discount || '20'
  const source = nameOrHandle.trim().replace(/^@/, '') || options?.niche || 'CREATOR'
  const firstWord = source.split(' ')[0] || 'CREATOR'
  const clean = firstWord.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 10) || 'CREATOR'

  return `${clean}${discount}`
}

/**
 * Returns all three style suggestions for a user so they can switch between them with 1-click
 */
export function generateAllCodeStyles(nameOrHandle: string, options?: { discount?: string; niche?: string }) {
  const student = generateStudentCode(nameOrHandle, 'prefix') // e.g. KS-DAMINI50
  const studentDirect = generateStudentCode(nameOrHandle, 'direct') // e.g. DAMINI50
  const influencer = generateInfluencerCode(nameOrHandle, options) // e.g. DAMINI20
  const random = generateRandomCode('KS') // e.g. KS-8X4Y

  return {
    student,
    studentDirect,
    influencer,
    random,
  }
}
