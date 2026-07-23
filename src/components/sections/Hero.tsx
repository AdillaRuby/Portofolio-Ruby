'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { useHeroReveal } from '@/hooks/useGsap'
import { usePortfolioStore } from '@/store/usePortfolioStore'
import { scrollToSection } from '@/lib/utils'
import { IconGithub, IconInstagram, IconMail, IconArrowDown, IconExternalLink } from '@/components/Icons'

const DotGrid = dynamic(() => import('@/components/ui/DotGrid'), { ssr: false })

const DOT_COLORS = {
  dark: { base: '#3f3f46', active: '#a1a1aa' },
  light: { base: '#d4d4d8', active: '#52525b' },
} as const

const socials = [
  { href: 'https://github.com/adillaruby', icon: IconGithub, label: 'GitHub' },
  { href: 'https://instagram.com/adkasyaa', icon: IconInstagram, label: 'Instagram' },
  { href: 'mailto:adillarubyy@gmail.com', icon: IconMail, label: 'Email' },
]

export default function Hero() {
  const sectionRef = useHeroReveal()
  const theme = usePortfolioStore((s) => s.theme)
  const colors = DOT_COLORS[theme]

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      aria-label="Hero section"
    >
      {/* DotGrid Background */}
      <div className="absolute inset-0 z-[1]">
        <DotGrid
          dotSize={4}
          gap={24}
          baseColor={colors.base}
          activeColor={colors.active}
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
          className="h-full w-full"
        />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, var(--bg) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Headline */}
        <h1 className="hero-heading text-5xl sm:text-7xl md:text-8xl font-bold text-[var(--text)] leading-[0.95] tracking-tight mb-6">
          Adilla Ruby
          <br />
          <span className="text-[var(--text-secondary)]">
            Kasyafani
          </span>
        </h1>

        {/* Sub */}
        <p className="hero-sub text-xl md:text-2xl text-[var(--text-secondary)] mb-4">
          Fullstack Developer
        </p>
        <p className="hero-sub text-base md:text-lg text-[var(--text-muted)] mb-12 max-w-xl mx-auto">
          Membangun pengalaman digital yang elegan dan fungsional,
          dari frontend yang indah hingga backend yang solid.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button
            variant="primary"
            size="lg"
            className="hero-cta group"
            onClick={() => scrollToSection('project')}
          >
            Lihat Project
            <IconExternalLink size={16} />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="hero-cta"
            onClick={() => scrollToSection('kontak')}
          >
            Hubungi Saya
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5">
          {socials.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="hero-social p-2.5 rounded-full border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-all"
              aria-label={label}
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={17} />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('tentang')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-3 rounded-full border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all"
        aria-label="Scroll ke bawah"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        whileHover={{ y: 3 }}
      >
        <IconArrowDown size={18} />
      </motion.button>
    </section>
  )
}
