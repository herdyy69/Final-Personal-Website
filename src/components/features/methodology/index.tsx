'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './methodology.module.scss'

type MethodStep = {
  number: string
  title: string
  description: string
}

type MethodologyProps = {
  title?: string
  steps?: MethodStep[]
}

const DEFAULT_STEPS: MethodStep[] = [
  {
    number: '01',
    title: 'DISCOVERY',
    description:
      'Deep dive into requirements, user needs, and technical constraints. Understanding the problem space before building solutions.',
  },
  {
    number: '02',
    title: 'ENGINEERING',
    description:
      'Building robust, scalable systems with clean architecture. Writing maintainable code that stands the test of time.',
  },
  {
    number: '03',
    title: 'REFINEMENT',
    description:
      'Iterative improvement through testing, optimization, and feedback. Polishing until excellence is achieved.',
  },
]

export const Methodology = ({
  title = 'THE PROCESS',
  steps = DEFAULT_STEPS,
}: MethodologyProps) => {
  const sectionRef = useRef<HTMLElement>(null)

  useRevealAnimation({
    trigger: sectionRef,
    start: 'top 80%',
    delay: 0,
    imageDuration: 1.2,
    textDuration: 0.8,
    textStagger: 0.08,
    textType: 'words',
  })

  return (
    <section ref={sectionRef} className={styles.methodology}>
      <div className={styles.methodologyContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>

        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <div key={index} className={styles.stepColumn}>
              {index > 0 && <div className={styles.columnDivider} />}
              <div className={styles.stepContent}>
                <div className={styles.stepNumber} data-reveal-text>
                  {step.number}
                </div>
                <h3 className={styles.stepTitle} data-reveal-text>
                  {step.title}
                </h3>
                <p className={styles.stepDescription} data-reveal-text>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
