'use client'

import React from 'react'

import { CMSLink } from '@/admin/components/Link'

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

export const HeaderNav: React.FC<{ data: HeaderData }> = ({ data }) => {
  const navItems = data?.navItems || []

  return (
    <nav className="flex gap-3 items-center">
      {navItems.map(({ link }, i) => {
        return <CMSLink key={i} {...link} appearance="link" />
      })}
    </nav>
  )
}
