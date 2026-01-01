import React from 'react'
import {
  ProjectHero,
  ProjectChallenge,
  ProjectCraft,
  ProjectResult,
} from '@/components/features'

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params

  return (
    <main>
      <ProjectHero />
      <ProjectChallenge />
      <ProjectCraft />
      <ProjectResult />
    </main>
  )
}
