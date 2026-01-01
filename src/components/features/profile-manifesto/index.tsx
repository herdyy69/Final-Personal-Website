'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './profile-manifesto.module.scss'

type ProfileManifestoProps = {
  quote?: string
}

const DEFAULT_QUOTE =
  'Building systems with intentional precision. Quality over velocity. Engineering solutions that endure beyond trends.'

export const ProfileManifesto = ({ quote = DEFAULT_QUOTE }: ProfileManifestoProps) => {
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
    <section ref={sectionRef} className={styles.profileManifesto}>
      <div className={styles.manifestoContainer}>
        <div className={styles.manifestoLabel} data-reveal-text>
          MANIFESTO
        </div>
        <blockquote className={styles.quote} data-reveal-text>
          {quote}
        </blockquote>
      </div>
    </section>
  )
}
