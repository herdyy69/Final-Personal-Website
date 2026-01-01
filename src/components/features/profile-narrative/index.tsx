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
      'My journey began in 2018, driven by a raw curiosity for the digital underground. I immersed myself in various communities focused on cybersecurity and network logic—a phase that taught me how systems work by understanding how they break.',
  },
  {
    year: '2019',
    title: 'The Foundation',
    description:
      'In 2020, I channeled that passion into formal education by majoring in Software Engineering. This marked my transition from experimentation to discipline, where I mastered programming fundamentals and navigated the vast landscape of modern frameworks.',
  },
  {
    year: '2022-Now',
    title: 'The Dedication',
    description:
      'Since 2023, I have evolved into a professional role. My focus has shifted from simply writing code to engineering structured, scalable systems. As a developer and occasional Project Manager, I now balance technical execution with team leadership, while retaining a constant hunger to explore emerging technologies.',
  },
]

export const ProfileNarrative = ({
  imageUrl = '/images/Herdyansah.png',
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
