import React from 'react'
import {
  BuildsHeader,
  BuildsFilter,
  BuildsGrid,
  BuildsPagination,
} from '@/components/features'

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
