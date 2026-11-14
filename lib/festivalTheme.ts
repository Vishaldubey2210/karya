// ─── Automated Festive Logo & Theme System for Karya Saarthi ───────────────────
// Controls festival-specific logo decorations (Santa hat, Diya, Gulal, Rakhi, etc.)
// Active strictly for a 2-day timeline around each festival, then auto-deactivates.

export interface FestivalConfig {
  id: string
  name: string
  hindiName: string
  greeting: string
  badgeText: string
  accentColor: string
  pillBg: string
  pillBorder: string
  decorType: 'christmas' | 'newyear' | 'holi' | 'diwali' | 'dussehra' | 'raksha-bandhan'
  isFixedDate?: boolean
  fixedRanges?: { startMonth: number; startDay: number; endMonth: number; endDay: number }[]
  years?: Record<number, { start: string; end: string }>
}

export const FESTIVAL_CALENDAR: FestivalConfig[] = [
  // 1. Christmas (Dec 24 - Dec 26: 2 days)
  {
    id: 'christmas',
    name: 'Christmas',
    hindiName: 'क्रिसमस',
    greeting: 'Merry Christmas! 🎄',
    badgeText: 'Christmas Special 🎅',
    accentColor: '#dc2626',
    pillBg: 'rgba(220, 38, 38, 0.08)',
    pillBorder: 'rgba(220, 38, 38, 0.25)',
    decorType: 'christmas',
    isFixedDate: true,
    fixedRanges: [{ startMonth: 12, startDay: 24, endMonth: 12, endDay: 26 }],
  },

  // 2. New Year (Dec 31 - Jan 2: 2 days)
  {
    id: 'newyear',
    name: 'New Year',
    hindiName: 'न्यू ईयर',
    greeting: 'Happy New Year! 🎉',
    badgeText: 'Happy New Year 🎆',
    accentColor: '#f59e0b',
    pillBg: 'rgba(245, 158, 11, 0.1)',
    pillBorder: 'rgba(245, 158, 11, 0.3)',
    decorType: 'newyear',
    isFixedDate: true,
    fixedRanges: [
      { startMonth: 12, startDay: 31, endMonth: 12, endDay: 31 },
      { startMonth: 1, startDay: 1, endMonth: 1, endDay: 2 },
    ],
  },

  // 3. Holi (Spring Lunar Festival: 2 days window)
  {
    id: 'holi',
    name: 'Holi',
    hindiName: 'होली',
    greeting: 'Happy Holi! 🎨',
    badgeText: 'Happy Holi 🎨',
    accentColor: '#ec4899',
    pillBg: 'rgba(236, 72, 153, 0.1)',
    pillBorder: 'rgba(236, 72, 153, 0.3)',
    decorType: 'holi',
    years: {
      2025: { start: '2025-03-13', end: '2025-03-15' },
      2026: { start: '2026-03-03', end: '2026-03-05' },
      2027: { start: '2027-03-21', end: '2027-03-23' },
      2028: { start: '2028-03-10', end: '2028-03-12' },
      2029: { start: '2029-02-28', end: '2029-03-02' },
      2030: { start: '2030-03-19', end: '2030-03-21' },
    },
  },

  // 4. Raksha Bandhan (August Shravana Purnima: 2 days window)
  {
    id: 'raksha-bandhan',
    name: 'Raksha Bandhan',
    hindiName: 'रक्षाबंधन',
    greeting: 'Happy Raksha Bandhan! 🪢',
    badgeText: 'Happy Rakhi 🪢',
    accentColor: '#b91c1c',
    pillBg: 'rgba(185, 28, 28, 0.08)',
    pillBorder: 'rgba(185, 28, 28, 0.25)',
    decorType: 'raksha-bandhan',
    years: {
      2025: { start: '2025-08-08', end: '2025-08-10' },
      2026: { start: '2026-08-27', end: '2026-08-29' },
      2027: { start: '2027-08-16', end: '2027-08-18' },
      2028: { start: '2028-08-04', end: '2028-08-06' },
      2029: { start: '2029-08-24', end: '2029-08-26' },
      2030: { start: '2030-08-13', end: '2030-08-15' },
    },
  },

  // 5. Dussehra / Vijayadashami (October: 2 days window)
  {
    id: 'dussehra',
    name: 'Dussehra',
    hindiName: 'दशहरा',
    greeting: 'Happy Dussehra! 🏹',
    badgeText: 'Happy Dussehra 🏹',
    accentColor: '#ea580c',
    pillBg: 'rgba(234, 88, 12, 0.08)',
    pillBorder: 'rgba(234, 88, 12, 0.25)',
    decorType: 'dussehra',
    years: {
      2025: { start: '2025-10-01', end: '2025-10-03' },
      2026: { start: '2026-10-19', end: '2026-10-21' },
      2027: { start: '2027-10-09', end: '2027-10-11' },
      2028: { start: '2028-09-28', end: '2028-09-30' },
      2029: { start: '2029-10-17', end: '2029-10-19' },
      2030: { start: '2030-10-06', end: '2030-10-08' },
    },
  },

  // 6. Diwali / Deepavali (Oct/Nov Kartik Amavasya: 2 days window)
  {
    id: 'diwali',
    name: 'Diwali',
    hindiName: 'दिवाली',
    greeting: 'Happy Diwali! 🪔',
    badgeText: 'Happy Diwali 🪔',
    accentColor: '#d97706',
    pillBg: 'rgba(217, 119, 6, 0.1)',
    pillBorder: 'rgba(217, 119, 6, 0.3)',
    decorType: 'diwali',
    years: {
      2025: { start: '2025-10-19', end: '2025-10-21' },
      2026: { start: '2026-11-07', end: '2026-11-09' },
      2027: { start: '2027-10-28', end: '2027-10-30' },
      2028: { start: '2028-10-16', end: '2028-10-18' },
      2029: { start: '2029-11-04', end: '2029-11-06' },
      2030: { start: '2030-10-25', end: '2030-10-27' },
    },
  },
]

/**
 * Checks if current date falls within any active 2-day festival window.
 * Supports manual override via ?festival=christmas or ?festival=diwali for easy QA/testing.
 */
export function getActiveFestival(date: Date = new Date(), overrideId?: string | null): FestivalConfig | null {
  if (overrideId) {
    const matched = FESTIVAL_CALENDAR.find(
      (f) => f.id.toLowerCase() === overrideId.toLowerCase() || f.name.toLowerCase() === overrideId.toLowerCase()
    )
    if (matched) return matched
  }

  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  const dateStr = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`

  for (const fest of FESTIVAL_CALENDAR) {
    if (fest.isFixedDate && fest.fixedRanges) {
      for (const r of fest.fixedRanges) {
        if (m === r.startMonth && d >= r.startDay && d <= r.endDay) {
          return fest
        }
      }
    } else if (fest.years && fest.years[y]) {
      const { start, end } = fest.years[y]
      if (dateStr >= start && dateStr <= end) {
        return fest
      }
    }
  }

  return null
}
