import type { Metadata } from 'next'
import React from 'react'
import { CollaborationHeader, CollaborationForm, CollaborationStatus } from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Collaboration',
    description:
      "Ready to engineer something timeless? Let's collaborate on your next project. Get in touch to discuss your vision, challenges, and how we can build innovative solutions together.",
    keywords: [
      'contact',
      'collaboration',
      'hire software engineer',
      'web development services',
      'consultation',
      'project inquiry',
    ],
    path: `/${locale}/collaboration`,
    locale,
  })
}

export default async function CollaborationPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return (
    <main>
      <CollaborationHeader />
      <CollaborationForm />
      <CollaborationStatus />
    </main>
  )
}
