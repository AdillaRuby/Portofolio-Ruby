'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { IconGithub, IconExternalLink } from '@/components/Icons'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useScrollReveal } from '@/hooks/useGsap'
import { PROJECTS, PROJECT_FILTERS } from '@/lib/constants'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import type { Project } from '@/types'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('Semua')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const sectionRef = useScrollReveal({ selector: '.proj-reveal', stagger: 0.1 })

  const filtered =
    activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tech.includes(activeFilter))

  return (
    <section
      ref={sectionRef}
      id="project"
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ background: 'var(--section-bg)' }}
      aria-label="Project portfolio"
    >
      <AnimatedGridPattern
        numSquares={60}
        maxOpacity={0.5}
        duration={3}
        repeatDelay={0.5}
        className="[mask-image:radial-gradient(900px_circle_at_center,white,transparent)] stroke-zinc-400/30 fill-zinc-400/25 text-zinc-300"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="proj-reveal mb-4">Portfolio</Badge>
          <h2 className="proj-reveal text-3xl md:text-5xl font-bold text-[var(--text)] mb-4">
            Project Terbaru
          </h2>
          <p className="proj-reveal text-base md:text-lg text-[var(--text-secondary)]">
            Beberapa project yang telah saya kerjakan.
          </p>
        </div>

        {/* Filters */}
        <div className="proj-reveal flex flex-wrap justify-center gap-2 mb-10">
          {PROJECT_FILTERS.map((f) => (
            <motion.button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                activeFilter === f
                  ? 'text-[var(--bg)] border-transparent'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text)] hover:border-[var(--accent)]'
              }`}
              style={
                activeFilter === f
                  ? { background: 'var(--accent)', borderColor: 'transparent' }
                  : {}
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {f}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div className="grid md:grid-cols-2 gap-6" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl overflow-hidden border"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
                whileHover={{ y: -5, borderColor: 'var(--accent)' }}
              >
                {/* Image */}
                <div
                  className="relative h-52 cursor-pointer overflow-hidden"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
                  aria-label={`Preview ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium text-sm bg-white/10 px-4 py-2 rounded-full border border-white/20">
                      Lihat Preview
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[var(--text)] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="muted">{t}</Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                        aria-label={`GitHub repo ${project.title}`}
                      >
                        <IconGithub size={14} />
                        Code
                      </a>
                    )}
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                        aria-label={`Live demo ${project.title}`}
                      >
                        <IconExternalLink size={14} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <>
            <div className="relative h-72 md:h-80">
              <Image src={selectedProject.image} alt={selectedProject.title} fill className="object-cover" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-[var(--text)] mb-3">{selectedProject.title}</h3>
              <p className="text-base text-[var(--text-secondary)] mb-5 leading-relaxed">{selectedProject.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tech.map((t) => (
                  <Badge key={t} variant="accent">{t}</Badge>
                ))}
              </div>
              <div className="flex gap-3">
                {selectedProject.github !== '#' && (
                  <Button variant="secondary" size="md" onClick={() => window.open(selectedProject.github, '_blank')}>
                    <IconGithub size={15} />GitHub
                  </Button>
                )}
                {selectedProject.demo !== '#' && (
                  <Button variant="primary" size="md" onClick={() => window.open(selectedProject.demo, '_blank')}>
                    <IconExternalLink size={15} />Live Demo
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}
