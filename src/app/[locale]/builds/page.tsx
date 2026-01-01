import type { Metadata } from 'next'
import React from 'react'
import {
  BuildsHeader,
  BuildsFilter,
  BuildsGrid,
  BuildsPagination,
} from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Builds',
    description:
      'Explore my portfolio of selected works. High-quality projects showcasing expertise in web development, system architecture, and innovative solutions.',
    keywords: [
      'portfolio',
      'projects',
      'case studies',
      'web development portfolio',
      'software projects',
      'project showcase',
    ],
    path: `/${locale}/builds`,
    locale,
  })
}

export default async function BuildsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  return (
    <main>
      <BuildsHeader />
      <BuildsFilter />
      <BuildsGrid />
      <BuildsPagination />
    </main>
  )
}
