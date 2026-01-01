import type { Metadata } from 'next'
import React from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'

import { LanguageProvider } from '@/components/providers/Language'
import { SmoothScrollProvider } from '@/components/providers/SmoothScroll'
import { Header, Footer } from '@/components/layouts'
import { createMetadata } from '@/utilities/generateMetadata'

import '@/styles/global.scss'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Digital Craftsmanship',
    description:
      'Senior Software Engineer specializing in modern web development, system architecture, and AI integration. Building scalable, performant applications with React, Next.js, and cutting-edge technologies.',
    keywords: ['portfolio', 'software engineer', 'developer portfolio'],
    path: `/${locale}`,
    locale,
    type: 'website',
  })
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  return (
    <html lang={locale} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SmoothScrollProvider>
          <LanguageProvider initialLocale={locale}>
            <Header />
            {children}
            <Footer />
          </LanguageProvider>
        </SmoothScrollProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  )
}
