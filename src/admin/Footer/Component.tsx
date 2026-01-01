import Link from 'next/link'
import React from 'react'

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

export async function Footer({ locale: _locale = 'en' }: { locale?: string } = {}) {
  // For now, return a simple footer since we're using LocalizedFooter
  const footerData: FooterData = {
    id: 1,
    navItems: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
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
