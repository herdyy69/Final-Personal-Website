'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './builds-header.module.scss'

type BuildsHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'BUILDS',
  subtext: '// Selected works. Curated for quality and impact.',
}

export const BuildsHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: BuildsHeaderProps) => {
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
    <section ref={sectionRef} className={styles.buildsHeader}>
      <div className={styles.headerContainer}>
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
