'use client'

import { useRef, useEffect, useState } from 'react'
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
      'Building high-performance company profiles and landing pages with intentional design decisions. Every component optimized for speed, accessibility, and maintainability. Clean code architecture that scales from prototype to production without compromising visual quality or user experience.',
    tags: ['Figma', 'React', 'Responsive', 'Performance'],
    visualType: 'grid',
  },
  {
    number: '02',
    title: 'SYSTEM LOGIC',
    description:
      'Engineering complex management tools (PM/ERP) by transforming raw data into clear, actionable insights. Building robust backend systems that handle real-time operations, complex data relationships, and scalable architectures. Dashboards that reveal patterns without overwhelming users.',
    tags: ['Node.js', 'Real-time', 'Scalable', 'Architecture'],
    visualType: 'chart',
  },
  {
    number: '03',
    title: 'INTEGRATED AI',
    description:
      'Implementing AI-powered automation through LLM integration and experimental technology. Creating intelligent workflows that augment human decision-making. Building reliable systems that leverage AI capabilities while maintaining clear control boundaries and predictable outcomes.',
    tags: ['OpenAI', 'Automation', 'Python', 'LLM'],
    visualType: 'network',
  },
]

export const ExpertiseModules = ({ modules = DEFAULT_MODULES }: ExpertiseModulesProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<Map<number, HTMLElement>>(new Map())
  const svgRefs = useRef<Map<number, SVGSVGElement>>(new Map())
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
    if (!isMounted) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const scrollTriggers: ScrollTrigger[] = []

        // Animate all SVG elements with per-card trigger
        svgRefs.current.forEach((svg, moduleIndex) => {
          if (!svg) return
          const cardElement = cardRefs.current.get(moduleIndex)
          if (!cardElement) return

          // Get all drawable elements
          const paths = svg.querySelectorAll<SVGPathElement>('path')
          const lines = svg.querySelectorAll<SVGLineElement>('line')
          const rects = svg.querySelectorAll<SVGRectElement>('rect')
          const circles = svg.querySelectorAll<SVGCircleElement>('circle')

          const allElements = [...paths, ...lines, ...rects, ...circles]

          allElements.forEach((element, elementIndex) => {
            let length: number
            const el = element as
              | SVGPathElement
              | SVGLineElement
              | SVGRectElement
              | SVGCircleElement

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

            const trigger = gsap.to(el, {
              strokeDashoffset: 0,
              duration: 1.2,
              delay: elementIndex * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: cardElement,
                start: 'top 70%',
                toggleActions: 'play none none none',
                once: true,
              },
            })

            const st = ScrollTrigger.getById(trigger.scrollTrigger?.vars.id as string)
            if (st) scrollTriggers.push(st)
          })
        })

        return () => {
          scrollTriggers.forEach((trigger) => {
            trigger.kill()
          })
        }
      })
    })
  }, [isMounted, modules])

  const setSvgRef = (index: number) => (el: SVGSVGElement | null) => {
    if (el) {
      svgRefs.current.set(index, el)
    }
  }

  const setCardRef = (index: number) => (el: HTMLElement | null) => {
    if (el) {
      cardRefs.current.set(index, el)
    }
  }

  const renderVisual = (type: Module['visualType'], index: number) => {
    switch (type) {
      case 'grid':
        return (
          <svg
            ref={setSvgRef(index)}
            viewBox="0 0 200 120"
            fill="none"
            className={styles.moduleVisual}
          >
            {/* Grid layout wireframe */}
            <rect
              x="20"
              y="20"
              width="50"
              height="30"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <rect
              x="80"
              y="20"
              width="50"
              height="30"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <rect
              x="140"
              y="20"
              width="40"
              height="30"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <rect
              x="20"
              y="60"
              width="160"
              height="40"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        )
      case 'chart':
        return (
          <svg
            ref={setSvgRef(index)}
            viewBox="0 0 200 120"
            fill="none"
            className={styles.moduleVisual}
          >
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
          <svg
            ref={setSvgRef(index)}
            viewBox="0 0 200 120"
            fill="none"
            className={styles.moduleVisual}
          >
            {/* Neural network nodes */}
            <circle cx="40" cy="30" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="100" cy="30" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="160" cy="30" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="70" cy="60" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="130" cy="60" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
            <circle cx="100" cy="90" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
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
          <div key={index} ref={setCardRef(index)} className={styles.moduleCard} data-reveal-image>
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
            <div className={styles.moduleVisualWrapper}>
              {renderVisual(module.visualType, index)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
