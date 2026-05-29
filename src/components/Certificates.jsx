import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconX, IconAward } from './Icons'
import { fadeUp, scaleIn, stagger, viewportOpts } from '../hooks/useMotion'
import styles from './Certificates.module.css'

const PLACEHOLDER = (text) =>
  `https://placehold.co/600x400/f0f0f0/86868b?font=open-sans&text=${encodeURIComponent(text)}`

const certs = [
  { title: 'Earn it! Accept it! Share it!',        issuer: 'IBM SkillsBuild',                         year: 'Okt 2024', image: '/certs/Earn it! Accept it! Share it!.png' },
  { title: 'Web Development Basics',               issuer: 'IBM SkillsBuild',                         year: 'Okt 2024', image: '/certs/Web Development Basics.png' },
  { title: 'Create a Credly Account',              issuer: 'IBM SkillsBuild',                         year: 'Okt 2024', image: '/certs/Create a Credly account.png' },
  { title: 'Keselamatan dan Kesehatan Kerja',      issuer: 'ILO — International Labour Organization', year: 'Agu 2024', image: '/certs/Sertifikat K3.png' },
  { title: 'Belajar Dasar Pemrograman Web',        issuer: 'Dicoding Indonesia',                      year: 'Okt 2024', image: '/certs/Dasar Pemograman.png' },
  { title: 'Belajar Dasar Pemrograman JavaScript', issuer: 'Dicoding Indonesia',                      year: 'Jan 2025', image: '/certs/Belajar Dasar Pemrograman JavaScript.png' },
]

const handleImgError = (e, fallback) => {
  if (!e.target.dataset.fallback) {
    e.target.dataset.fallback = '1'
    e.target.src = PLACEHOLDER(fallback)
  }
}

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section id="sertifikat" className={styles.section}>
      <div className={styles.container}>

        <motion.div className={styles.header} variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOpts}>
          <motion.span className={styles.label} variants={fadeUp}>Pencapaian</motion.span>
          <motion.h2 className={styles.heading} variants={fadeUp}>Sertifikat</motion.h2>
          <motion.p className={styles.sub} variants={fadeUp}>Klik sertifikat untuk melihat detail.</motion.p>
        </motion.div>

        <motion.div className={styles.certGrid} variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={viewportOpts}>
          {certs.map(c => (
            <motion.div
              key={c.title}
              className={styles.certCard}
              variants={scaleIn}
              whileHover={{ y: -6, boxShadow: '0 20px 48px rgba(0,0,0,0.10)' }}
              onClick={() => setSelectedCert(c)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setSelectedCert(c)}
            >
              <div className={styles.certThumb}>
                <img src={c.image} alt={c.title} className={styles.certImg} onError={e => handleImgError(e, c.issuer)} />
                <div className={styles.certOverlay}><span className={styles.viewText}>Lihat</span></div>
              </div>
              <div className={styles.certBody}>
                <div className={styles.certIcon}><IconAward size={16} /></div>
                <div>
                  <h3 className={styles.certTitle}>{c.title}</h3>
                  <p className={styles.certMeta}>{c.issuer} · {c.year}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div className={styles.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedCert(null)}>
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <motion.button className={styles.closeBtn} onClick={() => setSelectedCert(null)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Tutup">
                <IconX size={16} />
              </motion.button>
              <img src={selectedCert.image} alt={selectedCert.title} className={styles.modalImg} onError={e => handleImgError(e, selectedCert.issuer)} />
              <div className={styles.modalInfo}>
                <h3 className={styles.modalTitle}>{selectedCert.title}</h3>
                <p className={styles.modalDesc}>{selectedCert.issuer} · {selectedCert.year}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
