import { motion } from 'framer-motion'
import { IconArrowDown, IconGithub, IconLinkedin, IconInstagram, IconMail } from './Icons'
import { fadeUp, fadeIn, stagger, viewportOpts } from '../hooks/useMotion'
import styles from './Hero.module.css'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={styles.hero} id="hero">
      <motion.div
        className={styles.content}
        variants={stagger(0.12)}
        initial="hidden"
        animate="show"
      >
        <motion.p className={styles.greeting} variants={fadeUp}>Halo, saya</motion.p>

        <motion.h1 className={styles.name} variants={fadeUp}>
          Adilla Ruby<br />Kasyafani
        </motion.h1>

        <motion.p className={styles.tagline} variants={fadeUp}>
          Fullstack Developer
        </motion.p>

        <motion.p className={styles.desc} variants={fadeUp}>
          Membangun pengalaman digital yang elegan dan fungsional,<br className={styles.br} />
          dari frontend yang indah hingga backend yang solid.
        </motion.p>

        <motion.div className={styles.cta} variants={fadeUp}>
          <motion.button
            className={styles.btnPrimary}
            onClick={() => scrollTo('project')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Lihat Project
          </motion.button>
          <motion.button
            className={styles.btnSecondary}
            onClick={() => scrollTo('kontak')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Hubungi Saya
          </motion.button>
        </motion.div>

        <motion.div className={styles.socials} variants={fadeUp}>
          {[
            { href: 'https://github.com', icon: IconGithub, label: 'GitHub' },
            { href: 'https://wa.me/6285694096265', icon: IconLinkedin, label: 'WhatsApp' },
            { href: 'https://instagram.com/adkasyaa', icon: IconInstagram, label: 'Instagram' },
            { href: 'mailto:adillarubyy@gmail.com', icon: IconMail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        className={styles.scrollDown}
        onClick={() => scrollTo('tentang')}
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        whileHover={{ y: 4 }}
      >
        <IconArrowDown size={20} />
      </motion.button>
    </section>
  )
}
