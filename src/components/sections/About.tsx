'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '@/hooks/useGsap'
import { EDUCATION } from '@/lib/constants'
import { Badge } from '@/components/ui/Badge'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import ProfileCard from '@/components/ui/ProfileCard'
import { scrollToSection } from '@/lib/utils'
import avatarImg from '@/assets/faces/avatar.png'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

export default function About() {
  const sectionRef = useScrollReveal({ selector: '.about-reveal', start: 'top 90%' })
  const avatarRef = useRef<HTMLDivElement>(null)

  return (
    <section
      ref={sectionRef}
      id="tentang"
      className="relative py-16 md:py-24 overflow-hidden"
      style={{ background: 'var(--section-bg)' }}
      aria-label="Tentang saya"
    >
      <AnimatedGridPattern
        numSquares={60}
        maxOpacity={0.5}
        duration={3}
        repeatDelay={0.5}
        className="[mask-image:radial-gradient(900px_circle_at_center,white,transparent)] stroke-zinc-400/30 fill-zinc-400/25 text-zinc-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="about-reveal mb-4">Tentang Saya</Badge>
          <h2 className="about-reveal text-3xl md:text-5xl font-bold text-[var(--text)] mt-3">
            About Me
          </h2>
        </div>

        {/* Grid: ProfileCard + bio */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-24">
          {/* ProfileCard */}
          <div ref={avatarRef} className="about-avatar flex justify-center">
            <ProfileCard
              name="Adilla Ruby"
              title="Fullstack Developer"
              handle="adillaruby"
              status="Available for Work"
              contactText="Hubungi"
              avatarUrl={avatarImg.src}
              miniAvatarUrl={avatarImg.src}
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              behindGlowEnabled={true}
              behindGlowColor="rgba(160, 160, 160, 0.4)"
              onContactClick={() => scrollToSection('kontak')}
              innerGradient="linear-gradient(145deg, rgba(80, 80, 80, 0.25) 0%, rgba(40, 40, 40, 0.3) 100%)"
            />
          </div>

          {/* Bio */}
          <motion.div
            className="space-y-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.h3
              className="about-reveal text-2xl md:text-3xl font-bold text-[var(--text)]"
              variants={fadeUp}
            >
              Membangun solusi digital<br />yang bermakna.
            </motion.h3>
            <motion.p
              className="about-reveal text-base md:text-lg text-[var(--text-secondary)] leading-relaxed"
              variants={fadeUp}
            >
              Saya adalah seorang Fullstack Developer yang passionate dalam menciptakan
              aplikasi web yang tidak hanya fungsional, tetapi juga memberikan pengalaman
              pengguna yang luar biasa.
            </motion.p>
            <motion.p
              className="about-reveal text-base md:text-lg text-[var(--text-secondary)] leading-relaxed"
              variants={fadeUp}
            >
              Saya percaya bahwa kode yang baik adalah kode yang bersih, terstruktur,
              dan mudah dipelihara. Setiap project adalah kesempatan untuk belajar
              dan memberikan yang terbaik.
            </motion.p>
          </motion.div>
        </div>

        {/* Education Timeline */}
        <div className="relative p-8 md:p-12 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)]/70 backdrop-blur-md overflow-hidden">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--text)] text-center mb-14">
            Riwayat Pendidikan
          </h3>
          <div className="relative flex flex-col md:flex-row justify-center items-start md:items-stretch gap-8 md:gap-0">
            {EDUCATION.map((item, i) => (
              <motion.div
                key={item.school}
                className="flex md:flex-col items-start md:items-center gap-4 md:flex-1 relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                {/* Connector line (desktop) */}
                {i < EDUCATION.length - 1 && (
                  <div
                    className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px"
                    style={{ background: 'var(--border)' }}
                    aria-hidden="true"
                  />
                )}

                {/* Logo */}
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl shadow-md flex items-center justify-center p-2.5"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                  <Image
                    src={item.logo}
                    alt={item.school}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>

                {/* Info */}
                <div className="md:text-center mt-1">
                  <Badge className="mb-2">{item.level}</Badge>
                  <p className="font-semibold text-[var(--text)] text-sm md:text-base">
                    {item.school}
                  </p>
                  <p className="text-xs md:text-sm" style={{ color: 'var(--text-muted)' }}>
                    {item.period}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
