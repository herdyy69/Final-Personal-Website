'use client'

import { useLocale } from '@/components/providers/Language'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { CMSLink } from '@/admin/components/Link'
import { Logo } from '@/admin/components/Logo/Logo'

type FooterData = {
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

export const LocalizedFooter: React.FC = () => {
  const { locale } = useLocale()
  const [footerData, setFooterData] = useState<FooterData | null>(null)

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await fetch(`/api/globals/footer?locale=${locale}`)
        const data = await response.json()
        setFooterData(data)
      } catch (error) {
        console.error('Error fetching footer data:', error)
      }
    }

    fetchFooterData()
  }, [locale])

  if (!footerData) {
    return null
  }

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-8 gap-8 flex flex-col md:flex-row md:justify-between">
        <Link className="flex items-center" href="/">
          <Logo />
        </Link>

        <div className="flex flex-col-reverse items-start md:flex-row gap-4 md:items-center">
          <nav className="flex flex-col md:flex-row gap-4">
            {navItems.map(({ link }, i) => {
              return <CMSLink className="text-white" key={i} {...link} />
            })}
          </nav>
        </div>
      </div>
    </footer>
  )
}
