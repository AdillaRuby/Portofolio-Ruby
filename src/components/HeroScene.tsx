'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xffffff, 1.0)
    pointLight1.position.set(10, 10, 10)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xa1a1aa, 0.5)
    pointLight2.position.set(-10, -8, -5)
    scene.add(pointLight2)

    // Particles (2500)
    const particleCount = 2500
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12
    }

    const particlesGeometry = new THREE.BufferGeometry()
    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    )

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xa1a1aa,
      size: 0.02,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    })

    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particles)

    // Inner Torus Ring
    const torus1Geometry = new THREE.TorusGeometry(1.4, 0.04, 24, 120)
    const torus1Material = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x71717a,
      emissiveIntensity: 0.15,
    })
    const torus1 = new THREE.Mesh(torus1Geometry, torus1Material)
    scene.add(torus1)

    // Outer Torus Ring
    const torus2Geometry = new THREE.TorusGeometry(2.2, 0.025, 20, 100)
    const torus2Material = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x52525b,
      emissiveIntensity: 0.1,
      transparent: true,
      opacity: 0.6,
    })
    const torus2 = new THREE.Mesh(torus2Geometry, torus2Material)
    scene.add(torus2)

    // Mouse Tracking
    let mouseX = 0
    let mouseY = 0
    let targetMouseX = 0
    let targetMouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)

    // Resize Handler
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animId: number
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsedTime = clock.getElapsedTime()

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05

      // Torus Rotations
      torus1.rotation.x = elapsedTime * 0.18 + mouseY * 0.3
      torus1.rotation.y = elapsedTime * 0.12 + mouseX * 0.3

      torus2.rotation.x = -elapsedTime * 0.1 - mouseY * 0.2
      torus2.rotation.z = elapsedTime * 0.14 + mouseX * 0.2

      // Particles Rotation
      particles.rotation.x = elapsedTime * 0.04 + mouseY * 0.1
      particles.rotation.y = elapsedTime * 0.06 + mouseX * 0.1

      renderer.render(scene, camera)
      animId = requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)

      particlesGeometry.dispose()
      particlesMaterial.dispose()
      torus1Geometry.dispose()
      torus1Material.dispose()
      torus2Geometry.dispose()
      torus2Material.dispose()
      renderer.dispose()

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="w-full h-full" />
}
