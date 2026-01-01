'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import Image from 'next/image'
import styles from './profile-narrative.module.scss'

type TimelineEntry = {
  year: string
  title: string
  description: string
}

type ProfileNarrativeProps = {
  imageUrl?: string
  imageAlt?: string
  timeline?: TimelineEntry[]
}

const DEFAULT_TIMELINE: TimelineEntry[] = [
  {
    year: '2018',
    title: 'The Spark',
    description:
      'Joined Facebook hacker groups, sparked by curiosity in cybersecurity. First exposure to the underground tech community.',
  },
  {
    year: '2019',
    title: 'The Foundation',
    description:
      'Entered vocational school (RPL - Software Engineering) and learned fundamental programming concepts. Built first projects.',
  },
  {
    year: '2022-Now',
    title: 'The Dedication',
    description:
      '3+ years of loyalty at one company. Handled complex projects involving AI integrations and enterprise dashboards. Matured as a developer with a focus on craftsmanship.',
  },
]

export const ProfileNarrative = ({
  imageUrl = '/placeholder-profile.jpg',
  imageAlt = 'Professional portrait',
  timeline = DEFAULT_TIMELINE,
}: ProfileNarrativeProps) => {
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
    <section ref={sectionRef} className={styles.profileNarrative}>
      <div className={styles.narrativeContainer}>
        <div className={styles.visualColumn} data-reveal-image>
          <div className={styles.imageWrapper}>
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className={styles.profileImage}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className={styles.technicalOverlay} />
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.timelineColumn}>
          <div className={styles.timelineContent}>
            {timeline.map((entry, index) => (
              <div key={index} className={styles.timelineEntry} data-reveal-text>
                <div className={styles.timelineMarker}>
                  <span className={styles.year}>[ {entry.year}</span>
                  <span className={styles.title}> / {entry.title} ]</span>
                </div>
                <p className={styles.timelineDescription}>{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
