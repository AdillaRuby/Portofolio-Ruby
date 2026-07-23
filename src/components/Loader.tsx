'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'

interface LoaderProps {
  onDone?: () => void
}

// ─── Three.js scene (pure, no R3F) ───────────────────────────────────
function useThreeScene(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  active: boolean,
) {
  const ctrlRef = useRef({
    starOpacity: 0,
    focalOpacity: 0,
    camSpeed: 0,
    dissolve: false,
  })

  useEffect(() => {
    if (!active || !canvasRef.current) return
    const canvas = canvasRef.current
    const isMobile = window.innerWidth < 640

    // ── Renderer ──────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.85

    const scene  = new THREE.Scene()
    scene.fog    = new THREE.FogExp2(0x000000, 0.003)
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 500)
    camera.position.set(0, 0, 30)

    // ── EffectComposer + UnrealBloom (built-in three.js) ─────────────
    let composer: { render(): void; setSize(w: number, h: number): void } | null = null

    const loadComposer = async () => {
      try {
        const { EffectComposer } = await import('three/examples/jsm/postprocessing/EffectComposer.js')
        const { RenderPass }     = await import('three/examples/jsm/postprocessing/RenderPass.js')
        const { UnrealBloomPass } = await import('three/examples/jsm/postprocessing/UnrealBloomPass.js')
        const c = new EffectComposer(renderer)
        c.addPass(new RenderPass(scene, camera))
        c.addPass(new UnrealBloomPass(
          new THREE.Vector2(window.innerWidth, window.innerHeight),
          0.55,   // strength
          0.4,    // radius
          0.82,   // threshold
        ))
        composer = c
      } catch { /* fallback to plain renderer */ }
    }
    loadComposer()

    // ── Circle texture for round stars ───────────────────────────────
    const circleCanvas = document.createElement('canvas')
    circleCanvas.width = 64
    circleCanvas.height = 64
    const cctx = circleCanvas.getContext('2d')!
    const gradient = cctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0,   'rgba(255,255,255,1)')
    gradient.addColorStop(0.4, 'rgba(255,255,255,0.8)')
    gradient.addColorStop(1,   'rgba(255,255,255,0)')
    cctx.fillStyle = gradient
    cctx.beginPath()
    cctx.arc(32, 32, 32, 0, Math.PI * 2)
    cctx.fill()
    const starTexture = new THREE.CanvasTexture(circleCanvas)

    // ── Star Field — 3 depth layers + dust ───────────────────────────
    const starScale = isMobile ? 0.4 : 1
    const layers = [
      { count: Math.floor(400 * starScale),  spread: 60,  size: 0.40, speedMult: 1.8  },
      { count: Math.floor(900 * starScale),  spread: 120, size: 0.22, speedMult: 0.9  },
      { count: Math.floor(1200 * starScale), spread: 200, size: 0.12, speedMult: 0.35 },
      { count: Math.floor(500 * starScale),  spread: 280, size: 0.07, speedMult: 0.08 },
    ]

    const starGroups = layers.map(({ count, spread, size, speedMult }) => {
      const pos = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        // Natural clustering
        const cluster = Math.random() < 0.28
        const r = cluster
          ? spread * 0.15 + Math.random() * spread * 0.25
          : spread * 0.1  + Math.random() * spread
        const theta = Math.random() * Math.PI * 2
        const phi   = Math.acos(2 * Math.random() - 1)
        pos[i*3]   = r * Math.sin(phi) * Math.cos(theta)
        pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
        pos[i*3+2] = r * Math.cos(phi) - 15
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const mat = new THREE.PointsMaterial({
        color: 0xe4e4e7, size, sizeAttenuation: true,
        transparent: true, opacity: 0, fog: false, depthWrite: false,
        map: starTexture, alphaTest: 0.01,
      })
      const pts = new THREE.Points(geo, mat)
      scene.add(pts)
      return { pts, mat, speedMult }
    })

    // ── Star Streaks (for warp speed effect) ─────────────────────────
    // Lines from each star extending backward = motion blur feel
    const STREAK_COUNT = isMobile ? 300 : 800
    const streakPositions = new Float32Array(STREAK_COUNT * 6) // 2 pts per line
    const streakBasePos   = new Float32Array(STREAK_COUNT * 3)
    for (let i = 0; i < STREAK_COUNT; i++) {
      const r     = 5 + Math.random() * 80
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi) - 15
      streakBasePos[i*3]   = x
      streakBasePos[i*3+1] = y
      streakBasePos[i*3+2] = z
      // Start: tip of streak
      streakPositions[i*6]   = x
      streakPositions[i*6+1] = y
      streakPositions[i*6+2] = z
      // End: tail (offset toward camera)
      streakPositions[i*6+3] = x * 0.92
      streakPositions[i*6+4] = y * 0.92
      streakPositions[i*6+5] = z + 1.5
    }
    const streakGeo = new THREE.BufferGeometry()
    streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPositions, 3))
    const streakMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8, transparent: true, opacity: 0,
    })
    const streaks = new THREE.LineSegments(streakGeo, streakMat)
    scene.add(streaks)

    // ── Central Focal Star — multi-layer glow orb ─────────────────────
    const focalGroup = new THREE.Group()
    scene.add(focalGroup)
    const focalLayers = [
      { size: 0.7, baseOpacity: 1.0 },
      { size: 2.2, baseOpacity: 0.4 },
      { size: 5.5, baseOpacity: 0.15 },
      { size: 12,  baseOpacity: 0.05 },
    ]
    const focalMats: THREE.PointsMaterial[] = []
    focalLayers.forEach(({ size, baseOpacity }) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0,0,0]), 3))
      const m = new THREE.PointsMaterial({
        color: 0xffffff, size, sizeAttenuation: true,
        transparent: true, opacity: 0, fog: false, depthWrite: false,
        map: starTexture, alphaTest: 0.01,
      })
      m.userData.base = baseOpacity
      focalMats.push(m)
      focalGroup.add(new THREE.Points(g, m))
    })

    // ── Render Loop ───────────────────────────────────────────────────
    let animId: number
    let destroyed = false
    let camZ = 30
    let camVZ = 0
    let warpProgress = 0   // 0→1 drives streak intensity
    let time  = 0

    const render = (now: number) => {
      if (destroyed) return
      animId = requestAnimationFrame(render)
      time = now / 1000
      const ctrl = ctrlRef.current

      // Stars fade in / out
      const targetStar = ctrl.dissolve ? 0 : ctrl.starOpacity
      starGroups.forEach(({ pts, mat, speedMult }, i) => {
        const targetOp = targetStar * [0.85, 0.65, 0.45, 0.25][i]
        mat.opacity += (targetOp - mat.opacity) * 0.04
        // Streaks make stars rotate faster during warp
        pts.rotation.y += (0.0003 + warpProgress * 0.004) * speedMult
        pts.rotation.x += (0.0001 + warpProgress * 0.001) * speedMult
      })

      // ── Streaks — cosmos warp ─────────────────────────────────────
      if (ctrl.camSpeed > 0) {
        warpProgress = Math.min(1, warpProgress + 0.025)
      } else {
        warpProgress = Math.max(0, warpProgress - 0.02)
      }
      if (ctrl.dissolve) warpProgress = Math.max(0, warpProgress - 0.04)

      // Stretch streaks based on warp — longer = faster
      const streakLen = warpProgress * 3.5
      const attr = streakGeo.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < STREAK_COUNT; i++) {
        const x = streakBasePos[i*3]
        const y = streakBasePos[i*3+1]
        const z = streakBasePos[i*3+2]
        attr.array[i*6]   = x
        attr.array[i*6+1] = y
        attr.array[i*6+2] = z
        // Tail stretches toward camera (positive Z)
        const norm = Math.sqrt(x*x + y*y) || 1
        attr.array[i*6+3] = x - (x/norm) * streakLen * 0.3
        attr.array[i*6+4] = y - (y/norm) * streakLen * 0.3
        attr.array[i*6+5] = z + streakLen
      }
      attr.needsUpdate = true
      streakMat.opacity = warpProgress * 0.55 * (ctrl.dissolve ? 0 : 1)
      // Sync streak rotation with stars
      streaks.rotation.y = starGroups[0].pts.rotation.y
      streaks.rotation.x = starGroups[0].pts.rotation.x

      // Focal star
      const pulse = 0.82 + 0.18 * Math.sin(time * 2.8)
      const focalTarget = ctrl.dissolve ? 0 : ctrl.focalOpacity * (1 - warpProgress * 0.6)
      focalMats.forEach(m => {
        const target = focalTarget * (m.userData.base as number) * pulse
        m.opacity += (target - m.opacity) * 0.05
      })
      focalGroup.position.z = Math.sin(time * 0.6) * 0.5

      // ── Camera warp — accelerates strongly then holds ─────────────
      if (ctrl.camSpeed > 0) {
        // Ease in → peak speed → slight decel
        const accel = 0.012 + warpProgress * 0.035
        camVZ = Math.min(camVZ + accel, 1.8)
        camZ -= camVZ
        camera.position.z = camZ
      }
      // Gentle cosmos drift (even during warp — adds life)
      const driftX = Math.sin(time * 0.22) * (1.2 + warpProgress * 0.5)
      const driftY = Math.cos(time * 0.16) * (0.7 + warpProgress * 0.3)
      camera.position.x += (driftX - camera.position.x) * 0.025
      camera.position.y += (driftY - camera.position.y) * 0.025
      camera.lookAt(0, 0, 0)

      if (composer) composer.render()
      else renderer.render(scene, camera)
    }
    animId = requestAnimationFrame(render)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      if (composer) composer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      destroyed = true
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      starTexture.dispose()
      streakGeo.dispose()
      streakMat.dispose()
      renderer.dispose()
    }
  }, [active, canvasRef])

  return ctrlRef
}

// ─── Letter-by-letter reveal ─────────────────────────────────────────
function SplitReveal({
  text, style, charDelay = 0.05, startDelay = 0,
}: {
  text: string
  style?: React.CSSProperties
  charDelay?: number
  startDelay?: number
}) {
  return (
    <span style={style} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className="inline-block"
          style={{
            animation: `charIn 0.55s cubic-bezier(0.16,1,0.3,1) forwards`,
            animationDelay: `${startDelay + i * charDelay}s`,
            opacity: 0,
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  )
}

// ─── Main Loader ──────────────────────────────────────────────────────
export default function Loader({ onDone }: LoaderProps) {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const handleDone = useCallback(() => onDone?.(), [onDone])

  const [sceneOn,   setSceneOn]   = useState(false)
  const [phraseIdx, setPhraseIdx] = useState(-1)  // -1 = none shown
  const [phraseVis, setPhraseVis] = useState(false)
  const [nameVis,   setNameVis]   = useState(false)
  const [eyeClose,  setEyeClose]  = useState(false)  // panels slide IN (closing)
  const [eyeOpen,   setEyeOpen]   = useState(false)  // panels slide OUT (opening)
  const [isDone,    setIsDone]    = useState(false)
  const [skipVis,   setSkipVis]   = useState(false)

  const ctrlRef = useThreeScene(canvasRef, sceneOn)

  // ── Reduced motion: skip ──────────────────────────────────────────
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      handleDone()
    }
  }, [handleDone])

  // ── Main timeline ─────────────────────────────────────────────────
  // Total: ~5s
  // 0.0  black
  // 0.2  phrase 0 "Initializing..."
  // 1.1  phrase 1 "Crafting Experiences..."
  // 2.0  phrase 2 "Enter."
  // 2.6  star field + focal star on
  // 2.7  camera begins moving
  // 3.6  name reveal
  // 4.6  dissolve begins
  // 5.2  fade to black → done
  useEffect(() => {
    const T: ReturnType<typeof setTimeout>[] = []

    const show = (idx: number, at: number, hideAt: number) => {
      T.push(setTimeout(() => { setPhraseIdx(idx); setPhraseVis(true) }, at))
      T.push(setTimeout(() => setPhraseVis(false), hideAt))
    }

    show(0, 200,  900)
    show(1, 1100, 1850)
    show(2, 2000, 2500)

    // Skip hint
    T.push(setTimeout(() => setSkipVis(true), 1500))

    // Scene on
    T.push(setTimeout(() => {
      setSceneOn(true)
    }, 2400))
    T.push(setTimeout(() => {
      ctrlRef.current.starOpacity  = 1
      ctrlRef.current.focalOpacity = 1
    }, 2700))
    T.push(setTimeout(() => {
      ctrlRef.current.camSpeed = 1
    }, 2800))

    // Name
    T.push(setTimeout(() => setNameVis(true),  3600))
    T.push(setTimeout(() => setNameVis(false), 4500))

    // Dissolve
    T.push(setTimeout(() => {
      ctrlRef.current.dissolve = true
    }, 4600))

    // Eye-blink exit: panels close → hold → open → hero revealed
    T.push(setTimeout(() => setEyeClose(true),                   5000)) // panels slide IN
    T.push(setTimeout(() => setEyeOpen(true),                    5600)) // panels slide OUT
    T.push(setTimeout(() => { setIsDone(true); handleDone() },   6200)) // done

    return () => T.forEach(clearTimeout)
  }, [handleDone, ctrlRef])

  const doSkip = useCallback(() => {
    ctrlRef.current.dissolve = true
    setNameVis(false)
    setTimeout(() => setEyeClose(true), 200)
    setTimeout(() => setEyeOpen(true),  700)
    setTimeout(() => { setIsDone(true); handleDone() }, 1200)
  }, [handleDone, ctrlRef])

  if (isDone) return null

  const PHRASE_COPY = ['Initializing...', 'Crafting Experiences...', 'Preparing My Universe']

  return (
    <>
      <style>{`
        @keyframes charIn {
          from { opacity:0; transform: translateY(14px) skewY(3deg); }
          to   { opacity:1; transform: translateY(0)    skewY(0deg); }
        }
      `}</style>

      <div
        className="fixed inset-0 z-[9999] overflow-hidden select-none"
        style={{ background: '#000000' }}
        role="status"
        aria-label="Loading"
      >
        {/* Three.js Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            opacity: sceneOn ? 1 : 0,
            transition: 'opacity 1.4s ease',
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, transparent 25%, rgba(0,0,0,0.94) 100%)',
            zIndex: 3,
          }}
        />

        {/* ── Phrases ── */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ zIndex: 10, pointerEvents: 'none' }}
        >
          {PHRASE_COPY.map((txt, i) => {
            const visible = phraseIdx === i && phraseVis
            return (
              <p
                key={i}
                style={{
                  position: 'absolute',
                  fontSize: 'clamp(1rem, 2.4vw, 2rem)',
                  fontWeight: 300,
                  letterSpacing: '0.02em',
                  color: '#ffffff',
                  fontFamily: 'var(--font-geist-sans)',
                  opacity: visible ? 1 : 0,
                  filter: visible ? 'blur(0px)' : 'blur(10px)',
                  transform: visible ? 'scale(1) translateY(0)' : 'scale(0.97) translateY(8px)',
                  transition: 'opacity 0.5s cubic-bezier(0.16,1,0.3,1), filter 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)',
                  textAlign: 'center',
                  maxWidth: '80vw',
                  userSelect: 'none',
                }}
              >
                {txt}
              </p>
            )
          })}
        </div>

        {/* ── Name overlay ── */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <div style={{
            opacity: nameVis ? 1 : 0,
            transform: nameVis ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.97)',
            transition: 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: '10px',
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: '#71717a',
              marginBottom: '1.2rem',
              fontFamily: 'var(--font-geist-mono)',
            }}>
              Portfolio
            </p>

            <h1 style={{
              fontSize: 'clamp(2.8rem, 9vw, 7rem)',
              fontWeight: 700,
              lineHeight: 0.88,
              fontFamily: 'var(--font-geist-sans)',
              textShadow: '0 0 80px rgba(255,255,255,0.12)',
            }}>
              <SplitReveal
                text="ADILLA"
                style={{
                  display: 'block',
                  color: '#ffffff',
                  letterSpacing: '-0.04em',
                }}
                charDelay={0.055}
                startDelay={0}
              />
              <SplitReveal
                text="RUBY"
                style={{
                  display: 'block',
                  color: '#a1a1aa',
                  letterSpacing: '-0.04em',
                }}
                charDelay={0.055}
                startDelay={0.35}
              />
            </h1>

            <p style={{
              fontSize: '11px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#52525b',
              marginTop: '1.2rem',
              fontFamily: 'var(--font-geist-sans)',
              animation: nameVis ? 'charIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.7s forwards' : 'none',
              opacity: 0,
            }}>
              Fullstack Developer
            </p>
          </div>
        </div>

        {/* ── Skip ── */}
        <button
          onClick={doSkip}
          style={{
            position: 'absolute',
            top: 20,
            right: 24,
            zIndex: 30,
            opacity: skipVis ? 0.45 : 0,
            transition: 'opacity 0.7s ease',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: '#a1a1aa',
            fontSize: '11px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-geist-sans)',
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '8px 0',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = skipVis ? '0.45' : '0')}
          aria-label="Skip intro"
        >
          Skip
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>

        {/* ── Eye-blink curtain: top panel ── */}
        <div
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            top: 0,
            height: '50%',
            background: '#000000',
            zIndex: 50,
            transform: eyeOpen
              ? 'translateY(-100%)'
              : eyeClose
              ? 'translateY(0%)'
              : 'translateY(-100%)',
            transition: eyeOpen
              ? 'transform 0.55s cubic-bezier(0.76,0,0.24,1)'
              : 'transform 0.45s cubic-bezier(0.76,0,0.24,1)',
          }}
        />

        {/* ── Eye-blink curtain: bottom panel ── */}
        <div
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            bottom: 0,
            height: '50%',
            background: '#000000',
            zIndex: 50,
            transform: eyeOpen
              ? 'translateY(100%)'
              : eyeClose
              ? 'translateY(0%)'
              : 'translateY(100%)',
            transition: eyeOpen
              ? 'transform 0.55s cubic-bezier(0.76,0,0.24,1)'
              : 'transform 0.45s cubic-bezier(0.76,0,0.24,1)',
          }}
        />
      </div>
    </>
  )
}
