'use client'

import { useEffect, useRef } from 'react'

interface UseLenisOptions {
  lerp?: number
  duration?: number
  smoothWheel?: boolean
}

export function useLenis(options: UseLenisOptions = {}) {
  const lenisRef = useRef<import('lenis').default | null>(null)

  useEffect(() => {
    let lenis: import('lenis').default

    const init = async () => {
      const LenisModule = await import('lenis')
      const Lenis = LenisModule.default

      lenis = new Lenis({
        lerp: options.lerp ?? 0.08,
        duration: options.duration ?? 1.2,
        smoothWheel: options.smoothWheel ?? true,
      })

      lenisRef.current = lenis

      const raf = (time: number) => {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)
    }

    init()

    return () => {
      lenis?.destroy()
      lenisRef.current = null
    }
  }, [options.lerp, options.duration, options.smoothWheel])

  return lenisRef
}
