'use client'

import { useState } from 'react'
import { useLocale } from '@/components/providers/Language'
import styles from './header.module.scss'

type HeaderProps = {
  logo?: string
  navItems?: Array<{ label: string; href: string }>
  statusText?: string
  statusAvailable?: boolean
  collaborationLabel?: string
  collaborationHref?: string
}

const DEFAULT_NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Profile', href: '#profile' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Builds', href: '#builds' },
]

export const Header = ({
  logo = 'HERDYANSAH_',
  navItems = DEFAULT_NAV_ITEMS,
  statusText = 'Open for Work',
  statusAvailable = true,
  collaborationLabel = 'Collaboration',
  collaborationHref = '#contact',
}: HeaderProps) => {
  const { locale } = useLocale()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <a href="/" className={styles.logo}>
          {logo}
        </a>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className={styles.navLink}
              onClick={closeMobileMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.headerRight}>
          <div className={styles.status}>
            <span
              className={`${styles.statusDot} ${statusAvailable ? styles.statusDotAvailable : ''}`}
            />
            <span className={styles.statusText}>{statusText}</span>
          </div>
          <a href={collaborationHref} className={styles.collaborationButton}>
            [ {collaborationLabel} ]
          </a>
          <button
            className={styles.hamburger}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
