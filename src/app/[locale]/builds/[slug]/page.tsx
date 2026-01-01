import type { Metadata } from 'next'
import React from 'react'
import {
  ProjectHero,
  ProjectChallenge,
  ProjectCraft,
  ProjectResult,
} from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  // TODO: Fetch project data based on slug to get actual project title and description
  const projectTitle = slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return createMetadata({
    title: projectTitle,
    description: `Case study and detailed breakdown of ${projectTitle}. Discover the challenges, solutions, and technical implementation of this project.`,
    keywords: [
      'case study',
      'project detail',
      'portfolio',
      slug,
      'web development',
      'software project',
    ],
    path: `/${locale}/builds/${slug}`,
    locale,
    type: 'article',
  })
}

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
