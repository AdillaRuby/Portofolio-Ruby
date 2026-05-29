import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>Adilla Ruby</span>
        <p className={styles.copy}>
          © {year} Adilla Ruby Kasyafani. .
        </p>
        <button
          className={styles.top}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑ Atas
        </button>
      </div>
    </footer>
  )
}
