'use client'

import React, { useRef, useEffect, useState } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './featured-builds.module.scss'

type BuildTag = {
  label: string
}

type FeaturedBuild = {
  id: string
  title: string
  description: string
  image: string
  tags: BuildTag[]
  href: string
}

type FeaturedBuildsProps = {
  builds?: FeaturedBuild[]
}

const DEFAULT_BUILDS: FeaturedBuild[] = [
  {
    id: '1',
    title: 'Enterprise Dashboard',
    description: 'Scalable analytics platform built with React and TypeScript',
    image: '/api/placeholder/800/600',
    tags: [{ label: 'React' }, { label: 'Clean UI' }],
    href: '#',
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'High-performance storefront with optimized checkout flow',
    image: '/api/placeholder/800/600',
    tags: [{ label: 'Next.js' }, { label: 'TypeScript' }],
    href: '#',
  },
]

export const FeaturedBuilds = ({ builds = DEFAULT_BUILDS }: FeaturedBuildsProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  useRevealAnimation({
    trigger: sectionRef,
    start: 'top 80%',
    delay: 0,
    imageDuration: 1.2,
    textDuration: 0.8,
    textStagger: 0.05,
    textType: 'words',
  })

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted || !sectionRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const images = sectionRef.current?.querySelectorAll<HTMLElement>('[class*="parallaxImage"]')
        if (!images) return

        images.forEach((image) => {
          const card = image.closest('[class*="buildCard"]')
          if (!card) return

          gsap.to(image, {
            y: -100,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        return () => {
          ScrollTrigger.getAll().forEach((trigger) => {
            if (trigger.vars.trigger === sectionRef.current) {
              trigger.kill()
            }
          })
        }
      })
    })
  }, [isMounted])

  return (
    <section ref={sectionRef} className={styles.featuredBuilds}>
      <div className={styles.buildsContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          Featured Builds
        </h2>

        <div className={styles.buildsGrid}>
          {builds.map((build, index) => (
            <a key={build.id} href={build.href} className={styles.buildCard}>
              <div className={styles.imageWrapper}>
                <div
                  className={`${styles.buildImage} ${styles.parallaxImage}`}
                  style={{
                    backgroundColor: '#1a1a1a',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
              </div>
              <div className={styles.buildContent}>
                <h3 className={styles.buildTitle} data-reveal-text>
                  {build.title}
                </h3>
                <p className={styles.buildDescription} data-reveal-text>
                  {build.description}
                </p>
                <div className={styles.buildTags}>
                  {build.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className={styles.tag}>
                      &lt;{tag.label} /&gt;
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
