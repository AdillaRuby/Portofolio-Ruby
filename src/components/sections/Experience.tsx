'use client'

import { motion } from 'framer-motion'
import { EXPERIENCE } from '@/lib/constants'
import { Badge } from '@/components/ui/Badge'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import { useScrollReveal } from '@/hooks/useGsap'
import { Briefcase, GraduationCap, Code } from 'lucide-react'

const typeIcon = {
  work: Briefcase,
  organization: GraduationCap,
  project: Code,
}

const typeBadge = {
  work: 'accent',
  organization: 'default',
  project: 'muted',
} as const

export default function Experience() {
  const sectionRef = useScrollReveal({ selector: '.exp-reveal', stagger: 0.15 })

  return (
    <section
      ref={sectionRef}
      id="pengalaman"
      className="relative py-24 md:py-32 overflow-hidden"
      aria-label="Pengalaman"
    >
      {/* Animated Background Grid Pattern */}
      <AnimatedGridPattern
        numSquares={50}
        maxOpacity={0.75}
        duration={2.5}
        repeatDelay={0.5}
        className="[mask-image:radial-gradient(750px_circle_at_center,white,transparent)] opacity-90"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="exp-reveal text-center mb-16">
          <Badge className="mb-4">Perjalanan</Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-[var(--text)] mb-4">
            Pengalaman
          </h2>
          <p className="text-base md:text-lg text-[var(--text-secondary)]">
            Perjalanan saya dalam dunia teknologi dan pengembangan.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -ml-px"
            style={{ background: 'var(--border)' }}
            aria-hidden="true"
          />

          <div className="space-y-12">
            {EXPERIENCE.map((item, i) => {
              const Icon = typeIcon[item.type]
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={`${item.company}-${i}`}
                  className={`exp-reveal relative flex gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                >
                  {/* Icon dot */}
                  <div
                    className="flex-shrink-0 relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center shadow-md md:mx-auto"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Content card */}
                  <motion.div
                    className="flex-1 md:max-w-[calc(50%-3.5rem)] p-6 rounded-2xl backdrop-blur-md"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                    }}
                    whileHover={{ y: -2, borderColor: 'var(--accent)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-bold text-[var(--text)] text-base">
                          {item.role}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {item.company}
                        </p>
                      </div>
                      <Badge variant={typeBadge[item.type]}>{item.period}</Badge>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <Badge key={t} variant="muted">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
