'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { useScrollReveal } from '@/hooks/useGsap'
import { CERTIFICATES } from '@/lib/constants'
import { AnimatedGridPattern } from '@/components/ui/AnimatedGridPattern'
import type { Certificate } from '@/types'

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const sectionRef = useScrollReveal({ selector: '.cert-reveal', stagger: 0.08 })

  return (
    <section
      ref={sectionRef}
      id="sertifikat"
      className="relative py-16 md:py-20 overflow-hidden"
      aria-label="Sertifikat"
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
          <Badge className="cert-reveal mb-4">Pencapaian</Badge>
          <h2 className="cert-reveal text-3xl md:text-5xl font-bold text-[var(--text)] mb-4">
            Sertifikat
          </h2>
          <p className="cert-reveal text-base md:text-lg text-[var(--text-secondary)]">
            Klik sertifikat untuk melihat detail.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert, i) => (
            <motion.article
              key={cert.id}
              className="cert-reveal rounded-2xl overflow-hidden border cursor-pointer"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5, borderColor: 'var(--accent)' }}
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedCert(cert)}
              aria-label={`Lihat sertifikat ${cert.title}`}
            >
              <div className="relative h-44 overflow-hidden">
                <Image src={cert.image} alt={cert.title} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium bg-white/10 px-4 py-2 rounded-full border border-white/20">Lihat</span>
                </div>
              </div>
              <div className="p-4 flex gap-3 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'var(--accent-soft)', color: 'var(--text-secondary)' }}>
                  <Award size={17} />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text)] text-sm mb-1 line-clamp-2">{cert.title}</h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{cert.issuer} · {cert.year}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)}>
        {selectedCert && (
          <>
            <div className="relative h-80 md:h-96 p-4">
              <Image src={selectedCert.image} alt={selectedCert.title} fill className="object-contain p-4" />
            </div>
            <div className="p-6 border-t" style={{ borderColor: 'var(--border)' }}>
              <h3 className="text-xl font-bold text-[var(--text)] mb-2">{selectedCert.title}</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{selectedCert.issuer} · {selectedCert.year}</p>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}
