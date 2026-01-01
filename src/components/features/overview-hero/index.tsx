'use client'

import { useRef, useEffect, useState } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './overview-hero.module.scss'

type OverviewHeroContent = {
  headline: string
  subtitle: string
  description: string
}

const DEFAULT_CONTENT: OverviewHeroContent = {
  headline: 'DIGITAL CRAFTSMANSHIP',
  subtitle:
    '// Merging old-school dedication with future-ready tech. Building tailored systems that stand the test of time.',
  description:
    'Senior Software Engineer specializing in elegant, scalable solutions. Bridging timeless engineering principles with cutting-edge technology to create systems that are both robust and forward-thinking.',
}

export const OverviewHero = ({ content = DEFAULT_CONTENT }: { content?: OverviewHeroContent }) => {
  const sectionRef = useRef<HTMLElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted || !subtitleRef.current) return

    const targetText = content.subtitle
    const chars = '01_/<#[]X_F8a'
    let frame = 0
    const totalFrames = 120
    let animationId: number

    // Set initial placeholder with exact same dimensions to prevent layout shift
    if (subtitleRef.current) {
      // Use invisible character with same width in monospace
      const placeholder = Array(targetText.length).fill('█').join('')
      subtitleRef.current.textContent = placeholder
    }

    // Simulate scramble effect
    const scramble = () => {
      if (frame < totalFrames) {
        let newText = ''
        const progress = frame / totalFrames

        for (let i = 0; i < targetText.length; i++) {
          const charProgress = i / targetText.length
          const revealThreshold = charProgress + 0.25
          const scrambleThreshold = charProgress

          if (progress > revealThreshold) {
            // Character is fully revealed
            newText += targetText[i]
          } else if (progress > scrambleThreshold) {
            // Character is scrambling - use monospace-safe chars
            newText += chars[Math.floor(Math.random() * chars.length)]
          } else {
            // Character not started yet
            newText += chars[Math.floor(Math.random() * chars.length)]
          }
        }

        if (subtitleRef.current) {
          subtitleRef.current.textContent = newText
        }
        frame++
        animationId = requestAnimationFrame(scramble)
      } else if (subtitleRef.current) {
        subtitleRef.current.textContent = targetText
      }
    }

    // Start animation after a delay
    const timeoutId = setTimeout(() => {
      scramble()
    }, 500)

    return () => {
      clearTimeout(timeoutId)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [isMounted, content.subtitle])

  const wireframeRef = useRef<HTMLDivElement>(null)

  useRevealAnimation({
    trigger: sectionRef,
    start: 'top 80%',
    delay: 0,
    imageDuration: 1.2,
    textDuration: 0.8,
    textStagger: 0.08,
    textType: 'words',
  })

  useEffect(() => {
    if (!isMounted || !wireframeRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const paths = wireframeRef.current?.querySelectorAll<SVGPathElement | SVGCircleElement>(
          '[class*="drawPath"]',
        )
        if (!paths) return

        paths.forEach((path, index) => {
          const length = path instanceof SVGPathElement ? path.getTotalLength() : 2 * Math.PI * 30
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          })

          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.5,
            delay: index * 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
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
    <section ref={sectionRef} className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 className={styles.headline} data-reveal-text>
            {content.headline}
          </h1>

          <div className={styles.subtitleWrapper}>
            <p ref={subtitleRef} className={styles.subtitle}>
              {content.subtitle}
            </p>
          </div>

          <p className={styles.description} data-reveal-text>
            {content.description}
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div ref={wireframeRef} className={styles.wireframe} data-reveal-image>
            <svg
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.wireframeSvg}
            >
              {/* Wireframe illustration - will be animated with DrawSVG */}
              <path
                d="M50 50 L350 50 L350 350 L50 350 Z"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="frame"
              />
              <path
                d="M200 50 L200 350"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="vertical"
              />
              <path
                d="M50 200 L350 200"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="horizontal"
              />
              <circle
                cx="125"
                cy="125"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="circle1"
              />
              <circle
                cx="275"
                cy="125"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="circle2"
              />
              <circle
                cx="125"
                cy="275"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="circle3"
              />
              <circle
                cx="275"
                cy="275"
                r="30"
                stroke="currentColor"
                strokeWidth="1"
                className={styles.drawPath}
                data-path="circle4"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
