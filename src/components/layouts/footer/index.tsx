'use client'

import React from 'react'
import styles from './footer.module.scss'

type FooterLink = {
  label: string
  href: string
}

type SocialLink = {
  platform: string
  url: string
  username: string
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

const DEFAULT_LINKS: FooterLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

const DEFAULT_SOCIALS: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com', username: '@herdyansah' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', username: '/in/herdyansah' },
  { platform: 'Twitter', url: 'https://twitter.com', username: '@herdyansah' },
  { platform: 'Email', url: 'mailto:hello@herdyansah.dev', username: 'hello@herdyansah.dev' },
]

export const Footer = ({
  headline = 'Ready to build?',
  ctaLabel = 'START COLLABORATION',
  ctaHref = '#contact',
  links = DEFAULT_LINKS,
  socials = DEFAULT_SOCIALS,
  location = 'Bandung, ID',
  version = 'v.1.0.0',
}: FooterProps) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerTop}>
          <h2 className={styles.headline}>{headline}</h2>
          <a href={ctaHref} className={styles.ctaButton}>
            {ctaLabel}
          </a>
        </div>

        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Links</h3>
            <ul className={styles.linkList}>
              {links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className={styles.footerLink}>
                    {link.label}
                  </a>
                </li>
              ))}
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
                  <div className={styles.socialIcon}>
                    <span className={styles.socialDot}>●</span>
                  </div>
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
          <span className={styles.metadata}>{version}</span>
        </div>
      </div>
    </footer>
  )
}
