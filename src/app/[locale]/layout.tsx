import type { Metadata } from 'next'
import React from 'react'

import { LanguageProvider } from '@/components/providers/Language'
import { Header, Footer } from '@/components/layouts'

import '@/styles/global.scss'

export const metadata: Metadata = {
  title: 'Herdyansah - Senior Software Engineer',
  description: 'Senior Software Engineer portfolio and professional website',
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
