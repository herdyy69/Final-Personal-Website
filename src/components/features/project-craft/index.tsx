'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { useRevealAnimation } from '@/utilities/useRevealAnimation'
import styles from './project-craft.module.scss'

type ProjectCraftProps = {
  title?: string
  wireframeImage?: string
  finalImage?: string
  codeSnippet?: string
  codeLanguage?: string
}

const DEFAULT_CODE_SNIPPET = `// Custom React hook for data transformation
const useDataTransform = (rawData) => {
  const [processed, setProcessed] = useState(null)

  useEffect(() => {
    const transform = async () => {
      const result = await complexTransform(rawData)
      setProcessed(result)
    }
    transform()
  }, [rawData])

  return processed
}`

const DEFAULT_PROPS = {
  title: '02. THE CRAFT & LOGIC',
  wireframeImage: '/api/placeholder/800/600',
  finalImage: '/api/placeholder/800/600',
  codeSnippet: DEFAULT_CODE_SNIPPET,
  codeLanguage: 'javascript',
}

export const ProjectCraft = ({
  title = DEFAULT_PROPS.title,
  wireframeImage = DEFAULT_PROPS.wireframeImage,
  finalImage = DEFAULT_PROPS.finalImage,
  codeSnippet = DEFAULT_PROPS.codeSnippet,
  codeLanguage = DEFAULT_PROPS.codeLanguage,
}: ProjectCraftProps) => {
  const sectionRef = useRef<HTMLElement>(null)
  const codeSectionRef = useRef<HTMLDivElement>(null)

  useRevealAnimation({
    trigger: sectionRef,
    start: 'top 80%',
    delay: 0,
    imageDuration: 1.2,
    textDuration: 0.8,
    textStagger: 0.05,
    textType: 'words',
  })

  // Separate animation for code section (per line/paragraph)
  useEffect(() => {
    if (!codeSectionRef.current) return

    import('gsap').then(({ default: gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger)

        const codeLines = codeSectionRef.current?.querySelectorAll('code')
        if (!codeLines || codeLines.length === 0) return

        // Split code by lines for paragraph-based animation
        const codeElement = codeLines[0]
        const originalText = codeElement.textContent || ''
        const lines = originalText.split('\n')

        // Clear and rebuild with line breaks
        codeElement.innerHTML = lines
          .map((line, index) => `<span class="code-line" data-line="${index}">${line}</span>`)
          .join('\n')

        const lineElements = codeSectionRef.current?.querySelectorAll('.code-line')
        if (!lineElements) return

        // Animate each line
        gsap.fromTo(
          lineElements,
          {
            opacity: 0,
            y: 10,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: codeSectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          },
        )
      })
    })
  }, [])

  return (
    <section ref={sectionRef} className={styles.projectCraft}>
      <div className={styles.craftContainer}>
        <h2 className={styles.sectionTitle} data-reveal-text>
          {title}
        </h2>

        <div className={styles.comparisonSection}>
          <div className={styles.comparisonGrid}>
            <div className={styles.comparisonItem} data-reveal-image>
              <div className={styles.imageLabel}>WIREFRAME</div>
              <div className={styles.imageWrapper}>
                <Image
                  src={wireframeImage}
                  alt="Wireframe"
                  fill
                  className={styles.comparisonImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className={styles.comparisonItem} data-reveal-image>
              <div className={styles.imageLabel}>FINAL UI</div>
              <div className={styles.imageWrapper}>
                <Image
                  src={finalImage}
                  alt="Final UI"
                  fill
                  className={styles.comparisonImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
          <div className={styles.comparisonConnector}></div>
        </div>

        <div className={styles.codeSection}>
          <div ref={codeSectionRef} className={styles.codeBlock}>
            <pre className={styles.codeContent}>
              <code>{codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
