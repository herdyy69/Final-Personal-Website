import { useEffect, useRef, useState, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

interface RevealAnimationOptions {
  trigger?: string | Element | RefObject<HTMLElement | null>
  start?: string
  delay?: number
  imageDuration?: number
  textDuration?: number
  textStagger?: number
  textType?: 'words' | 'lines'
  onComplete?: () => void
}

interface SplitInstance {
  element: Element
  split: SplitText
}

/**
 * Hook untuk animasi reveal dengan polygon clip-path untuk images dan text splitter
 *
 * Usage:
 * 1. Tambahkan data-reveal-image pada wrapper image: <div data-reveal-image><img /></div>
 * 2. Tambahkan data-reveal-text pada element text: <p data-reveal-text>Text here</p>
 * 3. Panggil hook dengan options: useRevealAnimation({ trigger: '.section', textType: 'lines' })
 */
export function useRevealAnimation(options: RevealAnimationOptions = {}) {
  const [isMounted, setIsMounted] = useState(false)
  const splitInstancesRef = useRef<SplitInstance[]>([])
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      const {
        trigger = 'body',
        start = 'top 80%',
        delay = 0.3,
        imageDuration = 1.4,
        textDuration = 1,
        textStagger = 0.1,
        textType = 'lines',
        onComplete,
      } = options

      let triggerElement: Element | null = null
      if (typeof trigger === 'string') {
        triggerElement = document.querySelector(trigger)
      } else if (trigger && 'current' in trigger) {
        triggerElement = trigger.current
      } else {
        triggerElement = trigger as Element
      }
      if (!triggerElement) return

      // Find all elements with data-reveal attributes within trigger element
      const imageElements = triggerElement.querySelectorAll<HTMLElement>('[data-reveal-image]')
      const textElements = triggerElement.querySelectorAll<HTMLElement>('[data-reveal-text]')

      if (imageElements.length === 0 && textElements.length === 0) return

      // Reset images dengan clip-path polygon dari bawah
      imageElements.forEach((wrapper) => {
        const image = wrapper.querySelector('img')
        if (image) {
          gsap.set(image, {
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
          })
        }
      })

      // Split semua text
      const allTextElements: Element[] = []
      textElements.forEach((element) => {
        // Check if element is valid and has content
        if (!element || !element.parentNode || !element.textContent?.trim()) return

        try {
          const split = new SplitText(element, { type: textType })
          const textParts = textType === 'words' ? split.words : split.lines

          if (textParts && textParts.length > 0) {
            splitInstancesRef.current.push({
              element,
              split,
            })
            allTextElements.push(...textParts)
          }
        } catch (error) {
          console.warn('SplitText failed for element:', element, error)
        }
      })

      // Set initial state untuk semua text
      if (allTextElements.length > 0) {
        gsap.set(allTextElements, {
          opacity: 0,
          y: 30,
        })
      }

      // Collect all images
      const allImages: HTMLImageElement[] = []
      imageElements.forEach((wrapper) => {
        const image = wrapper.querySelector('img')
        if (image) {
          allImages.push(image)
        }
      })

      // Timeline animation dengan ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start,
          toggleActions: 'play none none none',
          once: true,
          onEnter: () => {
            if (onComplete) onComplete()
          },
        },
        defaults: { ease: 'power3.out' },
        paused: true,
      })

      // Animate images reveal up dengan polygon
      if (allImages.length > 0) {
        tl.to(
          allImages,
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: imageDuration,
          },
          delay,
        )
      }

      // Animate text dengan stagger
      if (allTextElements.length > 0) {
        tl.to(
          allTextElements,
          {
            opacity: 1,
            y: 0,
            duration: textDuration,
            stagger: textStagger,
          },
          allImages.length > 0 ? `-=${0.8 - delay}` : delay,
        )
      }

      // Store scroll trigger for cleanup
      const triggers = ScrollTrigger.getAll()
      scrollTriggerRef.current = triggers[triggers.length - 1] || null

      // Refresh ScrollTrigger untuk memastikan posisi benar
      ScrollTrigger.refresh()
    }, 100)

    return () => {
      clearTimeout(timeoutId)

      // Cleanup ScrollTrigger
      if (scrollTriggerRef.current) {
        try {
          scrollTriggerRef.current.kill()
        } catch (error) {
          console.warn('Failed to kill ScrollTrigger:', error)
        }
      }

      // Revert all split instances
      splitInstancesRef.current.forEach(({ split }) => {
        if (split && split.revert) {
          try {
            split.revert()
          } catch (error) {
            console.warn('Failed to revert SplitText:', error)
          }
        }
      })
      splitInstancesRef.current = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMounted])

  return { isMounted }
}

/**
 * Helper function untuk animasi reveal manual (tanpa ScrollTrigger)
 * Berguna untuk animasi saat konten berubah secara dinamis
 */
export function animateReveal(
  imageSelector: string | HTMLElement | null,
  textSelector: string | HTMLElement | null,
  options: {
    imageDuration?: number
    textDuration?: number
    textStagger?: number
    textType?: 'words' | 'lines'
  } = {},
): () => void {
  const {
    imageDuration = 1.2,
    textDuration = 0.8,
    textStagger = 0.05,
    textType = 'words',
  } = options

  const splitInstances: SplitInstance[] = []

  // Find image elements
  const imageElements: HTMLImageElement[] = []
  if (imageSelector) {
    if (typeof imageSelector === 'string') {
      const wrappers = document.querySelectorAll<HTMLElement>(imageSelector)
      wrappers.forEach((wrapper) => {
        const img = wrapper.querySelector('img')
        if (img) imageElements.push(img)
      })
    } else {
      const img = imageSelector.querySelector('img')
      if (img) imageElements.push(img)
    }
  }

  // Find text elements
  const textElements: HTMLElement[] = []
  if (textSelector) {
    if (typeof textSelector === 'string') {
      textElements.push(...Array.from(document.querySelectorAll<HTMLElement>(textSelector)))
    } else {
      textElements.push(textSelector)
    }
  }

  // Reset images
  imageElements.forEach((image) => {
    gsap.set(image, {
      clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    })
  })

  // Split text
  const allTextParts: Element[] = []
  textElements.forEach((element) => {
    // Check if element is valid and has content
    if (!element || !element.parentNode || !element.textContent?.trim()) return

    try {
      const split = new SplitText(element, { type: textType })
      const parts = textType === 'words' ? split.words : split.lines
      if (parts && parts.length > 0) {
        splitInstances.push({ element, split })
        allTextParts.push(...parts)
      }
    } catch (error) {
      console.warn('SplitText failed for element:', element, error)
    }
  })

  // Set initial state untuk text
  if (allTextParts.length > 0) {
    gsap.set(allTextParts, {
      opacity: 0,
      y: 30,
    })
  }

  // Timeline animation
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  // Animate images
  if (imageElements.length > 0) {
    tl.to(imageElements, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: imageDuration,
    })
  }

  // Animate text
  if (allTextParts.length > 0) {
    tl.to(
      allTextParts,
      {
        opacity: 1,
        y: 0,
        duration: textDuration,
        stagger: textStagger,
      },
      imageElements.length > 0 ? '-=0.6' : 0,
    )
  }

  // Return cleanup function
  return () => {
    splitInstances.forEach(({ split }) => {
      if (split && split.revert) {
        split.revert()
      }
    })
  }
}
