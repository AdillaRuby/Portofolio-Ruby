import { useEffect, useState, useRef } from 'react'
import styles from './Loader.module.css'

const WORDS = ['Designing', 'Building', 'Crafting', 'Loading']

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [wordIdx, setWordIdx] = useState(0)
  const [exit, setExit] = useState(false)
  const canvasRef = useRef(null)

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
      const color = isDark ? '255,255,255' : '0,0,0'
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${p.alpha})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  // Progress
  useEffect(() => {
    const start = performance.now()
    const duration = 2000
    let raf

    const tick = (now) => {
      const p = Math.min(100, Math.round(((now - start) / duration) * 100))
      setProgress(p)
      if (p < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => { setExit(true); setTimeout(() => onDone?.(), 700) }, 300)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  // Cycle words
  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % WORDS.length), 500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className={`${styles.overlay} ${exit ? styles.exit : ''}`}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={styles.center}>
        {/* Cycling word */}
        <p className={styles.word} key={wordIdx}>{WORDS[wordIdx]}</p>

        {/* Name — zoom+blur in */}
        <h1 className={styles.name}>
          <span>Adilla</span>
          <span className={styles.dim}>Ruby</span>
        </h1>

        <p className={styles.role}>Fullstack Developer</p>
      </div>

      {/* Progress line */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      {/* Counter */}
      <span className={styles.counter}>{String(progress).padStart(3, '0')}</span>
    </div>
  )
}
