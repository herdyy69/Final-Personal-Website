import { HeaderClient } from './Component.client'
import React from 'react'

type HeaderData = {
  id: number
  navItems: Array<{
    link: {
      type?: 'custom' | 'reference' | null
      url?: string | null
      label?: string | null
      newTab?: boolean | null
    }
    id?: string | null
  }>
  createdAt: string
  updatedAt: string
}

export async function Header({ locale: _locale = 'en' }: { locale?: string } = {}) {
  // For now, return a simple header since we're using LocalizedHeader
  const headerData: HeaderData = {
    id: 1,
    navItems: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  return <HeaderClient data={headerData} />
}
