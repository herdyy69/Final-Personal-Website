'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLocale } from '@/components/providers/Language'
import { usePathname } from 'next/navigation'
import styles from './header.module.scss'

type NavItem = {
  label: string
  href: string
  enabled?: boolean
  statusText?: string
}

type HeaderProps = {
  logo?: string
  navItems?: NavItem[]
  statusText?: string
  statusAvailable?: boolean
  collaborationLabel?: string
  collaborationHref?: string
}

// Feature flags - set to false to show as disabled/in progress
const FEATURE_FLAGS = {
  BUILDS_ENABLED: false, // Set to true when builds page is ready
}

const ALL_NAV_ITEMS = [
  { label: 'Overview', href: '/' },
  { label: 'Profile', href: '/profile' },
  { label: 'Expertise', href: '/expertise' },
  {
    label: 'Builds',
    href: '/builds',
    enabled: FEATURE_FLAGS.BUILDS_ENABLED,
    statusText: 'under construction',
  },
]

// Don't filter - show all items but render disabled ones differently
const DEFAULT_NAV_ITEMS = ALL_NAV_ITEMS

export const Header = ({
  logo = 'HERDYANSAH_',
  navItems = DEFAULT_NAV_ITEMS,
  statusText = 'Open to',
  statusAvailable = true,
  collaborationLabel = 'collaboration',
  collaborationHref = '/collaboration',
}: HeaderProps) => {
  const { locale } = useLocale()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const badgeRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  // GSAP animation for dangling badge
  useEffect(() => {
    if (!isMounted) return

    const animations: Array<{ kill: () => void }> = []

    import('gsap').then(({ default: gsap }) => {
      badgeRefs.current.forEach((badge) => {
        if (!badge) return

        // Set transform origin to top center for natural swing
        gsap.set(badge, { transformOrigin: 'top center' })

        // Create dangling/swinging animation with slight randomness
        const rotation = 2 + Math.random() * 2 // 2-4 degrees
        const duration = 1.8 + Math.random() * 0.4 // 1.8-2.2 seconds

        const animation = gsap.to(badge, {
          rotation: rotation,
          duration: duration,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: Math.random() * 0.5, // Stagger start time
        })

        animations.push(animation)
      })
    })

    return () => {
      animations.forEach((anim) => anim.kill())
    }
  }, [isMounted, navItems])

  const getLocalizedHref = (href: string) => {
    if (href.startsWith('http') || href.startsWith('#')) return href
    return `/${locale}${href === '/' ? '' : href}`
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link href={getLocalizedHref('/')} className={styles.logo}>
          {logo.replace('_', '')}
          <span className={styles.logoCursor}>_</span>
        </Link>

        <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item, index) => {
            const href = getLocalizedHref(item.href)
            const isActive = pathname === href
            const isDisabled = item.enabled === false

            if (isDisabled) {
              return (
                <div
                  key={index}
                  className={`${styles.navLink} ${styles.navLinkDisabled} ${styles.navLinkWithBadge}`}
                  title={item.statusText || 'Coming Soon'}
                >
                  <span className={styles.navNumber}>0{index + 1}.</span>
                  <span className={styles.navLabel}>{item.label}</span>
                  <div
                    ref={(el) => {
                      if (el) badgeRefs.current.set(index, el)
                    }}
                    className={styles.hangingBadge}
                  >
                    <div className={styles.badgeString} />
                    <span className={styles.badgeText}>
                      {item.statusText || 'under construction'}
                    </span>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={index}
                href={href}
                className={`${styles.navLink} ${isActive ? styles.navActive : ''}`}
                onClick={closeMobileMenu}
              >
                <span className={styles.navNumber}>0{index + 1}.</span>
                <span className={styles.navLabel}>{item.label}</span>
              </Link>
            )
          })}
          <div className={styles.mobileMenuFooter}>
            <div className={styles.mobileStatus}>
              <span
                className={`${styles.statusDot} ${statusAvailable ? styles.statusDotAvailable : ''}`}
              />
              <span className={styles.statusText}>{statusText}</span>
            </div>
            <Link
              href={getLocalizedHref(collaborationHref)}
              className={styles.mobileCollaborationButton}
              onClick={closeMobileMenu}
            >
              [ {collaborationLabel} ]
            </Link>
          </div>
        </nav>

        <div className={styles.headerRight}>
          <div className={styles.status}>
            <span
              className={`${styles.statusDot} ${statusAvailable ? styles.statusDotAvailable : ''}`}
            />
            <span className={styles.statusText}>{statusText}</span>
          </div>
          <Link href={getLocalizedHref(collaborationHref)} className={styles.collaborationButton}>
            [ {collaborationLabel} ]
          </Link>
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
