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
  const [curtainUp, setCurtainUp] = useState(false)

  const handleLoaderDone = useCallback(() => {
    // Layar hitam sudah penuh dari loader → geser naik reveal hero
    setTimeout(() => setCurtainUp(true), 200)
    setTimeout(() => setIsLoading(false), 1200)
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

      {/* Curtain — layar hitam yang geser naik */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background: '#000000',
          zIndex: 9998,
          pointerEvents: 'none',
          transform: curtainUp ? 'translateY(-100%)' : 'translateY(0%)',
          transition: curtainUp
            ? 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)'
            : 'none',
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
