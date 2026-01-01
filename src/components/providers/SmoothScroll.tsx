'use client'

import { useEffect, useRef } from 'react'
import type Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    let lenisInstance: Lenis | null = null
    let rafId: number | null = null

    // Dynamically import Lenis to avoid SSR issues
    import('lenis').then((LenisModule) => {
      const Lenis = LenisModule.default

      // Initialize Lenis
      lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      })

      lenisRef.current = lenisInstance

      // Connect Lenis with GSAP ScrollTrigger
      lenisInstance.on('scroll', ScrollTrigger.update)

      // Use requestAnimationFrame for smooth scrolling
      function raf(time: number) {
        if (lenisInstance) {
          lenisInstance.raf(time)
          rafId = requestAnimationFrame(raf)
        }
      }

      rafId = requestAnimationFrame(raf)
    })

    // Update ScrollTrigger on resize
    const handleResize = () => {
      ScrollTrigger.refresh()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
      if (lenisInstance) {
        lenisInstance.destroy()
        lenisInstance.off('scroll', ScrollTrigger.update)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <>{children}</>
}
