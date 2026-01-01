'use client'

import { useLocale } from '@/components/providers/Language'
import { HeaderClient } from '@/admin/Header/Component.client'
import React, { useEffect, useState } from 'react'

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

export const LocalizedHeader: React.FC = () => {
  const { locale } = useLocale()
  const [headerData, setHeaderData] = useState<HeaderData | null>(null)

  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const response = await fetch(`/api/globals/header?locale=${locale}`)
        const data = await response.json()
        setHeaderData(data)
      } catch (error) {
        console.error('Error fetching header data:', error)
      }
    }

    fetchHeaderData()
  }, [locale])

  if (!headerData) {
    return null
  }

  return <HeaderClient data={headerData} />
}
