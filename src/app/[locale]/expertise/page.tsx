import type { Metadata } from 'next'
import React from 'react'
import { ExpertiseHeader, ExpertiseModules, ExpertiseEngagement } from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Expertise',
    description:
      'Specialized in Visual Interface Design, System Architecture, and AI Integration. Explore my service modules including UI/Compro development, custom dashboards, and intelligent automation solutions.',
    keywords: [
      'expertise',
      'services',
      'system architecture',
      'UI development',
      'dashboard development',
      'AI integration',
      'web development services',
    ],
    path: `/${locale}/expertise`,
    locale,
  })
}

export default async function ExpertisePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  return (
    <main>
      <ExpertiseHeader />
      <ExpertiseModules />
      <ExpertiseEngagement />
    </main>
  )
}
