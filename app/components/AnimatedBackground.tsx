"use client"
import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import {
  coreVertexShader,
  coreFragmentShader,
  oceanVertexShader,
  oceanFragmentShader,
  orbitVertexShader,
  orbitFragmentShader,
} from "./background/shaders"

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setFallback(true)
      return
    }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      })
    } catch {
      setFallback(true)
      return
    }

    const isMobile = window.innerWidth < 768
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x03060f, 1)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x03060f, 0.014)

    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 120)
    camera.position.set(0, 1.4, 14)

    // 1. Futuristic Energy Field (Core Group)
    const coreGroup = new THREE.Group()
    const baseCoreX = isMobile ? 0 : 4.3
    const baseCoreY = isMobile ? 1.9 : 0.9
    coreGroup.position.set(baseCoreX, baseCoreY, -1.5)
    scene.add(coreGroup)

    const coreUniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    }

    const coreGeo = new THREE.IcosahedronGeometry(isMobile ? 1.35 : 1.75, 5)
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: coreUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    coreGroup.add(coreMesh)

    // Inner bright energy nucleus
    const nucleusGeo = new THREE.SphereGeometry(isMobile ? 0.65 : 0.85, 24, 24)
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat)
    coreGroup.add(nucleusMesh)

    // Swirling energy rings
    const ringConfigs = [
      { radius: isMobile ? 2.0 : 2.55, tube: 0.018, rx: 1.15, ry: 0.4, color: 0x38bdf8, opacity: 0.55 },
      { radius: isMobile ? 2.45 : 3.15, tube: 0.014, rx: -0.95, ry: 0.8, color: 0x0ea5e9, opacity: 0.4 },
      { radius: isMobile ? 2.9 : 3.75, tube: 0.012, rx: 0.55, ry: -1.1, color: 0x60a5fa, opacity: 0.3 },
    ]
    const rings: THREE.Mesh[] = []
    for (const cfg of ringConfigs) {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96)
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const rMesh = new THREE.Mesh(rGeo, rMat)
      rMesh.rotation.set(cfg.rx, cfg.ry, 0)
      coreGroup.add(rMesh)
      rings.push(rMesh)
    }

    // Radiating light pulse ring
    const pulseGeo = new THREE.RingGeometry(1.7, 1.82, 64)
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat)
    coreGroup.add(pulseMesh)

    // Orbiting luminous particles around the core
    const orbitCount = isMobile ? 260 : 650
    const orbitGeo = new THREE.BufferGeometry()
    const orbitPositions = new Float32Array(orbitCount * 3)
    const aRadius = new Float32Array(orbitCount)
    const aSpeed = new Float32Array(orbitCount)
    const aAngle = new Float32Array(orbitCount)
    const aTilt = new Float32Array(orbitCount)
    const aSize = new Float32Array(orbitCount)

    for (let i = 0; i < orbitCount; i++) {
      orbitPositions[i * 3] = 0
      orbitPositions[i * 3 + 1] = 0
      orbitPositions[i * 3 + 2] = 0
      aRadius[i] = (isMobile ? 1.8 : 2.2) + Math.random() * (isMobile ? 2.4 : 3.4)
      aSpeed[i] = (0.18 + Math.random() * 0.45) * (Math.random() > 0.5 ? 1 : -1)
      aAngle[i] = Math.random() * Math.PI * 2
      aTilt[i] = (Math.random() - 0.5) * Math.PI * 0.9
      aSize[i] = 0.6 + Math.random() * 1.4
    }

    orbitGeo.setAttribute("position", new THREE.BufferAttribute(orbitPositions, 3))
    orbitGeo.setAttribute("aRadius", new THREE.BufferAttribute(aRadius, 1))
    orbitGeo.setAttribute("aSpeed", new THREE.BufferAttribute(aSpeed, 1))
    orbitGeo.setAttribute("aAngle", new THREE.BufferAttribute(aAngle, 1))
    orbitGeo.setAttribute("aTilt", new THREE.BufferAttribute(aTilt, 1))
    orbitGeo.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1))

    const orbitUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseActive: { value: 0 },
      uIntensity: { value: 1.0 },
    }

    const orbitMat = new THREE.ShaderMaterial({
      vertexShader: orbitVertexShader,
      fragmentShader: orbitFragmentShader,
      uniforms: orbitUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const orbitPoints = new THREE.Points(orbitGeo, orbitMat)
    coreGroup.add(orbitPoints)

    // 2. Digital Particle Ocean
    const oceanCols = isMobile ? 55 : 105
    const oceanRows = isMobile ? 40 : 75
    const oceanCount = oceanCols * oceanRows
    const oceanGeo = new THREE.BufferGeometry()
    const oceanPositions = new Float32Array(oceanCount * 3)
    const oceanRandom = new Float32Array(oceanCount)

    let idx = 0
    for (let ix = 0; ix < oceanCols; ix++) {
      for (let iz = 0; iz < oceanRows; iz++) {
        const u = ix / (oceanCols - 1) - 0.5
        const v = iz / (oceanRows - 1) - 0.5
        // Organic jitter so it never looks like a rigid grid
        oceanPositions[idx * 3] = u * 68 + (Math.random() - 0.5) * 0.65
        oceanPositions[idx * 3 + 1] = -2.6
        oceanPositions[idx * 3 + 2] = v * 64 + (Math.random() - 0.5) * 0.65
        oceanRandom[idx] = Math.random()
        idx++
      }
    }

    oceanGeo.setAttribute("position", new THREE.BufferAttribute(oceanPositions, 3))
    oceanGeo.setAttribute("aRandom", new THREE.BufferAttribute(oceanRandom, 1))

    const oceanUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseActive: { value: 0 },
      uIntensity: { value: 1.0 },
      uPixelRatio: { value: pixelRatio },
    }

    const oceanMat = new THREE.ShaderMaterial({
      vertexShader: oceanVertexShader,
      fragmentShader: oceanFragmentShader,
      uniforms: oceanUniforms,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const oceanPoints = new THREE.Points(oceanGeo, oceanMat)
    scene.add(oceanPoints)

    // 3. Interaction & Scroll State
    const mouseTarget = new THREE.Vector2(0, 0)
    const mouseCurrent = new THREE.Vector2(0, 0)
    let mouseActivity = 0
    let scrollTarget = 0
    let scrollCurrent = 0
    let isHidden = false

    const onMouseMove = (e: MouseEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseTarget.y = -(e.clientY / window.innerHeight) * 2 + 1
      mouseActivity = 1.0
    }

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      scrollTarget = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    const onVisibility = () => {
      isHidden = document.hidden
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    document.addEventListener("visibilitychange", onVisibility)
    onScroll()

    const clock = new THREE.Clock()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (isHidden) return

      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime

      // Smoothly lerp mouse & decay activity when idle
      mouseCurrent.lerp(mouseTarget, 0.06)
      mouseActivity = Math.max(0, mouseActivity - dt * 0.45)
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.05

      // Scroll choreography across sections
      // Hero (0..0.22): Core prominent on right, ocean vibrant
      // Projects (0.22..0.55): Core fades/rises out, ocean subdued for readability
      // About/Toolkit (0.55..0.80): Ocean continues smoothly
      // Contact (0.80..1.0): Core returns softly & ocean energy surges
      const heroFade = Math.max(0, 1 - scrollCurrent * 3.6)
      const contactSurge = Math.max(0, (scrollCurrent - 0.72) / 0.28)
      const coreIntensity = Math.min(1, heroFade + contactSurge * 0.75)
      const oceanIntensity = 0.85 + heroFade * 0.35 + contactSurge * 0.3

      coreUniforms.uTime.value = elapsed
      coreUniforms.uIntensity.value = coreIntensity
      nucleusMat.opacity = 0.45 * coreIntensity

      orbitUniforms.uTime.value = elapsed
      orbitUniforms.uMouse.value.copy(mouseCurrent)
      orbitUniforms.uMouseActive.value = mouseActivity
      orbitUniforms.uIntensity.value = coreIntensity

      oceanUniforms.uTime.value = elapsed
      oceanUniforms.uMouse.value.copy(mouseCurrent)
      oceanUniforms.uMouseActive.value = mouseActivity
      oceanUniforms.uIntensity.value = oceanIntensity

      // Core position & rotation with cursor parallax
      const targetX = baseCoreX * (1 - contactSurge * 0.75) + mouseCurrent.x * 0.75
      const targetY = baseCoreY + scrollCurrent * 3.8 - contactSurge * 3.4 + mouseCurrent.y * 0.45
      coreGroup.position.x += (targetX - coreGroup.position.x) * 0.06
      coreGroup.position.y += (targetY - coreGroup.position.y) * 0.06

      coreMesh.rotation.y = elapsed * 0.22 + mouseCurrent.x * 0.35
      coreMesh.rotation.x = elapsed * 0.14 - mouseCurrent.y * 0.25

      rings.forEach((ring, i) => {
        ring.rotation.z = elapsed * (0.28 + i * 0.12) * (i % 2 === 0 ? 1 : -1)
        ring.rotation.x += dt * 0.08 * (i + 1)
        ;(ring.material as THREE.MeshBasicMaterial).opacity = ringConfigs[i].opacity * coreIntensity
      })

      // Radiating pulse wave
      const pCycle = (elapsed * 0.45) % 1
      const pScale = 1 + pCycle * 2.1
      pulseMesh.scale.set(pScale, pScale, 1)
      pulseMesh.lookAt(camera.position)
      pulseMat.opacity = (1 - pCycle) * 0.38 * coreIntensity

      // Subtle 3D camera parallax
      camera.position.x += (mouseCurrent.x * 0.85 - camera.position.x) * 0.04
      camera.position.y += (1.4 + mouseCurrent.y * 0.45 - camera.position.y) * 0.04
      camera.lookAt(0, -0.6, -2)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)

      coreGeo.dispose()
      coreMat.dispose()
      nucleusGeo.dispose()
      nucleusMat.dispose()
      rings.forEach((r) => {
        r.geometry.dispose()
        ;(r.material as THREE.Material).dispose()
      })
      pulseGeo.dispose()
      pulseMat.dispose()
      orbitGeo.dispose()
      orbitMat.dispose()
      oceanGeo.dispose()
      oceanMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (fallback) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 75% 30%, rgba(14,165,233,0.28), transparent 45%), radial-gradient(circle at 30% 80%, rgba(37,99,235,0.22), transparent 50%), #03060f",
        }}
        aria-hidden="true"
      />
    )
  }

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true" />
}