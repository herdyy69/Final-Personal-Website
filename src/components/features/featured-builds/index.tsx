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
  const badgeRef = useRef<HTMLDivElement>(null)
  const svgRefs = useRef<Map<number, SVGSVGElement>>(new Map())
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

  // GSAP animation for dangling badge
  useEffect(() => {
    if (!isMounted || !badgeRef.current) return

    const animations: Array<{ kill: () => void }> = []

    import('gsap').then(({ default: gsap }) => {
      if (!badgeRef.current) return

      // Set transform origin to top center for natural swing
      gsap.set(badgeRef.current, { transformOrigin: 'top center' })

      // Create dangling/swinging animation with slight randomness
      const rotation = 2 + Math.random() * 2 // 2-4 degrees
      const duration = 1.8 + Math.random() * 0.4 // 1.8-2.2 seconds

      const animation = gsap.to(badgeRef.current, {
        rotation: rotation,
        duration: duration,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 0.5, // Stagger start time
      })

      animations.push(animation)
    })

    return () => {
      animations.forEach((anim) => anim.kill())
    }
  }, [isMounted])

  // GSAP DrawSVG animation for placeholder icons
  useEffect(() => {
    if (!isMounted || !sectionRef.current) return

    const scrollTriggers: Array<{ kill: () => void }> = []

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        svgRefs.current.forEach((svg, index) => {
          if (!svg) return

          const placeholderElement = svg.closest(`[class*="placeholderCard"]`)
          if (!placeholderElement) return

          // Get all drawable elements (paths, lines, rects, circles)
          const paths = svg.querySelectorAll<SVGPathElement>('path')
          const lines = svg.querySelectorAll<SVGLineElement>('line')
          const rects = svg.querySelectorAll<SVGRectElement>('rect')
          const circles = svg.querySelectorAll<SVGCircleElement>('circle')

          const allElements = [...paths, ...lines, ...rects, ...circles]

          allElements.forEach((element) => {
            let length: number
            const el = element as
              | SVGPathElement
              | SVGLineElement
              | SVGRectElement
              | SVGCircleElement

            if (el instanceof SVGPathElement) {
              length = el.getTotalLength()
            } else if (el instanceof SVGLineElement) {
              const x1 = el.x1.baseVal.value
              const y1 = el.y1.baseVal.value
              const x2 = el.x2.baseVal.value
              const y2 = el.y2.baseVal.value
              length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
            } else if (el instanceof SVGRectElement) {
              const width = el.width.baseVal.value
              const height = el.height.baseVal.value
              length = (width + height) * 2 // Perimeter
            } else if (el instanceof SVGCircleElement) {
              const r = el.r.baseVal.value
              length = 2 * Math.PI * r // Circumference
            } else {
              return
            }

            // Set initial state
            el.style.strokeDasharray = `${length}`
            el.style.strokeDashoffset = `${length}`

            // Animate drawing
            const st = gsap.to(el, {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: placeholderElement,
                start: 'top 80%',
                toggleActions: 'play none none none',
                once: true,
              },
            })

            if (st && st.scrollTrigger) {
              scrollTriggers.push(st.scrollTrigger)
            }
          })
        })

        return () => {
          scrollTriggers.forEach((trigger) => {
            trigger.kill()
          })
        }
      })
    })
  }, [isMounted, builds])

  return (
    <section ref={sectionRef} className={styles.featuredBuilds}>
      <div className={styles.buildsContainer}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle} data-reveal-text>
            Featured Builds
          </h2>
          <div ref={badgeRef} className={styles.hangingBadge}>
            <div className={styles.badgeString} />
            <span className={styles.badgeText}>under construction</span>
          </div>
        </div>

        <div className={styles.buildsGrid}>
          {builds.map((build, index) => (
            <div key={build.id} className={styles.placeholderCard}>
              <div className={styles.placeholderVisual}>
                <svg
                  ref={(el) => {
                    if (el) svgRefs.current.set(index, el)
                  }}
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.placeholderSvg}
                >
                  {/* Placeholder icon - Folder/Project icon */}
                  <rect
                    x="30"
                    y="60"
                    width="140"
                    height="120"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    rx="4"
                    opacity="0.3"
                  />
                  <path
                    d="M30 60 L60 60 L65 40 L85 40 L90 60"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.3"
                  />
                  {/* Decorative lines */}
                  <line
                    x1="50"
                    y1="100"
                    x2="150"
                    y2="100"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                  <line
                    x1="50"
                    y1="130"
                    x2="150"
                    y2="130"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                  <line
                    x1="50"
                    y1="160"
                    x2="120"
                    y2="160"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                  {/* Corner brackets */}
                  <path
                    d="M40 70 L30 70 L30 80"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M160 70 L170 70 L170 80"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M40 170 L30 170 L30 160"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M160 170 L170 170 L170 160"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className={styles.placeholderText}>
                <span className={styles.placeholderLabel}>Coming Soon</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
