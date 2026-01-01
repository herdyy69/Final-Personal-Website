'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './expertise-modules.module.scss'

type Module = {
  number: string
  title: string
  description: string
  tags: string[]
  visualType: 'grid' | 'chart' | 'network'
}

type ExpertiseModulesProps = {
  modules?: Module[]
}

const DEFAULT_MODULES: Module[] = [
  {
    number: '01',
    title: 'VISUAL INTERFACE',
    description:
      'High-performance company profiles & landing pages. Focus on clean aesthetic and speed.',
    tags: ['Figma', 'React', 'Responsive'],
    visualType: 'grid',
  },
  {
    number: '02',
    title: 'SYSTEM LOGIC',
    description:
      'Complex management tools (PM/ERP) simplified. Transforming raw data into actionable dashboards.',
    tags: ['Node.js', 'Real-time', 'Scalable'],
    visualType: 'chart',
  },
  {
    number: '03',
    title: 'INTEGRATED AI',
    description: 'Automating workflows using experimental tech and LLM integration.',
    tags: ['OpenAI', 'Automation', 'Python'],
    visualType: 'network',
  },
]

export const ExpertiseModules = ({ modules = DEFAULT_MODULES }: ExpertiseModulesProps) => {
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

  const renderVisual = (type: Module['visualType']) => {
    switch (type) {
      case 'grid':
        return (
          <svg viewBox="0 0 200 120" fill="none" className={styles.moduleVisual}>
            {/* Grid layout wireframe */}
            <rect x="20" y="20" width="50" height="30" stroke="currentColor" strokeWidth="1" />
            <rect x="80" y="20" width="50" height="30" stroke="currentColor" strokeWidth="1" />
            <rect x="140" y="20" width="40" height="30" stroke="currentColor" strokeWidth="1" />
            <rect x="20" y="60" width="160" height="40" stroke="currentColor" strokeWidth="1" />
          </svg>
        )
      case 'chart':
        return (
          <svg viewBox="0 0 200 120" fill="none" className={styles.moduleVisual}>
            {/* Data chart wireframe */}
            <path
              d="M20 100 L50 80 L80 60 L110 70 L140 40 L170 50 L180 30"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="1" />
            <line x1="20" y1="100" x2="20" y2="30" stroke="currentColor" strokeWidth="1" />
          </svg>
        )
      case 'network':
        return (
          <svg viewBox="0 0 200 120" fill="none" className={styles.moduleVisual}>
            {/* Neural network nodes */}
            <circle cx="40" cy="30" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="30" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="160" cy="30" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="70" cy="60" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="130" cy="60" r="8" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="90" r="8" stroke="currentColor" strokeWidth="1" />
            <line x1="40" y1="30" x2="70" y2="60" stroke="currentColor" strokeWidth="0.5" />
            <line x1="100" y1="30" x2="70" y2="60" stroke="currentColor" strokeWidth="0.5" />
            <line x1="100" y1="30" x2="130" y2="60" stroke="currentColor" strokeWidth="0.5" />
            <line x1="160" y1="30" x2="130" y2="60" stroke="currentColor" strokeWidth="0.5" />
            <line x1="70" y1="60" x2="100" y2="90" stroke="currentColor" strokeWidth="0.5" />
            <line x1="130" y1="60" x2="100" y2="90" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section ref={sectionRef} className={styles.expertiseModules}>
      <div className={styles.modulesContainer}>
        {modules.map((module, index) => (
          <div key={index} className={styles.moduleCard} data-reveal-image>
            <div className={styles.moduleContent}>
              <div className={styles.moduleHeader}>
                <span className={styles.moduleNumber}>{module.number}.</span>
                <h2 className={styles.moduleTitle} data-reveal-text>
                  {module.title}
                </h2>
              </div>
              <p className={styles.moduleDescription} data-reveal-text>
                {module.description}
              </p>
              <div className={styles.moduleTags}>
                {module.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles.tag} data-reveal-text>
                    [{tag}]
                  </span>
                ))}
              </div>
            </div>
            <div className={styles.moduleVisualWrapper}>{renderVisual(module.visualType)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
