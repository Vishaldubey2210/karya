'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react'
import { CountryInfo, COUNTRIES_DATA, getCountryByCode } from '@/lib/countriesData'
import {
  CurrencyConfig,
  CURRENCIES_MAP,
  POPULAR_CURRENCIES,
  getCurrencyConfig,
  getCurrencyForCountry,
  convertPrice as baseConvertPrice,
  convertAndFormatPrice,
} from '@/lib/currency'

interface CurrencyContextType {
  country: CountryInfo
  currencyCode: string
  currencySymbol: string
  currencyConfig: CurrencyConfig
  formatPrice: (amountInUSD: number | string, customCurrency?: string) => string
  convertPrice: (amountInUSD: number | string, customCurrency?: string) => number
  setCountry: (countryCode: string) => void
  setCurrency: (currencyCode: string) => void
  popularCurrencies: CurrencyConfig[]
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

/**
 * Auto-detect user's default country based on browser timezone and locale
 */
function detectInitialCountryCode(): string {
  if (typeof window === 'undefined') return 'IN'

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    const tzLower = tz.toLowerCase()

    if (tzLower.includes('calcutta') || tzLower.includes('kolkata') || tzLower.includes('india')) {
      return 'IN'
    }
    if (tzLower.includes('london') || tzLower.includes('belfast')) {
      return 'GB'
    }
    if (tzLower.includes('sydney') || tzLower.includes('melbourne') || tzLower.includes('brisbane') || tzLower.includes('perth')) {
      return 'AU'
    }
    if (tzLower.includes('toronto') || tzLower.includes('vancouver') || tzLower.includes('montreal') || tzLower.includes('winnipeg')) {
      return 'CA'
    }
    if (tzLower.includes('dubai') || tzLower.includes('uae')) {
      return 'AE'
    }
    if (tzLower.includes('riyadh')) {
      return 'SA'
    }
    if (tzLower.includes('singapore')) {
      return 'SG'
    }
    if (tzLower.includes('tokyo')) {
      return 'JP'
    }
    if (tzLower.includes('berlin') || tzLower.includes('paris') || tzLower.includes('rome') || tzLower.includes('madrid') || tzLower.includes('amsterdam') || tzLower.includes('brussels') || tzLower.includes('vienna')) {
      return 'DE'
    }
    if (tzLower.includes('new_york') || tzLower.includes('los_angeles') || tzLower.includes('chicago') || tzLower.includes('denver') || tzLower.includes('phoenix')) {
      return 'US'
    }
  } catch {}

  return 'IN'
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<CountryInfo>(() => getCountryByCode('IN'))
  const [currencyCode, setCurrencyCodeState] = useState<string>('INR')
  const [mounted, setMounted] = useState(false)

  // Initialize from localStorage or Auto-Detect on first visit
  useEffect(() => {
    try {
      const savedCountryCode = localStorage.getItem('karya_country')
      const savedCurrency = localStorage.getItem('karya_currency')

      if (savedCountryCode) {
        const found = getCountryByCode(savedCountryCode)
        setCountryState(found)
        if (savedCurrency) {
          setCurrencyCodeState(savedCurrency.toUpperCase())
        } else {
          setCurrencyCodeState(getCurrencyForCountry(found.code, found.currency))
        }
      } else {
        // Auto-detect country based on browser timezone
        const autoCode = detectInitialCountryCode()
        const detected = getCountryByCode(autoCode)
        const autoCurrency = getCurrencyForCountry(detected.code, detected.currency)

        setCountryState(detected)
        setCurrencyCodeState(autoCurrency)

        localStorage.setItem('karya_country', detected.code)
        localStorage.setItem('karya_currency', autoCurrency)
      }
    } catch {
      // Fallback safe default
    }
    setMounted(true)
  }, [])

  // Switch country and align default currency
  const setCountry = (countryCode: string) => {
    const nextCountry = getCountryByCode(countryCode)
    const nextCurrency = getCurrencyForCountry(nextCountry.code, nextCountry.currency)

    setCountryState(nextCountry)
    setCurrencyCodeState(nextCurrency)

    try {
      localStorage.setItem('karya_country', nextCountry.code)
      localStorage.setItem('karya_currency', nextCurrency)
    } catch {}
  }

  // Explicitly switch currency independent of country if desired
  const setCurrency = (code: string) => {
    const upper = code.toUpperCase().trim()
    setCurrencyCodeState(upper)
    try {
      localStorage.setItem('karya_currency', upper)
    } catch {}
  }

  const currencyConfig = useMemo(() => {
    return getCurrencyConfig(currencyCode)
  }, [currencyCode])

  const formatPrice = (amountInUSD: number | string, customCurrency?: string): string => {
    return convertAndFormatPrice(amountInUSD, customCurrency || currencyCode)
  }

  const convertPrice = (amountInUSD: number | string, customCurrency?: string): number => {
    return baseConvertPrice(amountInUSD, customCurrency || currencyCode)
  }

  return (
    <CurrencyContext.Provider
      value={{
        country,
        currencyCode,
        currencySymbol: currencyConfig.symbol,
        currencyConfig,
        formatPrice,
        convertPrice,
        setCountry,
        setCurrency,
        popularCurrencies: POPULAR_CURRENCIES,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return context
}
