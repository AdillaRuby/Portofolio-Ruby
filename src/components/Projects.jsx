import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IconX, IconExternalLink, IconGithub } from './Icons'
import { fadeUp, stagger, viewportOpts } from '../hooks/useMotion'
import makeupImg from '../assets/projects/makeup.png'
import platziImg from '../assets/projects/platzi.png'
import absensiImg from '../assets/projects/absensi.png'
import tixidImg from '../assets/projects/tixid.png'
import styles from './Projects.module.css'

const projects = [
  { title: 'Makeup Shop', desc: 'Toko makeup online dengan fitur keranjang belanja, wishlist, filter brand, dan pencarian produk menggunakan Makeup API.', tech: ['React', 'API'], image: makeupImg, github: 'https://github.com/adillaruby/makeup-three', demo: 'https://makeup-shop-mu.vercel.app' },
  { title: 'Platzi Fake Store', desc: 'Toko online menggunakan Platzi Fake Store API dengan fitur browse produk, kategori, keranjang belanja, dan tampilan detail produk.', tech: ['React', 'API'], image: platziImg, github: '#', demo: 'https://platzi-fake-store-rosy.vercel.app' },
  { title: 'Sistem Absensi Pegawai', desc: 'Aplikasi absensi pegawai berbasis web dengan fitur check-in/check-out, rekap kehadiran, dan manajemen data karyawan.', tech: ['Laravel', 'MySQL'], image: absensiImg, github: '#', demo: '#' },
  { title: 'Tixid', desc: 'Platform pembelian tiket event online dengan fitur pencarian event, pemesanan tiket, dan manajemen transaksi.', tech: ['Laravel', 'MySQL'], image: tixidImg, github: '#', demo: '#' },
]

const filters = ['Semua', 'React', 'Laravel', 'API', 'MySQL']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('Semua')
  const [selectedProject, setSelectedProject] = useState(null)

  const filtered = activeFilter === 'Semua'
    ? projects
    : projects.filter(p => p.tech.includes(activeFilter))

  return (
    <section id="project" className={styles.section}>
      <div className={styles.container}>
        <motion.div className={styles.header} variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOpts}>
          <motion.span className={styles.label} variants={fadeUp}>Portfolio</motion.span>
          <motion.h2 className={styles.heading} variants={fadeUp}>Project Terbaru</motion.h2>
          <motion.p className={styles.sub} variants={fadeUp}>Beberapa project yang telah saya kerjakan.</motion.p>
        </motion.div>
        <motion.div className={styles.filters} variants={stagger(0.05)} initial="hidden" whileInView="show" viewport={viewportOpts}>
          {filters.map(f => (
            <motion.button key={f} className={`${styles.filter} ${activeFilter === f ? styles.filterActive : ''}`} onClick={() => setActiveFilter(f)} variants={fadeUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>{f}</motion.button>
          ))}
        </motion.div>
        <motion.div className={styles.projectGrid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map(p => (
              <motion.div key={p.title} className={styles.projectCard} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
                <div className={styles.projectThumb} onClick={() => setSelectedProject(p)} style={{ cursor: 'pointer' }}>
                  <img src={p.image} alt={p.title} className={styles.projectImg} />
                  <div className={styles.projectOverlay}><span className={styles.viewText}>Lihat Preview</span></div>
                </div>
                <div className={styles.projectBody}>
                  <h3 className={styles.projectTitle}>{p.title}</h3>
                  <p className={styles.projectDesc}>{p.desc}</p>
                  <div className={styles.projectTech}>{p.tech.map(t => <span key={t} className={styles.techTag}>{t}</span>)}</div>
                  <div className={styles.projectLinks}>
                    {p.github !== '#' && <motion.a href={p.github} className={styles.projectLink} target="_blank" rel="noreferrer" whileHover={{ x: 2 }}><IconGithub size={14} /> Code</motion.a>}
                    {p.demo !== '#' && <motion.a href={p.demo} className={styles.projectLink} target="_blank" rel="noreferrer" whileHover={{ x: 2 }}><IconExternalLink size={14} /> Demo</motion.a>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>
        {selectedProject && (
          <motion.div className={styles.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.div className={styles.modal} initial={{ opacity: 0, scale: 0.88, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 16 }} transition={{ type: 'spring', stiffness: 280, damping: 24 }} onClick={e => e.stopPropagation()}>
              <motion.button className={styles.closeBtn} onClick={() => setSelectedProject(null)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Tutup"><IconX size={16} /></motion.button>
              <img src={selectedProject.image} alt={selectedProject.title} className={styles.modalImg} />
              <div className={styles.modalInfo}>
                <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                <p className={styles.modalDesc}>{selectedProject.desc}</p>
                <div className={styles.modalLinks}>
                  {selectedProject.github !== '#' && <a href={selectedProject.github} target="_blank" rel="noreferrer" className={styles.modalBtn}><IconGithub size={15} /> Code</a>}
                  {selectedProject.demo !== '#' && <a href={selectedProject.demo} target="_blank" rel="noreferrer" className={`${styles.modalBtn} ${styles.modalBtnPrimary}`}><IconExternalLink size={15} /> Buka Demo</a>}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}