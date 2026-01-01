'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './collaboration-header.module.scss'

type CollaborationHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'INITIATE COLLABORATION',
  subtext: '// Ready to engineer something timeless? Let\'s define the parameters.',
}

export const CollaborationHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: CollaborationHeaderProps) => {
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
    <section ref={sectionRef} className={styles.collaborationHeader}>
      <div className={styles.headerContainer}>
        <div className={styles.headerContent}>
          <h1 className={styles.headline} data-reveal-text>
            {headline}
          </h1>
          <p className={styles.subtext} data-reveal-text>
            {subtext}
          </p>
        </div>
        <div className={styles.visualGraphic} data-reveal-image>
          <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.nodesSvg}
          >
            {/* Two nodes connecting */}
            <circle cx="60" cy="100" r="20" stroke="currentColor" strokeWidth="1" />
            <circle cx="140" cy="100" r="20" stroke="currentColor" strokeWidth="1" />
            <line x1="80" y1="100" x2="120" y2="100" stroke="currentColor" strokeWidth="1" />
            <circle cx="60" cy="100" r="4" fill="currentColor" />
            <circle cx="140" cy="100" r="4" fill="currentColor" />
          </svg>
        </div>
      </div>
    </section>
  )
}
