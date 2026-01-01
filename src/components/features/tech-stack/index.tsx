'use client'

import { useRef, useEffect } from 'react'
import styles from './tech-stack.module.scss'

type TechStackProps = {
  items?: string[]
}

const DEFAULT_TECH_ITEMS = [
  'React',
  'Next.js',
  'Flutter',
  'Node',
  'AI',
  'TypeScript',
  'WordPress',
  'PostgreSQL',
  'AWS',
  'Docker',
  'GraphQL',
  'Redis',
  'MongoDB',
]

export const TechStack = ({ items = DEFAULT_TECH_ITEMS }: TechStackProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items]

  return (
    <section className={styles.techStack}>
      <div className={styles.marqueeContainer}>
        <div ref={containerRef} className={styles.marquee}>
          <div className={styles.marqueeContent}>
            {duplicatedItems.map((item, index) => (
              <span key={index} className={styles.techItem}>
                {item}
                {index < duplicatedItems.length - 1 && <span className={styles.separator}>•</span>}
              </span>
            ))}
          </div>
          <div className={styles.marqueeContent} aria-hidden="true">
            {duplicatedItems.map((item, index) => (
              <span key={index} className={styles.techItem}>
                {item}
                {index < duplicatedItems.length - 1 && <span className={styles.separator}>•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
