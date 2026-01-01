'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './builds-grid.module.scss'

type ProjectTag = string

type Project = {
  id: string
  title: string
  thumbnail: string
  tags: ProjectTag[]
}

type BuildsGridProps = {
  projects?: Project[]
}

const DEFAULT_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FINTECH ANALYTICS DASHBOARD',
    thumbnail: '/api/placeholder/800/600',
    tags: ['Next.js', 'Tailwind', 'Complex Logic'],
  },
  {
    id: '2',
    title: 'ENTERPRISE MANAGEMENT SYSTEM',
    thumbnail: '/api/placeholder/800/600',
    tags: ['React', 'Node.js', 'Scalable'],
  },
  {
    id: '3',
    title: 'AI-POWERED WORKFLOW AUTOMATION',
    thumbnail: '/api/placeholder/800/600',
    tags: ['OpenAI', 'Python', 'Automation'],
  },
  {
    id: '4',
    title: 'MINIMALIST LANDING PAGE',
    thumbnail: '/api/placeholder/800/600',
    tags: ['Next.js', 'GSAP', 'Clean UI'],
  },
]

export const BuildsGrid = ({ projects = DEFAULT_PROJECTS }: BuildsGridProps) => {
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
    <section ref={sectionRef} className={styles.buildsGrid}>
      <div className={styles.gridContainer}>
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard} data-reveal-image>
              <div className={styles.thumbnailWrapper}>
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className={styles.thumbnail}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle} data-reveal-text>
                  {project.title}
                </h3>
                <div className={styles.projectTags}>
                  {project.tags.map((tag, index) => (
                    <span key={index} className={styles.tag} data-reveal-text>
                      &lt;{tag} /&gt;
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
