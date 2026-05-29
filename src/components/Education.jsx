import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOpts } from '../hooks/useMotion'
import styles from './Education.module.css'

const timeline = [
  {
    level: 'SD',
    school: 'SDIT Al-Fatih',
    period: '2009 – 2015',
    desc: 'Pendidikan dasar dengan kurikulum Islam terpadu.',
  },
  {
    level: 'SMP',
    school: 'SMPN 1 Cigombong',
    period: '2015 – 2018',
    desc: 'Pendidikan menengah pertama negeri.',
  },
  {
    level: 'SMK',
    school: 'SMK Wikrama Bogor',
    period: '2018 – 2021',
    desc: 'Jurusan Rekayasa Perangkat Lunak (RPL) — fokus pada pengembangan software dan web.',
  },
]

export default function Education() {
  return (
    <section id="pendidikan" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOpts}
        >
          <motion.span className={styles.label} variants={fadeUp}>Riwayat</motion.span>
          <motion.h2 className={styles.heading} variants={fadeUp}>Pendidikan</motion.h2>
        </motion.div>

        <div className={styles.timeline}>
          {timeline.map((item, i) => (
            <motion.div
              key={item.school}
              className={styles.item}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOpts}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.line}>
                <div className={styles.dot} />
                {i < timeline.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.content}>
                <div className={styles.badge}>{item.level}</div>
                <h3 className={styles.school}>{item.school}</h3>
                <p className={styles.period}>{item.period}</p>
                <p className={styles.desc}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
