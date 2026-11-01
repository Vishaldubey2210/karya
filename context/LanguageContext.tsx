'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { CountryInfo, COUNTRIES_DATA, getCountryByCode } from '@/lib/countriesData'
import { LanguageCode, LanguageOption, SUPPORTED_LANGUAGES, TRANSLATIONS } from '@/lib/translations'

interface LanguageContextType {
  country: CountryInfo
  language: LanguageCode
  dir: 'ltr' | 'rtl'
  setCountry: (countryCode: string) => void
  setLanguage: (langCode: LanguageCode) => void
  t: (key: string, fallback?: string) => string
  availableLanguages: LanguageOption[]
  isCountryModalOpen: boolean
  setIsCountryModalOpen: (open: boolean) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Default to India or US as appropriate. Let's make sure it detects or defaults cleanly.
const DEFAULT_COUNTRY = getCountryByCode('US')
const DEFAULT_LANGUAGE: LanguageCode = 'en'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<CountryInfo>(DEFAULT_COUNTRY)
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE)
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Initialize from localStorage or default
  useEffect(() => {
    try {
      const savedCountryCode = localStorage.getItem('karya_country')
      const savedLang = localStorage.getItem('karya_lang') as LanguageCode | null

      if (savedCountryCode) {
        const found = getCountryByCode(savedCountryCode)
        if (found) {
          setCountryState(found)
          // Automatically align language to country's default language
          const matchingLang = SUPPORTED_LANGUAGES.find(l => l.code === found.defaultLanguage)
          if (matchingLang) {
            setLanguageState(matchingLang.code)
          }
        }
      } else if (savedLang && SUPPORTED_LANGUAGES.some(l => l.code === savedLang)) {
        setLanguageState(savedLang)
      }
    } catch {
      // fallback
    }
    setMounted(true)
  }, [])

  // Sync dir and lang on <html> element
  const currentLangObj = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[0]
  const currentDir = currentLangObj.dir

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', currentDir)
      document.documentElement.setAttribute('lang', language)
    }
  }, [language, currentDir])

  const setCountry = (countryCode: string) => {
    const nextCountry = getCountryByCode(countryCode)
    setCountryState(nextCountry)
    try {
      localStorage.setItem('karya_country', nextCountry.code)
    } catch {}

    // Automatically change website language according to selected country!
    // India -> English, USA -> English, Pakistan -> Urdu, China -> Chinese, etc.
    const targetLang = (nextCountry.defaultLanguage || 'en') as LanguageCode
    if (SUPPORTED_LANGUAGES.some(l => l.code === targetLang)) {
      setLanguageState(targetLang)
      try {
        localStorage.setItem('karya_lang', targetLang)
      } catch {}
    }

    // Google Translate auto-sync for 100% full-site translation
    try {
      if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        const gtLang = targetLang === 'zh' ? 'zh-CN' : targetLang
        const cookieVal = targetLang === 'en' ? '' : `/auto/${gtLang}`
        document.cookie = `googtrans=${cookieVal}; path=/;`
        document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname};`

        const selectEl = document.querySelector('.goog-te-combo') as HTMLSelectElement | null
        if (selectEl) {
          selectEl.value = targetLang === 'en' ? '' : gtLang
          selectEl.dispatchEvent(new Event('change'))
        }
      }
    } catch {}
  }

  const setLanguage = (langCode: LanguageCode) => {
    if (SUPPORTED_LANGUAGES.some(l => l.code === langCode)) {
      setLanguageState(langCode)
      try {
        localStorage.setItem('karya_lang', langCode)
      } catch {}
    }
  }

  const t = (key: string, fallback?: string): string => {
    // 1. Try current language
    const currentDict = TRANSLATIONS[language]
    if (currentDict && currentDict[key]) {
      return currentDict[key]
    }
    // 2. Try English fallback
    const enDict = TRANSLATIONS.en
    if (enDict && enDict[key]) {
      return enDict[key]
    }
    // 3. Fallback or key
    return fallback !== undefined ? fallback : key
  }

  return (
    <LanguageContext.Provider
      value={{
        country,
        language,
        dir: currentDir,
        setCountry,
        setLanguage,
        t,
        availableLanguages: SUPPORTED_LANGUAGES,
        isCountryModalOpen,
        setIsCountryModalOpen,
      }}
    >
      <div dir={currentDir} className="w-full">
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
