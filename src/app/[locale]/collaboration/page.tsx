import React from 'react'
import {
  CollaborationHeader,
  CollaborationForm,
  CollaborationStatus,
} from '@/components/features'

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
