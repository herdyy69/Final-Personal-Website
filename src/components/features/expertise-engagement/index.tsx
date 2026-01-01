'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './expertise-engagement.module.scss'

type Principle = {
  title: string
  description: string
}

type ExpertiseEngagementProps = {
  title?: string
  principles?: Principle[]
}

const DEFAULT_PRINCIPLES: Principle[] = [
  {
    title: 'CODE QUALITY',
    description:
      'Writing maintainable, well-documented code that future developers can understand. Prioritizing clarity over cleverness, and architecture that supports long-term growth.',
  },
  {
    title: 'PERFORMANCE FIRST',
    description:
      'Every decision considers impact on speed, scalability, and user experience. Optimizing critical paths, minimizing bundle sizes, and ensuring responsive interactions.',
  },
  {
    title: 'ITERATIVE REFINEMENT',
    description:
      'Building incrementally, testing continuously, and refining based on real feedback. No premature optimization, but no shortcuts that compromise quality.',
  },
  {
    title: 'TECHNICAL PRECISION',
    description:
      'Attention to detail in architecture, error handling, and edge cases. Systems that handle failure gracefully and provide clear feedback when things go wrong.',
  },
]

export const ExpertiseEngagement = ({
  title = 'WORKING PRINCIPLES',
  principles = DEFAULT_PRINCIPLES,
}: ExpertiseEngagementProps) => {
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
    <section ref={sectionRef} className={styles.expertiseEngagement}>
      <div className={styles.engagementContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>

        <div className={styles.principlesGrid}>
          {principles.map((principle, index) => (
            <div key={index} className={styles.principleCard}>
              <h3 className={styles.principleTitle} data-reveal-text>
                {principle.title}
              </h3>
              <p className={styles.principleDescription} data-reveal-text>
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
