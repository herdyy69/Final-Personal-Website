'use client'

import { useRef, useEffect, useState } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './expertise-header.module.scss'

type ExpertiseHeaderProps = {
  headline?: string
  subtext?: string
}

const DEFAULT_CONTENT = {
  headline: 'CAPABILITIES',
  subtext: '// Deploying robust solutions for complex problems',
}

export const ExpertiseHeader = ({
  headline = DEFAULT_CONTENT.headline,
  subtext = DEFAULT_CONTENT.subtext,
}: ExpertiseHeaderProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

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
    if (!isMounted || !svgRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        // Get all drawable elements
        const paths = svgRef.current?.querySelectorAll<SVGPathElement>('path')
        const lines = svgRef.current?.querySelectorAll<SVGLineElement>('line')
        const rects = svgRef.current?.querySelectorAll<SVGRectElement>('rect')
        const circles = svgRef.current?.querySelectorAll<SVGCircleElement>('circle')

        if (!paths && !lines && !rects && !circles) return

        const allElements = [
          ...(paths || []),
          ...(lines || []),
          ...(rects || []),
          ...(circles || []),
        ]

        allElements.forEach((element, index) => {
          let length: number
          const el = element as SVGPathElement | SVGLineElement | SVGRectElement | SVGCircleElement

          if (el instanceof SVGPathElement || el instanceof SVGLineElement) {
            length = el.getTotalLength()
          } else if (el instanceof SVGRectElement) {
            const w = el.width.baseVal.value
            const h = el.height.baseVal.value
            length = 2 * (w + h)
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
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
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
    <section ref={sectionRef} className={styles.expertiseHeader}>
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
            className={styles.architectureDiagram}
          >
            {/* Architecture/Component diagram - Connected modules */}
            {/* Top layer - Entry points */}
            <rect
              x="80"
              y="20"
              width="80"
              height="35"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              rx="2"
            />
            {/* Connection lines from top */}
            <path
              d="M120 55 L120 80"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M120 55 L80 100"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M120 55 L160 100"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            {/* Middle layer - Core modules */}
            <rect
              x="40"
              y="100"
              width="70"
              height="35"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              rx="2"
            />
            <rect
              x="130"
              y="100"
              width="70"
              height="35"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              rx="2"
            />
            {/* Connection lines from middle */}
            <path
              d="M75 135 L75 155"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M165 135 L165 155"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M75 135 L120 155"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M165 135 L120 155"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            {/* Bottom layer - Output */}
            <rect
              x="65"
              y="155"
              width="110"
              height="35"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
              rx="2"
            />
            {/* Side nodes - Supporting systems */}
            <circle
              cx="30"
              cy="117"
              r="8"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              className={styles.node}
            />
            <circle
              cx="210"
              cy="117"
              r="8"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              className={styles.node}
            />
            <path
              d="M30 117 L40 117"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            <path
              d="M200 117 L210 117"
              stroke="currentColor"
              strokeWidth="1"
              className={styles.connectionLine}
            />
            {/* Additional connection nodes */}
            <circle cx="120" cy="80" r="3" fill="currentColor" className={styles.node} />
            <circle cx="75" cy="155" r="3" fill="currentColor" className={styles.node} />
            <circle cx="165" cy="155" r="3" fill="currentColor" className={styles.node} />
            <circle cx="120" cy="155" r="3" fill="currentColor" className={styles.node} />
          </svg>
        </div>
      </div>
    </section>
  )
}
