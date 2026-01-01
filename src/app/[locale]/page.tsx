import type { Metadata } from 'next'
import React from 'react'
import {
  OverviewHero,
  StatsStrip,
  TechStack,
  Methodology,
  FeaturedBuilds,
  TerminalBlock,
} from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Digital Craftsmanship',
    description:
      'Senior Software Engineer specializing in modern web development, system architecture, and AI integration. Explore my work, expertise, and approach to building scalable, performant applications.',
    keywords: ['portfolio', 'homepage', 'software engineer portfolio'],
    path: `/${locale}`, // Will be normalized to remove locale prefix
    locale,
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  return (
    <main>
      <OverviewHero />
      <StatsStrip />
      <TechStack />
      <Methodology />
      <FeaturedBuilds />
      <TerminalBlock />
    </main>
  )
}
