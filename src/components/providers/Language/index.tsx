'use client'

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({
  children,
  initialLocale,
}: {
  children: ReactNode
  initialLocale?: Locale
}) => {
  const [locale, setLocale] = useState<Locale>(initialLocale || 'en')

  useEffect(() => {
    // Sync with initial locale from server
    if (initialLocale) {
      setLocale(initialLocale)
    }
  }, [initialLocale])

  useEffect(() => {
    // Save locale to localStorage
    localStorage.setItem('locale', locale)
  }, [locale])

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>
  )
}

export const useLocale = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LanguageProvider')
  }
  return context
}
