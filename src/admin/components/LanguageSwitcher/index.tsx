'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useLocale } from '@/components/providers/Language'
import { useEffect } from 'react'

export const LanguageSwitcher = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { locale, setLocale } = useLocale()

  // Sync locale with URL on mount
  useEffect(() => {
    const segments = pathname.split('/')
    if (segments[1] === 'en' || segments[1] === 'zh-TW') {
      setLocale(segments[1])
    } else {
      setLocale('en') // Default to English
    }
  }, [pathname, setLocale])

  const switchLanguage = (newLocale: Locale) => {
    setLocale(newLocale)

    // Update URL with new locale
    const segments = pathname.split('/')
    if (segments[1] === 'en' || segments[1] === 'zh-TW') {
      // Replace existing locale
      segments[1] = newLocale
    } else {
      // Add locale to path
      segments.splice(1, 0, newLocale)
    }

    const newPath = segments.join('/')
    router.push(newPath)
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1 rounded text-sm transition-colors ${
          locale === 'en' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        English
      </button>
      <button
        onClick={() => switchLanguage('zh-TW')}
        className={`px-3 py-1 rounded text-sm transition-colors ${
          locale === 'zh-TW'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        中文
      </button>
    </div>
  )
}
