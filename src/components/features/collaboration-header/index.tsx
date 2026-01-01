'use client'

import { useRef, useEffect, useState } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './collaboration-header.module.scss'

type CollaborationHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'INITIATE COLLABORATION',
  subtext: "// Ready to engineer something timeless? Let's define the parameters.",
}

export const CollaborationHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: CollaborationHeaderProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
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

  // GSAP DrawSVG animation
  useEffect(() => {
    if (!isMounted || !svgRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        // Get all drawable elements
        const paths = svgRef.current?.querySelectorAll<SVGPathElement>('path')
        const lines = svgRef.current?.querySelectorAll<SVGLineElement>('line')
        const circles = svgRef.current?.querySelectorAll<SVGCircleElement>('circle')

        if (!paths && !lines && !circles) return

        const allElements = [...(paths || []), ...(lines || []), ...(circles || [])]

        allElements.forEach((element, index) => {
          let length: number
          const el = element as SVGPathElement | SVGLineElement | SVGCircleElement

          if (el instanceof SVGPathElement || el instanceof SVGLineElement) {
            length = el.getTotalLength()
          } else if (el instanceof SVGCircleElement) {
            const r = el.r.baseVal.value
            length = 2 * Math.PI * r
          } else {
            return
          }

          gsap.set(el, {
            strokeDasharray: length,
            strokeDashoffset: length,
          })

          gsap.to(el, {
            strokeDashoffset: 0,
            duration: 1.2,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
              once: true,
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
    <section ref={sectionRef} className={styles.collaborationHeader}>
      <div className={styles.headerContainer}>
        <div className={styles.headerContent}>
          <h1 className={styles.headline} data-reveal-text>
            {headline}
          </h1>
          <p className={styles.subtext} data-reveal-text>
            {subtext}
          </p>
        </div>
        <div className={styles.visualGraphic} data-reveal-image>
          <svg
            ref={svgRef}
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.nodesSvg}
          >
            {/* Network/Collaboration diagram - Multiple nodes connecting */}
            {/* Central hub node */}
            <circle cx="120" cy="120" r="16" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="120" cy="120" r="3" fill="currentColor" />

            {/* Top nodes */}
            <circle cx="120" cy="60" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="120" cy="60" r="2.5" fill="currentColor" />
            <line x1="120" y1="72" x2="120" y2="104" stroke="currentColor" strokeWidth="1" />

            {/* Bottom nodes */}
            <circle cx="120" cy="180" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="120" cy="180" r="2.5" fill="currentColor" />
            <line x1="120" y1="168" x2="120" y2="136" stroke="currentColor" strokeWidth="1" />

            {/* Left nodes */}
            <circle cx="60" cy="120" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="60" cy="120" r="2.5" fill="currentColor" />
            <line x1="72" y1="120" x2="104" y2="120" stroke="currentColor" strokeWidth="1" />

            {/* Right nodes */}
            <circle cx="180" cy="120" r="12" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="180" cy="120" r="2.5" fill="currentColor" />
            <line x1="168" y1="120" x2="136" y2="120" stroke="currentColor" strokeWidth="1" />

            {/* Diagonal connections */}
            <circle cx="80" cy="80" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="80" cy="80" r="2" fill="currentColor" />
            <path
              d="M88 88 Q100 100 104 104"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />

            <circle cx="160" cy="80" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="160" cy="80" r="2" fill="currentColor" />
            <path
              d="M152 88 Q140 100 136 104"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />

            <circle cx="80" cy="160" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="80" cy="160" r="2" fill="currentColor" />
            <path
              d="M88 152 Q100 140 104 136"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />

            <circle cx="160" cy="160" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="160" cy="160" r="2" fill="currentColor" />
            <path
              d="M152 152 Q140 140 136 136"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
