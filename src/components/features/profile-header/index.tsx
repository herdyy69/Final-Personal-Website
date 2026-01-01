'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './profile-header.module.scss'

type ProfileHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'THE JOURNEY',
  subtext: '// Origin: Underground Interest -> Current: Professional Builder',
}

export const ProfileHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: ProfileHeaderProps) => {
  const sectionRef = useRef<HTMLElement>(null)

  useRevealAnimation({
    trigger: sectionRef,
    start: 'top 80%',
    delay: 0,
    imageDuration: 1.2,
    textDuration: 0.8,
    textStagger: 0.05,
    textType: 'words',
  })

  return (
    <section ref={sectionRef} className={styles.profileHeader}>
      <div className={styles.profileHeaderContainer}>
        <h1 className={styles.headline} data-reveal-text>
          {headline}
        </h1>
        <p className={styles.subtext} data-reveal-text>
          {subtext}
        </p>
      </div>
    </section>
  )
}
