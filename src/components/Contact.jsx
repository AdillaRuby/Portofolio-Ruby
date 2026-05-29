import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { IconMail, IconGithub, IconLinkedin, IconInstagram, IconSend } from './Icons'
import { fadeUp, slideLeft, slideRight, stagger, viewportOpts } from '../hooks/useMotion'
import styles from './Contact.module.css'

const socials = [
  { icon: IconMail,      label: 'Email',     value: 'adillarubyy@gmail.com', href: 'mailto:adillarubyy@gmail.com' },
  { icon: IconGithub,    label: 'GitHub',    value: 'github.com/adillaruby', href: 'https://github.com' },
  { icon: IconLinkedin,  label: 'WhatsApp',  value: '0856-9409-6265',        href: 'https://wa.me/6285694096265' },
  { icon: IconInstagram, label: 'Instagram', value: '@adkasyaa',             href: 'https://instagram.com/adkasyaa' },
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(
        'service_ouuglqi',
        'template_dqur09a',
        formRef.current,
        'wUmncWuXIpLbfK3w_'
      )
      setStatus('success')
      formRef.current.reset()
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="kontak" className={styles.section}>
      <div className={styles.container}>
        <motion.div className={styles.header} variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewportOpts}>
          <motion.span className={styles.label} variants={fadeUp}>Kontak</motion.span>
          <motion.h2 className={styles.heading} variants={fadeUp}>Mari Berkolaborasi</motion.h2>
          <motion.p className={styles.sub} variants={fadeUp}>Punya project menarik? Saya siap membantu mewujudkannya.</motion.p>
        </motion.div>

        <div className={styles.grid}>
          <motion.div className={styles.left} variants={slideLeft} initial="hidden" whileInView="show" viewport={viewportOpts}>
            <p className={styles.text}>
              Saya selalu terbuka untuk peluang baru, kolaborasi, atau sekadar ngobrol tentang teknologi.
            </p>
            <div className={styles.socials}>
              {socials.map(s => (
                <motion.a key={s.label} href={s.href} className={styles.socialItem} target="_blank" rel="noreferrer" whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <div className={styles.socialIcon}><s.icon size={18} /></div>
                  <div>
                    <div className={styles.socialLabel}>{s.label}</div>
                    <div className={styles.socialValue}>{s.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form className={styles.form} onSubmit={handleSubmit} ref={formRef} variants={slideRight} initial="hidden" whileInView="show" viewport={viewportOpts}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Nama</label>
              <input className={styles.input} type="text" name="name" placeholder="Nama Anda" required />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Email</label>
              <input className={styles.input} type="email" name="reply_to" placeholder="email@contoh.com" required />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Pesan</label>
              <textarea className={styles.textarea} rows={5} name="message" placeholder="Ceritakan project Anda..." required />
            </div>
            <input type="hidden" name="title" value="Portfolio Contact" />
            <motion.button type="submit" className={styles.submit} disabled={status === 'sending'} whileHover={{ scale: status === 'sending' ? 1 : 1.02 }} whileTap={{ scale: 0.97 }}>
              <IconSend size={16} />
              {status === 'sending' ? 'Mengirim...' : status === 'success' ? 'Terkirim!' : status === 'error' ? 'Gagal, coba lagi' : 'Kirim Pesan'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}