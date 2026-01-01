'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './project-hero.module.scss'

type ProjectHeroProps = {
  heroImage?: string
  heroImageAlt?: string
  title?: string
  client?: string
  role?: string
  stack?: string[]
}

const DEFAULT_PROPS = {
  title: 'PROJECT: ENTERPRISE ERP SYSTEM v2',
  client: 'Confidential Corp.',
  role: 'Lead Engineer & UI Architect',
  stack: ['React', 'Node.js', 'PostgreSQL', 'GSAP'],
  heroImage: '/api/placeholder/1920/800',
  heroImageAlt: 'Project hero image',
}

export const ProjectHero = ({
  heroImage = DEFAULT_PROPS.heroImage,
  heroImageAlt = DEFAULT_PROPS.heroImageAlt,
  title = DEFAULT_PROPS.title,
  client = DEFAULT_PROPS.client,
  role = DEFAULT_PROPS.role,
  stack = DEFAULT_PROPS.stack,
}: ProjectHeroProps) => {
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
    <section ref={sectionRef} className={styles.projectHero}>
      <div className={styles.heroImageWrapper}>
        <Image
          src={heroImage}
          alt={heroImageAlt}
          fill
          className={styles.heroImage}
          sizes="100vw"
          priority
        />
      </div>
      <div className={styles.heroContent}>
        <div className={styles.contentContainer}>
          <h1 className={styles.projectTitle} data-reveal-text>
            {title}
          </h1>
          <div className={styles.technicalData} data-reveal-text>
            <div className={styles.dataLine}>
              <span className={styles.dataPrefix}>&gt;&gt;</span>
              <span className={styles.dataLabel}>Client:</span>
              <span className={styles.dataValue}>{client}</span>
            </div>
            <div className={styles.dataLine}>
              <span className={styles.dataPrefix}>&gt;&gt;</span>
              <span className={styles.dataLabel}>Role:</span>
              <span className={styles.dataValue}>{role}</span>
            </div>
            <div className={styles.dataLine}>
              <span className={styles.dataPrefix}>&gt;&gt;</span>
              <span className={styles.dataLabel}>Stack:</span>
              <span className={styles.dataValue}>{stack.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
