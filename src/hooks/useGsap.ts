'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { GSAP_EASE, GSAP_DURATION, GSAP_STAGGER } from '@/lib/constants'

// Register once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
}

// ─── Scroll Reveal ─────────────────────────────────────────────────────

interface UseScrollRevealOptions {
  selector: string
  y?: number
  x?: number
  stagger?: number
  duration?: number
  start?: string
  once?: boolean
}

export function useScrollReveal(options: UseScrollRevealOptions) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(options.selector, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: options.start ?? 'top 80%',
          once: options.once ?? true,
        },
        opacity: 0,
        y: options.y ?? 40,
        x: options.x ?? 0,
        duration: options.duration ?? GSAP_DURATION,
        stagger: options.stagger ?? GSAP_STAGGER,
        ease: GSAP_EASE,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [options.selector, options.y, options.x, options.stagger, options.duration, options.start, options.once])

  return containerRef
}

// ─── Parallax ──────────────────────────────────────────────────────────

interface UseParallaxOptions {
  selector: string
  speed?: number
}

export function useParallax(options: UseParallaxOptions) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(options.selector, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: -(options.speed ?? 60),
        ease: 'none',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [options.selector, options.speed])

  return containerRef
}

// ─── Hero Text Reveal ─────────────────────────────────────────────────

export function useHeroReveal() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.from('.hero-label', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: GSAP_EASE,
      })
        .from('.hero-heading', {
          opacity: 0,
          y: 60,
          duration: 1,
          stagger: 0.1,
          ease: GSAP_EASE,
        }, '-=0.3')
        .from('.hero-sub', {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: GSAP_EASE,
        }, '-=0.5')
        .from('.hero-cta', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: GSAP_EASE,
        }, '-=0.4')
        .from('.hero-social', {
          opacity: 0,
          y: 10,
          duration: 0.5,
          stagger: 0.08,
          ease: GSAP_EASE,
        }, '-=0.3')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return sectionRef
}

// ─── Navbar Scroll ────────────────────────────────────────────────────

export function useNavbarScroll(theme: 'light' | 'dark') {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return
      const isScrolled = window.scrollY > 40
      gsap.to(navRef.current, {
        backgroundColor: isScrolled
          ? theme === 'dark'
            ? 'rgba(9, 9, 11, 0.85)'
            : 'rgba(255, 255, 255, 0.85)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        boxShadow: isScrolled
          ? theme === 'dark'
            ? '0 1px 0 rgba(255,255,255,0.06)'
            : '0 1px 0 rgba(0,0,0,0.06)'
          : 'none',
        duration: 0.3,
        ease: 'power2.out',
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [theme])

  return navRef
}
