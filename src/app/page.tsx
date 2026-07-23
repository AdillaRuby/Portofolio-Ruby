'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState, useCallback } from 'react'
import { usePortfolioStore } from '@/store/usePortfolioStore'
import Navbar from '@/components/Navbar'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Certificates from '@/components/sections/Certificates'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

// Dynamic imports for heavy 3D components (no SSR)
const Loader = dynamic(() => import('@/components/Loader'), { ssr: false })
const Hero = dynamic(() => import('@/components/sections/Hero'), { ssr: false })

export default function Home() {
  const { setTheme, isLoading, setIsLoading } = usePortfolioStore()
  const [mounted, setMounted] = useState(false)
  const [eyeClose, setEyeClose] = useState(false)
  const [eyeOpen,  setEyeOpen]  = useState(false)

  const handleLoaderDone = useCallback(() => {
    // Loader is done → close the curtain → open curtain → remove loader
    setEyeClose(true)
    setTimeout(() => setEyeOpen(true),                       500)
    setTimeout(() => setIsLoading(false),                   1100)
  }, [setIsLoading])

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
    const initial = saved ?? preferred
    setTheme(initial)
  }, [setTheme])

  if (!mounted) return null

  return (
    <>
      {isLoading && <Loader onDone={handleLoaderDone} />}

      {/* Eye-blink curtain — top panel */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#000000',
          zIndex: 9998,
          pointerEvents: 'none',
          transform: eyeOpen
            ? 'translateY(-100%)'
            : eyeClose
            ? 'translateY(0%)'
            : 'translateY(-100%)',
          transition: eyeOpen
            ? 'transform 0.6s cubic-bezier(0.76,0,0.24,1)'
            : 'transform 0.45s cubic-bezier(0.76,0,0.24,1)',
        }}
      />

      {/* Eye-blink curtain — bottom panel */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: '#000000',
          zIndex: 9998,
          pointerEvents: 'none',
          transform: eyeOpen
            ? 'translateY(100%)'
            : eyeClose
            ? 'translateY(0%)'
            : 'translateY(100%)',
          transition: eyeOpen
            ? 'transform 0.6s cubic-bezier(0.76,0,0.24,1)'
            : 'transform 0.45s cubic-bezier(0.76,0,0.24,1)',
        }}
      />

      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
