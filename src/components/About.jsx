import { motion } from 'framer-motion'
import { fadeUp, slideLeft, stagger, viewportOpts } from '../hooks/useMotion'
import avatarImg from '../assets/faces/avatar.png'
import sdLogo from '../assets/schools/sd.png'
import smpLogo from '../assets/schools/smp.png'
import smkLogo from '../assets/schools/smk.png'
import styles from './About.module.css'

const timeline = [
  {
    level: 'SD',
    school: 'SDIT Al-Fatih',
    period: '2015 – 2021',
    logo: sdLogo,
  },
  {
    level: 'SMP',
    school: 'SMPN 1 Cigombong',
    period: '2021 – 2024',
    logo: smpLogo,
  },
  {
    level: 'SMK',
    school: 'SMK Wikrama Bogor',
    period: '2024 – Sekarang',
    logo: smkLogo,
  },
]

export default function About() {
  return (
    <section id="tentang" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.label}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOpts}
        >
          Tentang Saya
        </motion.div>

        {/* Top grid: foto + bio */}
        <div className={styles.grid}>
          <motion.div
            className={styles.left}
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewportOpts}
          >
            <div className={styles.avatar}>
              <img src={avatarImg} alt="Adilla Ruby Kasyafani" className={styles.avatarImg} />
            </div>
          </motion.div>

          <motion.div
            className={styles.right}
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOpts}
          >
            <motion.h2 className={styles.heading} variants={fadeUp}>
              Membangun solusi digital<br />yang bermakna.
            </motion.h2>
            <motion.p className={styles.text} variants={fadeUp}>
              Saya adalah seorang Fullstack Developer yang passionate dalam menciptakan
              aplikasi web yang tidak hanya fungsional, tetapi juga memberikan pengalaman
              pengguna yang luar biasa.
            </motion.p>
            <motion.p className={styles.text} variants={fadeUp}>
              Saya percaya bahwa kode yang baik adalah kode yang bersih, terstruktur,
              dan mudah dipelihara. Setiap project adalah kesempatan untuk belajar
              dan memberikan yang terbaik.
            </motion.p>
          </motion.div>
        </div>

        {/* Timeline pendidikan */}
        <motion.div
          className={styles.eduWrap}
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOpts}
        >
          <motion.h3 className={styles.eduTitle} variants={fadeUp}>Riwayat Pendidikan</motion.h3>
          <div className={styles.timeline}>
            {timeline.map((item, i) => (
              <motion.div
                key={item.school}
                className={styles.timelineItem}
                variants={fadeUp}
                custom={i}
              >
                {/* Logo */}
                <div className={styles.logoWrap}>
                  {item.logo
                    ? <img src={item.logo} alt={item.school} className={styles.schoolLogo} />
                    : <span className={styles.logoInitial}>{item.level}</span>
                  }
                </div>
                {/* Connector */}
                {i < timeline.length - 1 && <div className={styles.connector} />}
                {/* Info */}
                <div className={styles.eduInfo}>
                  <span className={styles.eduBadge}>{item.level}</span>
                  <p className={styles.schoolName}>{item.school}</p>
                  <p className={styles.eduPeriod}>{item.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
