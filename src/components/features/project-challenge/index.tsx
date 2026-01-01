'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './project-challenge.module.scss'

type ProjectChallengeProps = {
  title?: string
  content?: string
}

const DEFAULT_CONTENT = {
  title: '01. THE CHALLENGE',
  content:
    'Transforming legacy data into a clean, usable interface required deep understanding of both technical architecture and user experience. The existing system was built on outdated technology with complex data relationships that needed to be simplified without losing critical functionality.',
}

export const ProjectChallenge = ({
  title = DEFAULT_CONTENT.title,
  content = DEFAULT_CONTENT.content,
}: ProjectChallengeProps) => {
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
    <section ref={sectionRef} className={styles.projectChallenge}>
      <div className={styles.challengeContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>
        <div className={styles.contentWrapper} data-reveal-text>
          <p className={styles.contentText}>{content}</p>
        </div>
      </div>
    </section>
  )
}
