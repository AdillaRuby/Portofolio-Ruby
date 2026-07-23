'use client'

import { useEffect, useRef } from 'react'
import './Aurora.css'

export interface AuroraProps {
  colorStops?: string[]
  amplitude?: number
  blend?: number
  speed?: number
}

export default function Aurora({
  colorStops = ['#ffffff', '#cccccc', '#999999'],
  amplitude = 2,
  blend = 1,
  speed = 0.001
}: AuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = canvas.offsetWidth
    let height = canvas.offsetHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const resize = () => {
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener('resize', resize)

    // Aurora wave parameters
    let time = 0
    const waves = colorStops.map((color, i) => ({
      color,
      offset: (i / colorStops.length) * Math.PI * 2,
      amplitude: amplitude * (100 + i * 20),
      frequency: 0.001 + i * 0.0005
    }))

    const animate = () => {
      time += speed

      // Clear canvas
      ctx.clearRect(0, 0, width, height)

      // Draw aurora waves
      waves.forEach((wave) => {
        ctx.save()

        const gradient = ctx.createRadialGradient(
          width / 2,
          height / 2,
          0,
          width / 2,
          height / 2,
          Math.max(width, height) / 2
        )

        const opacity = Math.min(1, Math.max(0, blend * (0.6 + 0.3 * Math.sin(time + wave.offset))))

        gradient.addColorStop(0, `${wave.color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(0.5, `${wave.color}${Math.round(opacity * 0.7 * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(1, `${wave.color}33`)

        ctx.fillStyle = gradient

        // Animated blob shape
        ctx.beginPath()
        const segments = 12
        for (let i = 0; i <= segments; i++) {
          const angle = (i / segments) * Math.PI * 2
          const wave1 = Math.sin(time * 2 + angle * 3 + wave.offset) * wave.amplitude
          const wave2 = Math.cos(time * 1.5 + angle * 2 + wave.offset) * wave.amplitude * 0.5
          const radius = Math.min(width, height) / 3 + wave1 + wave2

          const x = width / 2 + Math.cos(angle) * radius
          const y = height / 2 + Math.sin(angle) * radius

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [colorStops, amplitude, blend, speed])

  return (
    <div className="aurora-container">
      <canvas ref={canvasRef} className="aurora-canvas" />
    </div>
  )
}
