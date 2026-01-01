'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './project-result.module.scss'

type ProjectResultProps = {
  title?: string
  finalImage?: string
  finalImageAlt?: string
  nextProjectTitle?: string
  nextProjectHref?: string
}

const DEFAULT_PROPS = {
  title: '03. OUTPUT',
  finalImage: '/api/placeholder/1920/1000',
  finalImageAlt: 'Final project result',
  nextProjectTitle: 'AI IMAGE GENERATOR',
  nextProjectHref: '/builds/project-2',
}

export const ProjectResult = ({
  title = DEFAULT_PROPS.title,
  finalImage = DEFAULT_PROPS.finalImage,
  finalImageAlt = DEFAULT_PROPS.finalImageAlt,
  nextProjectTitle = DEFAULT_PROPS.nextProjectTitle,
  nextProjectHref = DEFAULT_PROPS.nextProjectHref,
}: ProjectResultProps) => {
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
    <section ref={sectionRef} className={styles.projectResult}>
      <div className={styles.resultContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>

        <div className={styles.finalImageWrapper} data-reveal-image>
          <Image
            src={finalImage}
            alt={finalImageAlt}
            fill
            className={styles.finalImage}
            sizes="100vw"
          />
        </div>
      </div>

      <div className={styles.footerNav}>
        <div className={styles.navContainer}>
          <Link href={nextProjectHref} className={styles.nextProjectLink}>
            <span className={styles.navLabel}>NEXT BUILD:</span>
            <span className={styles.projectName}>{nextProjectTitle}</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
