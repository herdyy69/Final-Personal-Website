import React from 'react'
import {
  OverviewHero,
  StatsStrip,
  TechArsenal,
  Methodology,
  FeaturedBuilds,
  TerminalBlock,
} from '@/components/features'

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  return (
    <main>
      <OverviewHero />
      <StatsStrip />
      <TechArsenal />
      <Methodology />
      <FeaturedBuilds />
      <TerminalBlock />
    </main>
  )
}
