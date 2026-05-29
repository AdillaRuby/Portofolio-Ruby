import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOpts } from '../hooks/useMotion'
import styles from './Skills.module.css'

const row1 = [
  { name: 'HTML',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',      color: '#e34f26', category: 'Frontend' },
  { name: 'CSS',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',        color: '#264de4', category: 'Frontend' },
  { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', color: '#38bdf8', category: 'Frontend' },
  { name: 'JavaScript',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', color: '#f7df1e', category: 'Frontend' },
]

const row2 = [
  { name: 'React',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',      color: '#61dafb', category: 'Frontend' },
  { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',  color: '#ff2d20', category: 'Backend'  },
  { name: 'MySQL',   logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',      color: '#4479a1', category: 'Backend'  },
  { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',  color: '#54c5f8', category: 'Mobile'   },
  { name: 'Git',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',          color: '#f05032', category: 'Tools'    },
]

function MarqueeRow({ items, reverse }) {
  const doubled = [...items, ...items, ...items]
  return (
    <div className={styles.marqueeWrap}>
      <div className={`${styles.marqueeTrack} ${reverse ? styles.reverse : ''}`}>
        {doubled.map((s, i) => (
          <motion.div
            key={i}
            className={styles.chip}
            style={{ '--c': s.color }}
            whileHover={{ y: -6, scale: 1.06, borderColor: s.color }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <img src={s.logo} alt={s.name} className={styles.chipLogo} />
            <span className={styles.chipName}>{s.name}</span>
            <span className={styles.chipBadge}>{s.category}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skill" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOpts}
        >
          <motion.span className={styles.label} variants={fadeUp}>Keahlian</motion.span>
          <motion.h2 className={styles.heading} variants={fadeUp}>Tech Stack</motion.h2>
          <motion.p className={styles.sub} variants={fadeUp}>Teknologi yang saya kuasai dan gunakan sehari-hari.</motion.p>
        </motion.div>
      </div>

      <MarqueeRow items={row1} reverse={false} />
      <MarqueeRow items={row2} reverse={true} />
    </section>
  )
}
