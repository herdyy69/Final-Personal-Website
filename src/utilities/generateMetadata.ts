import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://herdyansah.my.id'
const SITE_NAME = 'Herdyansah - Senior Software Engineer'
const DEFAULT_DESCRIPTION =
  'Senior Software Engineer specializing in modern web development, system architecture, and AI integration. Building scalable, performant applications with React, Next.js, and cutting-edge technologies.'

export interface CreateMetadataParams {
  title: string
  description: string
  keywords?: string[]
  path?: string
  image?: string
  type?: 'website' | 'article'
  locale?: string
}

/**
 * Normalizes path by removing locale prefix if present
 * Since we only support English, we remove locale from canonical URLs
 */
function normalizePath(path: string): string {
  // Remove leading/trailing slashes and split
  const cleanPath = path.replace(/^\/|\/$/g, '')
  if (!cleanPath) return ''

  const parts = cleanPath.split('/')

  // If first part is a locale (en, zh-TW, etc.), remove it
  if (parts[0] === 'en' || parts[0] === 'zh-TW') {
    parts.shift()
  }

  // Return path without locale prefix
  return parts.length > 0 ? `/${parts.join('/')}` : ''
}

export function createMetadata({
  title,
  description,
  keywords = [],
  path = '',
  image = '/website-template-OG.png',
  type = 'website',
  locale = 'en',
}: CreateMetadataParams): Metadata {
  // Normalize the path by removing locale prefix (single language: English only)
  const normalizedPath = normalizePath(path)
  const url = `${SITE_URL}${normalizedPath}`
  const fullTitle = `${title} | ${SITE_NAME}`
  const defaultKeywords = [
    'software engineer',
    'senior developer',
    'web development',
    'React',
    'Next.js',
    'TypeScript',
    'system architecture',
    'AI integration',
    'full-stack developer',
    'software consultant',
    'Bandung',
    'Indonesia',
  ]

  const allKeywords = [...defaultKeywords, ...keywords].join(', ')

  // Generate absolute image URL
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`

  // Since we only support English, use simplified hreflang
  // Self-referencing hreflang and x-default pointing to the same URL
  const languages: Record<string, string> = {
    en: url,
    'x-default': url,
  }

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    authors: [{ name: 'Herdyansah' }],
    creator: 'Herdyansah',
    publisher: 'Herdyansah',
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      type,
      locale: 'en_US',
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/webp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: '@herdyansah',
      site: '@herdyansah',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      // Add verification codes if you have them
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
  }
}
