# Implementasi Localization di Japan Foundation

## Overview

Localization telah berhasil diimplementasikan pada semua collections dan globals. Berikut adalah panduan untuk menggunakan fitur localization di frontend.

## Collections yang Sudah Di-localize

### 1. Pages Collection

- **title**: Judul halaman (localized)
- **hero.richText**: Konten hero (localized)
- **hero.links[].link.label**: Label link di hero (localized)

### 2. Posts Collection

- **title**: Judul post (localized)
- **content**: Konten post (localized)

### 3. Categories Collection

- **title**: Nama kategori (localized)

### 4. Media Collection

- **alt**: Alt text untuk gambar (localized)
- **caption**: Caption gambar (localized)

### 5. Header & Footer Globals

- **navItems[].link.label**: Label navigasi (localized)

## Implementasi Frontend

### 1. Mengambil Data dengan Locale

Untuk mengambil data dengan locale tertentu, tambahkan parameter `locale` pada query:

```typescript
// Contoh untuk Posts
const posts = await payload.find({
  collection: 'posts',
  locale: 'zh-TW', // atau 'en'
  draft: false,
  limit: 12,
  overrideAccess: false,
})

// Contoh untuk Pages
const page = await payload.find({
  collection: 'pages',
  locale: 'zh-TW',
  where: {
    slug: {
      equals: slug,
    },
  },
})
```

### 2. Update Query Functions

Update fungsi `queryPostBySlug` dan `queryPageBySlug` untuk mendukung locale:

```typescript
// src/app/(frontend)/posts/[slug]/page.tsx
const queryPostBySlug = cache(
  async ({ slug, locale = 'en' }: { slug: string; locale?: string }) => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'posts',
      locale, // Tambahkan parameter locale
      draft,
      limit: 1,
      overrideAccess: draft,
      pagination: false,
      where: {
        slug: {
          equals: slug,
        },
      },
    })

    return result.docs?.[0] || null
  },
)
```

### 3. Language Switcher Component

Buat komponen untuk switch bahasa:

```typescript
// src/components/LanguageSwitcher/index.tsx
'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useLocale } from '@/providers/Language'

export const LanguageSwitcher = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { locale, setLocale } = useLocale()

  const switchLanguage = (newlocale: Locale) => {
    setLocale(newLocale)
    // Update URL atau redirect ke halaman dengan locale yang baru
    router.push(`/${newLocale}${pathname}`)
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => switchLanguage('en')}
        className={locale === 'en' ? 'font-bold' : ''}
      >
        English
      </button>
      <button
        onClick={() => switchLanguage('zh-TW')}
        className={locale === 'zh-TW' ? 'font-bold' : ''}
      >
        中文
      </button>
    </div>
  )
}
```

### 4. Language Provider

Buat context untuk mengelola locale:

```typescript
// src/providers/Language/index.tsx
'use client'

import { createContext, useContext, useState, useEffect } from 'react'

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocale] = useState('en')

  useEffect(() => {
    // Load saved locale from localStorage
    const savedLocale = localStorage.getItem('locale')
    if (savedLocale) {
      setLocale(savedLocale)
    }
  }, [])

  useEffect(() => {
    // Save locale to localStorage
    localStorage.setItem('locale', locale)
  }, [locale])

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLocale = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LanguageProvider')
  }
  return context
}
```

### 5. Update Layout untuk Support Locale

Update layout utama untuk include LanguageProvider:

```typescript
// src/app/(frontend)/layout.tsx
import { LanguageProvider } from '@/providers/Language'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
```

### 6. URL Structure untuk Localization

Untuk URL yang mendukung locale, gunakan struktur seperti:

- `/en/posts/my-post` (English)
- `/zh-TW/posts/my-post` (Chinese Traditional)

Atau gunakan subdomain:

- `en.yoursite.com/posts/my-post`
- `zh.yoursite.com/posts/my-post`

### 7. Middleware untuk Locale Detection

Buat middleware untuk detect locale dari URL:

```typescript
// src/middleware.ts
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const pathnameIsMissingLocale = ['en', 'zh-TW'].every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  )

  if (pathnameIsMissingLocale) {
    // Redirect to default locale
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url))
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
```

## Testing Localization

### 1. Test di Admin Panel

1. Buka admin panel Payload
2. Buat/edit Pages, Posts, atau Categories
3. Perhatikan ada dropdown untuk switch bahasa
4. Isi konten dalam bahasa yang berbeda

### 2. Test di Frontend

1. Pastikan data diambil dengan locale yang benar
2. Test language switcher berfungsi
3. Pastikan konten berubah sesuai bahasa yang dipilih

## Catatan Penting

1. **SEO**: Pastikan setiap halaman memiliki URL yang unik untuk setiap bahasa
2. **Fallback**: Jika konten tidak tersedia dalam bahasa tertentu, akan fallback ke bahasa default
3. **Performance**: Pertimbangkan caching untuk konten yang sudah di-translate
4. **Content Management**: Editor perlu mengisi konten untuk semua bahasa yang didukung

## Next Steps

1. Implement language switcher di header
2. Update semua query functions untuk support locale
3. Test dengan konten real dalam kedua bahasa
4. Setup proper URL structure untuk SEO
5. Consider adding automatic translation features
