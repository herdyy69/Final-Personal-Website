'use client'

import { useRef, useEffect, useState } from 'react'
import styles from './terminal-block.module.scss'

type TerminalBlockProps = {
  commands?: string[]
}

const DEFAULT_COMMANDS = [
  '> root@herdy: initializing old_soul_ethics...',
  '> Loading craftsmanship principles...',
  '> System ready.',
]

export const TerminalBlock = ({ commands = DEFAULT_COMMANDS }: TerminalBlockProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [displayedCommands, setDisplayedCommands] = useState<string[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < commands.length) {
        setDisplayedCommands((prev) => [...prev, commands[currentIndex]])
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, 800)

    return () => clearInterval(interval)
  }, [isMounted, commands])

  return (
    <section ref={sectionRef} className={styles.terminalBlock}>
      <div className={styles.terminalContainer}>
        <div className={styles.terminalWindow}>
          <div className={styles.terminalHeader}>
            <div className={styles.terminalDots}>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
              <span className={styles.dot}></span>
            </div>
            <span className={styles.terminalTitle}>terminal</span>
          </div>
          <div className={styles.terminalContent}>
            {displayedCommands.map((command, index) => (
              <div key={index} className={styles.commandLine}>
                <span className={styles.prompt}>{command}</span>
                {index === displayedCommands.length - 1 && (
                  <span className={styles.cursor}>_</span>
                )}
              </div>
            ))}
            {displayedCommands.length === 0 && (
              <div className={styles.commandLine}>
                <span className={styles.cursor}>_</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
