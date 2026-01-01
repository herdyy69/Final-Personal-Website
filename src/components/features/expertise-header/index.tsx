'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './expertise-header.module.scss'

type ExpertiseHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'CAPABILITIES',
  subtext: '// Deploying robust solutions for complex problems',
}

export const ExpertiseHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: ExpertiseHeaderProps) => {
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
    <section ref={sectionRef} className={styles.expertiseHeader}>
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
            className={styles.fileTree}
          >
            {/* File structure tree visualization */}
            <path
              d="M20 20 L50 20 L50 40 L20 40 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M60 20 L180 20 L180 40 L60 40 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M20 60 L50 60 L50 80 L20 80 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M60 60 L120 60 L120 80 L60 80 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M130 60 L180 60 L180 80 L130 80 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M20 100 L50 100 L50 120 L20 120 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M60 100 L100 100 L100 120 L60 120 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M20 140 L50 140 L50 160 L20 160 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M60 140 L180 140 L180 160 L60 160 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
            <path
              d="M20 180 L50 180 L50 200 L20 200 Z"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.treePath}
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
