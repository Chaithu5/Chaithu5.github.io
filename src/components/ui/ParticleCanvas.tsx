import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  color: string
}

const LINK = 180   // particle-to-particle strand length
const REACH = 220  // how far the cursor's web extends
/** How long the web and the spider linger after a finger lifts; shared so they vanish together */
export const TOUCH_HOLD_MS = 350

/** Page-wide particle web that spins strands around the cursor */
export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Spider-Man red · Iron Man gold · Jarvis blue
    const colors = ['rgba(204,20,20,', 'rgba(232,160,0,', 'rgba(0,200,255,']
    const count = window.innerWidth < 768 ? 45 : 80
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.8 + 0.4,
      alpha: Math.random() * 0.55 + 0.12,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const mouse = { x: 0, y: 0, active: false, boost: 1 }
    // Size in CSS pixels, the same space as pointer coordinates
    let width = 0
    let height = 0
    let animId = 0

    const line = (x1: number, y1: number, x2: number, y2: number, style: string, width: number) => {
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = style
      ctx.lineWidth = width
      ctx.stroke()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      particles.forEach(p => {
        if (!still) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color + p.alpha + ')'
        ctx.fill()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < LINK) line(a.x, a.y, b.x, b.y, `rgba(204,20,20,${0.09 * (1 - dist / LINK)})`, 0.6)
        }
      }

      if (mouse.active) {
        // Anchors sorted by angle, so rings join neighbouring spokes like a real web
        const anchors = particles
          .map(p => ({ p, d: Math.hypot(p.x - mouse.x, p.y - mouse.y) }))
          .filter(a => a.d < REACH)
          .sort((a, b) =>
            Math.atan2(a.p.y - mouse.y, a.p.x - mouse.x) - Math.atan2(b.p.y - mouse.y, b.p.x - mouse.x))

        anchors.forEach(({ p, d }, i) => {
          const fade = 1 - d / REACH
          line(mouse.x, mouse.y, p.x, p.y, `rgba(240,234,240,${0.4 * fade * mouse.boost})`, 0.7 * mouse.boost)

          const next = anchors[(i + 1) % anchors.length].p
          if (anchors.length < 3) return
          for (const t of [0.35, 0.65, 0.92]) {
            const ax = mouse.x + (p.x - mouse.x) * t
            const ay = mouse.y + (p.y - mouse.y) * t
            const bx = mouse.x + (next.x - mouse.x) * t
            const by = mouse.y + (next.y - mouse.y) * t
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            // Thread sags toward the centre
            ctx.quadraticCurveTo(
              (ax + bx) / 2 * 0.85 + mouse.x * 0.15,
              (ay + by) / 2 * 0.85 + mouse.y * 0.15,
              bx, by,
            )
            ctx.strokeStyle = `rgba(0,200,255,${0.22 * fade * mouse.boost})`
            ctx.lineWidth = 0.6 * mouse.boost
            ctx.stroke()
          }
        })
      }

      if (!still) animId = requestAnimationFrame(draw)
    }

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (still) draw()
    }
    let release = 0
    // A fingertip hides the centre, so the web is drawn stronger for touch
    const follow = (x: number, y: number, boost = 1) => {
      mouse.boost = boost
      window.clearTimeout(release)
      mouse.x = x
      mouse.y = y
      mouse.active = true
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') follow(e.clientX, e.clientY)
    }
    // A scrolling finger also triggers pointerleave, so only the mouse may end the web here
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') mouse.active = false
    }
    const onTouch = (e: TouchEvent) => {
      const finger = e.touches[0]
      if (finger) follow(finger.clientX, finger.clientY, 1.7)
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length) return
      release = window.setTimeout(() => { mouse.active = false }, TOUCH_HOLD_MS)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!still) {
      window.addEventListener('pointermove', onMove)
      document.documentElement.addEventListener('pointerleave', onLeave)
      window.addEventListener('touchstart', onTouch, { passive: true })
      window.addEventListener('touchmove', onTouch, { passive: true })
      window.addEventListener('touchend', onTouchEnd, { passive: true })
      window.addEventListener('touchcancel', onTouchEnd, { passive: true })
      draw()
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.clearTimeout(release)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
