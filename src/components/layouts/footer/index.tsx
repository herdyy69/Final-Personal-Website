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
  headline = "Let's engineer something timeless",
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
  const svgRef = useRef<SVGSVGElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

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

  // GSAP DrawSVG animation for decorative SVG
  useEffect(() => {
    if (!isMounted || !svgRef.current || !sectionRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const scrollTriggers: ScrollTrigger[] = []

        // Get all drawable elements
        const paths = svgRef.current?.querySelectorAll<SVGPathElement>('path')
        const lines = svgRef.current?.querySelectorAll<SVGLineElement>('line')
        const rects = svgRef.current?.querySelectorAll<SVGRectElement>('rect')
        const circles = svgRef.current?.querySelectorAll<SVGCircleElement>('circle')

        if (!paths && !lines && !rects && !circles) return

        const allElements = [
          ...(paths || []),
          ...(lines || []),
          ...(rects || []),
          ...(circles || []),
        ]

        // Initialize all elements as hidden first
        allElements.forEach((element) => {
          let length: number
          const el = element as SVGPathElement | SVGLineElement | SVGRectElement | SVGCircleElement

          if (el instanceof SVGPathElement || el instanceof SVGLineElement) {
            length = el.getTotalLength()
          } else if (el instanceof SVGRectElement) {
            const w = el.width.baseVal.value
            const h = el.height.baseVal.value
            length = 2 * (w + h)
          } else if (el instanceof SVGCircleElement) {
            const r = el.r.baseVal.value
            length = 2 * Math.PI * r
          } else {
            return
          }

          // Set initial state - completely hidden
          gsap.set(el, {
            strokeDasharray: length,
            strokeDashoffset: length,
          })
        })

        // Create animation that triggers when footer enters viewport
        allElements.forEach((element, index) => {
          let length: number
          const el = element as SVGPathElement | SVGLineElement | SVGRectElement | SVGCircleElement

          if (el instanceof SVGPathElement || el instanceof SVGLineElement) {
            length = el.getTotalLength()
          } else if (el instanceof SVGRectElement) {
            const w = el.width.baseVal.value
            const h = el.height.baseVal.value
            length = 2 * (w + h)
          } else if (el instanceof SVGCircleElement) {
            const r = el.r.baseVal.value
            length = 2 * Math.PI * r
          } else {
            return
          }

          const trigger = gsap.to(el, {
            strokeDashoffset: 0,
            duration: 1.5,
            delay: index * 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
              once: true,
            },
          })

          const st = ScrollTrigger.getById(trigger.scrollTrigger?.vars.id as string)
          if (st) scrollTriggers.push(st)
        })

        return () => {
          scrollTriggers.forEach((st) => st.kill())
        }
      })
    })
  }, [isMounted])

  const getLocalizedHref = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:')) return href
    return `/${locale}${href === '/' ? '' : href}`
  }

  return (
    <footer ref={sectionRef} className={styles.footer}>
      {/* Decorative SVG Background */}
      <div className={styles.decorativeSvgWrapper}>
        <svg
          ref={svgRef}
          className={styles.decorativeSvg}
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Grid lines */}
          <line
            x1="0"
            y1="100"
            x2="1200"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />
          <line
            x1="0"
            y1="300"
            x2="1200"
            y2="300"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />
          <line
            x1="0"
            y1="500"
            x2="1200"
            y2="500"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />
          <line
            x1="0"
            y1="700"
            x2="1200"
            y2="700"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />

          {/* Vertical grid lines */}
          <line
            x1="200"
            y1="0"
            x2="200"
            y2="800"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />
          <line
            x1="600"
            y1="0"
            x2="600"
            y2="800"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />
          <line
            x1="1000"
            y1="0"
            x2="1000"
            y2="800"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.15"
            className={styles.drawPath}
          />

          {/* Corner brackets */}
          <path
            d="M50 50 L50 80 L80 80 M1150 50 L1150 80 L1120 80"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.2"
            className={styles.drawPath}
          />
          <path
            d="M50 750 L50 720 L80 720 M1150 750 L1150 720 L1120 720"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.2"
            className={styles.drawPath}
          />

          {/* Connection nodes */}
          <circle
            cx="300"
            cy="200"
            r="3"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
            className={styles.drawPath}
          />
          <circle
            cx="700"
            cy="400"
            r="3"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
            className={styles.drawPath}
          />
          <circle
            cx="900"
            cy="600"
            r="3"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            opacity="0.2"
            className={styles.drawPath}
          />

          {/* Connection lines */}
          <path
            d="M300 200 L500 250 L700 400"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.15"
            className={styles.drawPath}
          />
          <path
            d="M700 400 L850 500 L900 600"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.15"
            className={styles.drawPath}
          />

          {/* Diagonal accent lines */}
          <line
            x1="100"
            y1="150"
            x2="350"
            y2="450"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
            className={styles.drawPath}
          />
          <line
            x1="850"
            y1="150"
            x2="1100"
            y2="450"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
            className={styles.drawPath}
          />
        </svg>
      </div>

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
