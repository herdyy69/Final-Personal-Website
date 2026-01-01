import React from 'react'
import {
  ExpertiseHeader,
  ExpertiseModules,
  ExpertiseEngagement,
} from '@/components/features'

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
