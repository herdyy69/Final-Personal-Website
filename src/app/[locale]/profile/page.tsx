import React from 'react'
import {
  ProfileHeader,
  ProfileNarrative,
  ProfileManifesto,
  ProfileTechStack,
} from '@/components/features'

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
