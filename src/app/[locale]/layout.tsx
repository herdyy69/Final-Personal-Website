import type { Metadata } from 'next'
import React from 'react'

import { LanguageProvider } from '@/components/providers/Language'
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

  return (
    <html lang={locale} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider initialLocale={locale}>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
