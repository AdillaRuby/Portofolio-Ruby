import { useEffect, useRef } from 'react'
import styles from './StarField.module.css'

const STAR_COUNT = 350
const SHOOTING_INTERVAL = 1200

export default function StarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let lastShoot = 0

    // Static stars
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.4 + 0.4,
      twinkleSpeed: Math.random() * 0.015 + 0.004,
      twinkleDir: Math.random() > 0.5 ? 1 : -1,
    }))

    // Shooting stars pool
    const shooters = []

    function spawnShooter() {
      const angle = (Math.random() * 30 + 20) * (Math.PI / 180) // 20–50 deg
      const speed = Math.random() * 6 + 5
      shooters.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: Math.random() * 120 + 80,
        alpha: 1,
        width: Math.random() * 1.5 + 0.5,
      })
    }

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Detect dark mode
    const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark'

    function draw(ts) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const dark = isDark()
      // Dark mode: white stars. Light mode: dark stars
      const starColor = dark ? '255,255,255' : '29,29,31'
      const baseAlpha = dark ? 1 : 0.55
      for (const s of stars) {
        s.alpha += s.twinkleSpeed * s.twinkleDir
        if (s.alpha > 0.9 || s.alpha < 0.15) s.twinkleDir *= -1

        ctx.beginPath()
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${starColor},${s.alpha * baseAlpha})`
        ctx.fill()
      }

      // Spawn shooting star
      if (ts - lastShoot > SHOOTING_INTERVAL) {
        spawnShooter()
        lastShoot = ts
      }

      // Draw & update shooting stars
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i]
        const tailX = s.x - (s.vx / Math.hypot(s.vx, s.vy)) * s.len
        const tailY = s.y - (s.vy / Math.hypot(s.vx, s.vy)) * s.len

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
        grad.addColorStop(0, `rgba(${starColor},0)`)
        grad.addColorStop(1, `rgba(${starColor},${s.alpha * (dark ? 1 : 0.6)})`)

        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(s.x, s.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = s.width
        ctx.stroke()

        // Head glow
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.width * 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${starColor},${s.alpha * (dark ? 1 : 0.5)})`
        ctx.fill()

        s.x += s.vx
        s.y += s.vy
        s.alpha -= 0.010

        if (s.alpha <= 0 || s.x > canvas.width + 100 || s.y > canvas.height + 100) {
          shooters.splice(i, 1)
        }
      }

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} />
}
