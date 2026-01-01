'use client'

import React, { useRef, useEffect, useState } from 'react'
import styles from './stats-strip.module.scss'

type Stat = {
  label: string
  value: string
}

type StatsStripProps = {
  stats?: Stat[]
}

const DEFAULT_STATS: Stat[] = [
  { label: 'YEARS DEDICATION', value: '3+' },
  { label: 'PROJECTS', value: '40+' },
  { label: 'TECHNOLOGIES', value: '20+' },
]

export const StatsStrip = ({ stats = DEFAULT_STATS }: StatsStripProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted || !sectionRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const dividers = sectionRef.current?.querySelectorAll<SVGLineElement>('[class*="drawLine"]')
        if (!dividers) return

        dividers.forEach((line) => {
          const length = line.getTotalLength()
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length,
          })

          gsap.to(line, {
            strokeDashoffset: 0,
            duration: 1.5,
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
    <section ref={sectionRef} className={styles.statsStrip}>
      <div className={styles.statsContainer}>
        {stats.map((stat, index) => (
          <React.Fragment key={index}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>[ {stat.value} </span>
              <span className={styles.statLabel}>{stat.label} ]</span>
            </div>
            {index < stats.length - 1 && (
              <svg
                className={styles.divider}
                width="1"
                height="40"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="40"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="draw-line"
                />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
