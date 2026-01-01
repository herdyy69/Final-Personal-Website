'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './expertise-engagement.module.scss'

type Feature = {
  label: string
  projectBased: boolean | string
  retainer: boolean | string
}

type ExpertiseEngagementProps = {
  features?: Feature[]
}

const DEFAULT_FEATURES: Feature[] = [
  {
    label: 'Fixed Timeline',
    projectBased: '✓',
    retainer: '✓',
  },
  {
    label: 'Ongoing Support',
    projectBased: '—',
    retainer: '✓',
  },
  {
    label: 'Agile Iterations',
    projectBased: '✓',
    retainer: '✓',
  },
  {
    label: 'Priority Queue',
    projectBased: '—',
    retainer: '✓',
  },
  {
    label: 'Scalable Pricing',
    projectBased: '✓',
    retainer: '✓',
  },
  {
    label: 'Maintenance Included',
    projectBased: '—',
    retainer: '✓',
  },
]

export const ExpertiseEngagement = ({ features = DEFAULT_FEATURES }: ExpertiseEngagementProps) => {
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
          ENGAGEMENT MODELS
        </h2>

        <div className={styles.comparisonTable}>
          <div className={styles.tableHeader}>
            <div className={styles.headerCell}></div>
            <div className={styles.headerCell} data-reveal-text>
              Project-Based
            </div>
            <div className={styles.headerCell} data-reveal-text>
              Retainer/Contract
            </div>
          </div>

          <div className={styles.tableBody}>
            {features.map((feature, index) => (
              <div key={index} className={styles.tableRow}>
                <div className={styles.rowLabel} data-reveal-text>
                  {feature.label}
                </div>
                <div className={styles.rowValue} data-reveal-text>
                  <span className={styles.valueLabel}>Project-Based</span>
                  <span className={styles.valueContent}>{feature.projectBased}</span>
                </div>
                <div className={styles.rowValue} data-reveal-text>
                  <span className={styles.valueLabel}>Retainer</span>
                  <span className={styles.valueContent}>{feature.retainer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
