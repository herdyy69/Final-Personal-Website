'use client'

import React, { useRef } from 'react'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './collaboration-status.module.scss'

type DirectChannel = {
  platform: string
  value: string
  href?: string
}

type CollaborationStatusProps = {
  status?: string
  availability?: string
  nextMonth?: string
  channels?: DirectChannel[]
}

const DEFAULT_CHANNELS: DirectChannel[] = [
  { platform: 'email', value: 'herdyansah203@gmail.com', href: 'mailto:herdyansah203@gmail.com' },
  { platform: 'linkedin', value: '/in/herdyy69', href: 'https://linkedin.com/in/herdyy69' },
  { platform: 'github', value: '@herdyy69', href: 'https://github.com/herdyy69' },
]

export const CollaborationStatus = ({
  status = 'OPERATIONAL',
  availability = 'Available for 1 new partnership starting',
  nextMonth = 'Next Month',
  channels = DEFAULT_CHANNELS,
}: CollaborationStatusProps) => {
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
    <section ref={sectionRef} className={styles.collaborationStatus}>
      <div className={styles.statusContainer}>
        <div className={styles.statusBlock} data-reveal-text>
          <div className={styles.statusHeader}>
            <span className={styles.statusLabel}>STATUS:</span>
            <span className={styles.statusValue}>{status}</span>
            <span className={styles.statusDot}></span>
          </div>
          <p className={styles.statusDescription}>
            {availability} <span className={styles.nextMonth}>[{nextMonth}]</span>.
          </p>
        </div>

        <div className={styles.directChannels} data-reveal-text>
          <div className={styles.codeBlock}>
            <pre className={styles.codeContent}>
              <code>
                {`const connect = {`}
                {'\n'}
                {channels.map((channel, index) => (
                  <React.Fragment key={index}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.codeLineLink}
                      >
                        {`  ${channel.platform}: "${channel.value}",`}
                      </a>
                    ) : (
                      <span className={styles.codeLine}>
                        {`  ${channel.platform}: "${channel.value}",`}
                      </span>
                    )}
                    {index < channels.length - 1}
                  </React.Fragment>
                ))}
                {`};`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
