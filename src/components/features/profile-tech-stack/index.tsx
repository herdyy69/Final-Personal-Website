'use client'

import { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './profile-tech-stack.module.scss'

type TechCategory = {
  name: string
  items: string[]
}

type ProfileTechStackProps = {
  title?: string
  categories?: TechCategory[]
}

const DEFAULT_CATEGORIES: TechCategory[] = [
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'Flutter', 'WordPress', 'GSAP', 'Tailwind'],
  },
  {
    name: 'Backend & Logic',
    items: ['Node.js', 'Laravel', 'Python (for AI)'],
  },
  {
    name: 'Tools & AI',
    items: ['Figma', 'Git', 'OpenAI API', 'Docker'],
  },
]

export const ProfileTechStack = ({
  title = 'TECHNICAL STACK_',
  categories = DEFAULT_CATEGORIES,
}: ProfileTechStackProps) => {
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
    <section ref={sectionRef} className={styles.profileTechStack}>
      <div className={styles.techStackContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>

        <div className={styles.categoriesGrid}>
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className={styles.category}>
              <h3 className={styles.categoryTitle} data-reveal-text>
                {category.name}
              </h3>
              <ul className={styles.techList}>
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className={styles.techItem} data-reveal-text>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
