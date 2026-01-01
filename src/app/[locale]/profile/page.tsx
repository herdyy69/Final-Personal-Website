import type { Metadata } from 'next'
import React from 'react'
import {
  ProfileHeader,
  ProfileNarrative,
  ProfileManifesto,
  ProfileTechStack,
} from '@/components/features'
import { createMetadata } from '@/utilities/generateMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return createMetadata({
    title: 'Profile',
    description:
      'Learn about my journey as a software engineer. From cybersecurity enthusiast to senior developer, discover my story, philosophy, and technical expertise.',
    keywords: ['about', 'biography', 'software engineer profile', 'developer story'],
    path: `/${locale}/profile`, // Will be normalized to /profile
    locale,
  })
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params

  return (
    <main>
      <ProfileHeader />
      <ProfileNarrative />
      <ProfileManifesto />
      <ProfileTechStack />
    </main>
  )
}
