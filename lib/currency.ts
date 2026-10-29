// Centralized Currency & Exchange Rate System for Karya Saarthi
// Base currency: USD (1.0)
// Real-world benchmark market exchange rates with clean localized rounding

export interface CurrencyConfig {
  code: string
  symbol: string
  name: string
  rate: number // 1 USD = rate units of this currency
  flag: string
  roundingStep?: number
  symbolPosition?: 'prefix' | 'suffix'
}

export const CURRENCIES_MAP: Record<string, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    rate: 1.0,
    flag: '🇺🇸',
    roundingStep: 1,
    symbolPosition: 'prefix',
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    rate: 86.5,
    flag: '🇮🇳',
    roundingStep: 50, // Rounds to nearest ₹50 for clean corporate milestone quotes
    symbolPosition: 'prefix',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    rate: 0.79,
    flag: '🇬🇧',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    rate: 0.94,
    flag: '🇪🇺',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  CAD: {
    code: 'CAD',
    symbol: 'C$',
    name: 'Canadian Dollar',
    rate: 1.41,
    flag: '🇨🇦',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    name: 'Australian Dollar',
    rate: 1.56,
    flag: '🇦🇺',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  AED: {
    code: 'AED',
    symbol: 'AED ',
    name: 'UAE Dirham',
    rate: 3.67,
    flag: '🇦🇪',
    roundingStep: 10,
    symbolPosition: 'prefix',
  },
  SAR: {
    code: 'SAR',
    symbol: 'SAR ',
    name: 'Saudi Riyal',
    rate: 3.75,
    flag: '🇸🇦',
    roundingStep: 10,
    symbolPosition: 'prefix',
  },
  SGD: {
    code: 'SGD',
    symbol: 'S$',
    name: 'Singapore Dollar',
    rate: 1.34,
    flag: '🇸🇬',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  JPY: {
    code: 'JPY',
    symbol: '¥',
    name: 'Japanese Yen',
    rate: 154.0,
    flag: '🇯🇵',
    roundingStep: 100,
    symbolPosition: 'prefix',
  },
  CHF: {
    code: 'CHF',
    symbol: 'CHF ',
    name: 'Swiss Franc',
    rate: 0.89,
    flag: '🇨🇭',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  NZD: {
    code: 'NZD',
    symbol: 'NZ$',
    name: 'New Zealand Dollar',
    rate: 1.72,
    flag: '🇳🇿',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  CNY: {
    code: 'CNY',
    symbol: '¥',
    name: 'Chinese Yuan',
    rate: 7.26,
    flag: '🇨🇳',
    roundingStep: 10,
    symbolPosition: 'prefix',
  },
  PKR: {
    code: 'PKR',
    symbol: 'Rs ',
    name: 'Pakistani Rupee',
    rate: 278.0,
    flag: '🇵🇰',
    roundingStep: 100,
    symbolPosition: 'prefix',
  },
  BDT: {
    code: 'BDT',
    symbol: '৳',
    name: 'Bangladeshi Taka',
    rate: 120.0,
    flag: '🇧🇩',
    roundingStep: 50,
    symbolPosition: 'prefix',
  },
  NPR: {
    code: 'NPR',
    symbol: 'रू ',
    name: 'Nepalese Rupee',
    rate: 138.0,
    flag: '🇳🇵',
    roundingStep: 50,
    symbolPosition: 'prefix',
  },
  MYR: {
    code: 'MYR',
    symbol: 'RM ',
    name: 'Malaysian Ringgit',
    rate: 4.45,
    flag: '🇲🇾',
    roundingStep: 5,
    symbolPosition: 'prefix',
  },
  IDR: {
    code: 'IDR',
    symbol: 'Rp ',
    name: 'Indonesian Rupiah',
    rate: 16000.0,
    flag: '🇮🇩',
    roundingStep: 10000,
    symbolPosition: 'prefix',
  },
  BRL: {
    code: 'BRL',
    symbol: 'R$',
    name: 'Brazilian Real',
    rate: 5.75,
    flag: '🇧🇷',
    roundingStep: 10,
    symbolPosition: 'prefix',
  },
  ZAR: {
    code: 'ZAR',
    symbol: 'R ',
    name: 'South African Rand',
    rate: 18.2,
    flag: '🇿🇦',
    roundingStep: 20,
    symbolPosition: 'prefix',
  },
  KRW: {
    code: 'KRW',
    symbol: '₩',
    name: 'South Korean Won',
    rate: 1390.0,
    flag: '🇰🇷',
    roundingStep: 1000,
    symbolPosition: 'prefix',
  },
  QAR: {
    code: 'QAR',
    symbol: 'QAR ',
    name: 'Qatari Riyal',
    rate: 3.64,
    flag: '🇶🇦',
    roundingStep: 10,
    symbolPosition: 'prefix',
  },
  KWD: {
    code: 'KWD',
    symbol: 'KD ',
    name: 'Kuwaiti Dinar',
    rate: 0.31,
    flag: '🇰🇼',
    roundingStep: 1,
    symbolPosition: 'prefix',
  },
}

// Popular primary currencies for quick tabs & pills
export const POPULAR_CURRENCIES: CurrencyConfig[] = [
  CURRENCIES_MAP.INR,
  CURRENCIES_MAP.USD,
  CURRENCIES_MAP.GBP,
  CURRENCIES_MAP.EUR,
  CURRENCIES_MAP.CAD,
  CURRENCIES_MAP.AUD,
  CURRENCIES_MAP.AED,
  CURRENCIES_MAP.SGD,
  CURRENCIES_MAP.SAR,
  CURRENCIES_MAP.JPY,
]

// Country code to default currency code mapping
export const COUNTRY_TO_CURRENCY: Record<string, string> = {
  IN: 'INR',
  US: 'USD',
  GB: 'GBP',
  UK: 'GBP',
  CA: 'CAD',
  AU: 'AUD',
  AE: 'AED',
  SA: 'SAR',
  SG: 'SGD',
  JP: 'JPY',
  DE: 'EUR',
  FR: 'EUR',
  IT: 'EUR',
  ES: 'EUR',
  NL: 'EUR',
  IE: 'EUR',
  CH: 'CHF',
  NZ: 'NZD',
  CN: 'CNY',
  PK: 'PKR',
  BD: 'BDT',
  NP: 'NPR',
  MY: 'MYR',
  ID: 'IDR',
  BR: 'BRL',
  ZA: 'ZAR',
  KR: 'KRW',
  QA: 'QAR',
  KW: 'KWD',
}

/**
 * Extract clean USD number from any raw input string like "$450", "Starts $320", 450, etc.
 */
export function parsePriceUSD(val: number | string | undefined | null): number {
  if (val === undefined || val === null) return 0
  if (typeof val === 'number') return val
  const cleaned = val.replace(/[^0-9.]/g, '')
  const parsed = parseFloat(cleaned)
  return isNaN(parsed) ? 0 : parsed
}

/**
 * Get currency configuration by currency code
 */
export function getCurrencyConfig(code: string): CurrencyConfig {
  const upper = code ? code.toUpperCase().trim() : 'USD'
  if (CURRENCIES_MAP[upper]) {
    return CURRENCIES_MAP[upper]
  }
  // Fallback to USD with custom code if not in predefined map
  return {
    code: upper,
    symbol: `${upper} `,
    name: upper,
    rate: 1.0,
    flag: '🌐',
    roundingStep: 1,
    symbolPosition: 'prefix',
  }
}

/**
 * Map country code to its currency code
 */
export function getCurrencyForCountry(countryCode: string, countryCurrencyField?: string): string {
  if (countryCode && COUNTRY_TO_CURRENCY[countryCode.toUpperCase()]) {
    return COUNTRY_TO_CURRENCY[countryCode.toUpperCase()]
  }
  // Try extracting code from "INR (₹)" or "USD ($)"
  if (countryCurrencyField) {
    const match = countryCurrencyField.match(/^[A-Z]{3}/i)
    if (match) return match[0].toUpperCase()
  }
  return 'USD'
}

/**
 * Convert USD amount to target currency amount with clean corporate rounding
 */
export function convertPrice(amountInUSD: number | string, targetCurrencyCode: string = 'USD'): number {
  const usd = parsePriceUSD(amountInUSD)
  if (usd <= 0) return 0
  const cfg = getCurrencyConfig(targetCurrencyCode)
  const converted = usd * cfg.rate
  const step = cfg.roundingStep || 1
  return Math.round(converted / step) * step
}

/**
 * Convert USD price and format with localized currency symbol & thousand separators
 * e.g., formatPrice(280, 'INR') => "₹24,200"
 * e.g., formatPrice(280, 'USD') => "$280"
 * e.g., formatPrice(280, 'GBP') => "£220"
 */
export function convertAndFormatPrice(
  amountInUSD: number | string,
  targetCurrencyCode: string = 'USD'
): string {
  const usd = parsePriceUSD(amountInUSD)
  if (usd <= 0) return 'Custom Quote'

  const cfg = getCurrencyConfig(targetCurrencyCode)
  const converted = convertPrice(usd, targetCurrencyCode)
  
  // Format with standard locale comma grouping
  const formattedNumber = new Intl.NumberFormat('en-US').format(converted)

  if (cfg.symbolPosition === 'suffix') {
    return `${formattedNumber} ${cfg.symbol}`
  }
  return `${cfg.symbol}${formattedNumber}`
}
