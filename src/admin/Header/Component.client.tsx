'use client'
import Link from 'next/link'
import React from 'react'

import { Logo } from '@/admin/components/Logo/Logo'
import { LanguageSwitcher } from '@/admin/components/LanguageSwitcher'
import { HeaderNav } from './Nav'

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

interface HeaderClientProps {
  data: HeaderData
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */

  return (
    <header className="container relative z-20   ">
      <div className="py-8 flex justify-between">
        <Link href="/">
          <Logo loading="eager" priority="high" className="invert dark:invert-0" />
        </Link>
        <div className="flex items-center gap-4">
          <HeaderNav data={data} />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
