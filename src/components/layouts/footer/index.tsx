'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Mail, Github } from 'lucide-react'
import { useLocale } from '@/components/providers/Language'
import styles from './footer.module.scss'

// Feature flags - set to false to show as disabled/in progress
const FEATURE_FLAGS = {
  BUILDS_ENABLED: false, // Set to true when builds page is ready
}

type FooterLink = {
  label: string
  href: string
  enabled?: boolean
  statusText?: string
}

type SocialLink = {
  platform: string
  url: string
  username: string
  icon: React.ReactNode
}

type FooterProps = {
  headline?: string
  ctaLabel?: string
  ctaHref?: string
  links?: FooterLink[]
  socials?: SocialLink[]
  location?: string
  version?: string
}

const ALL_LINKS: FooterLink[] = [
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
const DEFAULT_LINKS = ALL_LINKS

const DEFAULT_SOCIALS: SocialLink[] = [
  {
    platform: 'Instagram',
    url: 'https://instagram.com/herdyy69',
    username: '@herdyy69',
    icon: <Instagram size={16} />,
  },
  {
    platform: 'Facebook',
    url: 'https://facebook.com/herdyy69',
    username: '/herdyy69',
    icon: <Facebook size={16} />,
  },
  {
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/herdyy69',
    username: '/in/herdyy69',
    icon: <Linkedin size={16} />,
  },
  {
    platform: 'GitHub',
    url: 'https://github.com/herdyy69',
    username: '@herdyy69',
    icon: <Github size={16} />,
  },
  {
    platform: 'Email',
    url: 'mailto:herdyansah203@gmail.com',
    username: 'herdyansah203@gmail.com',
    icon: <Mail size={16} />,
  },
]

export const Footer = ({
  headline = 'Ready to build?',
  ctaLabel = 'START COLLABORATION',
  ctaHref = '/collaboration',
  links = DEFAULT_LINKS,
  socials = DEFAULT_SOCIALS,
  location = 'Bandung, ID',
  version = 'v.1.0.0',
}: FooterProps) => {
  const { locale } = useLocale()
  const [isMounted, setIsMounted] = useState(false)
  const [currentTime, setCurrentTime] = useState<string>('')
  const badgeRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Real-time datetime with seconds
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formattedTime = now.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
      setCurrentTime(formattedTime)
    }

    // Update immediately
    updateTime()

    // Update every second
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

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
  }, [isMounted, links])

  const getLocalizedHref = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:')) return href
    return `/${locale}${href === '/' ? '' : href}`
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerTop}>
          <h2 className={styles.headline}>{headline}</h2>
          <Link href={getLocalizedHref(ctaHref)} className={styles.ctaButton}>
            {ctaLabel}
          </Link>
        </div>

        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Links</h3>
            <ul className={styles.linkList}>
              {links.map((link, index) => {
                const isDisabled = link.enabled === false

                if (isDisabled) {
                  return (
                    <li
                      key={index}
                      className={`${styles.footerLinkItem} ${styles.footerLinkItemWithBadge}`}
                    >
                      <span
                        className={`${styles.footerLink} ${styles.footerLinkDisabled}`}
                        title={link.statusText || 'Coming Soon'}
                      >
                        {link.label}
                      </span>
                      <div
                        ref={(el) => {
                          if (el) badgeRefs.current.set(index, el)
                        }}
                        className={styles.hangingBadge}
                      >
                        <div className={styles.badgeString} />
                        <span className={styles.badgeText}>
                          {link.statusText || 'under construction'}
                        </span>
                      </div>
                    </li>
                  )
                }

                return (
                  <li key={index} className={styles.footerLinkItem}>
                    <Link href={getLocalizedHref(link.href)} className={styles.footerLink}>
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Connect</h3>
            <div className={styles.socialsGrid}>
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCard}
                >
                  <div className={styles.socialIcon}>{social.icon}</div>
                  <div className={styles.socialContent}>
                    <span className={styles.socialPlatform}>{social.platform}</span>
                    <span className={styles.socialUsername}>{social.username}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.footerBottomContainer}>
          <span className={styles.metadata}>{location}</span>
          <span className={styles.metadata}>{currentTime || '--:--:--'}</span>
          <span className={styles.metadata}>{version}</span>
        </div>
      </div>
    </footer>
  )
}
