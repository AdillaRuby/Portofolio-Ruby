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
    // Cosmos fades out (1.2s) → eye curtain closes → opens → loader unmounts
    setEyeClose(true)                                      // start closing immediately
    setTimeout(() => setEyeOpen(true),          600)       // hold 0.6s then open
    setTimeout(() => setIsLoading(false),       1400)      // unmount loader after open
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

      {/* Eye-blink curtain — top eyelid */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: '-5%',
          right: '-5%',
          height: '55%',
          background: '#000000',
          zIndex: 9998,
          pointerEvents: 'none',
          borderRadius: '0 0 50% 50%',
          transform: eyeOpen
            ? 'translateY(-105%)'
            : eyeClose
            ? 'translateY(0%)'
            : 'translateY(-105%)',
          transition: eyeOpen
            ? 'transform 0.75s cubic-bezier(0.87,0,0.13,1)'
            : 'transform 0.5s cubic-bezier(0.87,0,0.13,1)',
        }}
      />

      {/* Eye-blink curtain — bottom eyelid */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 0,
          left: '-5%',
          right: '-5%',
          height: '55%',
          background: '#000000',
          zIndex: 9998,
          pointerEvents: 'none',
          borderRadius: '50% 50% 0 0',
          transform: eyeOpen
            ? 'translateY(105%)'
            : eyeClose
            ? 'translateY(0%)'
            : 'translateY(105%)',
          transition: eyeOpen
            ? 'transform 0.75s cubic-bezier(0.87,0,0.13,1)'
            : 'transform 0.5s cubic-bezier(0.87,0,0.13,1)',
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
