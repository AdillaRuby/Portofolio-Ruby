'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal } from '@/hooks/useGsap'
import { SKILLS_ROW1, SKILLS_ROW2 } from '@/lib/constants'
import { Badge } from '@/components/ui/Badge'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import type { Skill } from '@/types'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function MarqueeRow({ items, reverse }: { items: Skill[]; reverse: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current) return
    const track = trackRef.current

    const anim = gsap.to(track, {
      x: reverse ? '0%' : '-33.333%',
      duration: 45,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: string) => parseFloat(x) % 100),
      },
    })

    return () => { anim.kill() }
  }, [reverse])

  const tripled = [...items, ...items, ...items]

  return (
    <div className="relative overflow-hidden py-4">
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, var(--bg), transparent)' }}
        aria-hidden="true"
      />

      <div ref={trackRef} className="flex gap-4 will-change-transform">
        {tripled.map((skill, i) => (
          <motion.div
            key={`${skill.name}-${i}`}
            className="flex-shrink-0 flex items-center gap-3 px-5 py-3.5 rounded-2xl border cursor-default select-none backdrop-blur-sm"
            style={{
              background: 'var(--bg-card)',
              borderColor: `${skill.color}30`,
            }}
            whileHover={{
              y: -5,
              scale: 1.05,
              borderColor: skill.color,
              transition: { type: 'spring', stiffness: 400, damping: 20 },
            }}
          >
            <div className="relative w-7 h-7 flex-shrink-0">
              <Image
                src={skill.logo}
                alt={skill.name}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-semibold text-[var(--text)] whitespace-nowrap text-sm">
              {skill.name}
            </span>
            <Badge variant="muted" className="hidden sm:inline-flex">
              {skill.category}
            </Badge>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useScrollReveal({ selector: '.skills-reveal', stagger: 0.12 })

  return (
    <section
      ref={sectionRef}
      id="skill"
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ background: 'var(--section-bg)' }}
      aria-label="Skills"
    >
      <AnimatedGridPattern
        numSquares={60}
        maxOpacity={0.5}
        duration={3}
        repeatDelay={0.5}
        className="[mask-image:radial-gradient(900px_circle_at_center,white,transparent)] stroke-zinc-400/30 fill-zinc-400/25 text-zinc-300"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center mb-14">
        <Badge className="skills-reveal mb-4">Keahlian</Badge>
        <h2 className="skills-reveal text-3xl md:text-5xl font-bold text-[var(--text)] mb-4">
          Tech Stack
        </h2>
        <p className="skills-reveal text-base md:text-lg text-[var(--text-secondary)]">
          Teknologi yang saya kuasai dan gunakan sehari-hari.
        </p>
      </div>

      <div className="relative z-10 space-y-2">
        <MarqueeRow items={SKILLS_ROW1} reverse={false} />
        <MarqueeRow items={SKILLS_ROW2} reverse={true} />
      </div>
    </section>
  )
}
