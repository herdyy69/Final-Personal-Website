'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './profile-manifesto.module.scss'

type ProfileManifestoProps = {
  quote?: string
}

const DEFAULT_QUOTE =
  'I value persistence over hype. Crafting clean, lasting systems in a fast-moving digital world.'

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
        <blockquote className={styles.quote} data-reveal-text>
          {quote}
        </blockquote>
      </div>
    </section>
  )
}
