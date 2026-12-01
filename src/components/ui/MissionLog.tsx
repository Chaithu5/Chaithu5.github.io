import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { site } from '../../data/site'

const phases = site.experience.phases

const arrowClass =
  'p-3 md:p-2 border border-jarvis/40 text-jarvis enabled:hover:bg-jarvis enabled:hover:text-bg disabled:opacity-30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-jarvis'

/** Career phases as a sideways strip: mouse wheel, drag, swipe or arrow buttons */
export function MissionLog() {
  const trackRef = useRef<HTMLOListElement>(null)
  const { scrollXProgress } = useScroll({ container: trackRef })
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = () => {
    const el = trackRef.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 1,
    })
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(el)

    // Spins the scroll reactor faster while the strip is moving
    let timer = 0
    const spin = () => {
      document.documentElement.dataset.scrolling = 'true'
      window.clearTimeout(timer)
      timer = window.setTimeout(() => delete document.documentElement.dataset.scrolling, 220)
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        spin()
        return
      }
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : 1)
      const atLimit = delta < 0 ? el.scrollLeft <= 0 : el.scrollLeft >= el.scrollWidth - el.clientWidth - 1
      // At either end the wheel goes back to scrolling the page, so nobody gets stuck
      if (atLimit) return
      e.preventDefault()
      el.scrollLeft += delta
      spin()
    }

    let drag: { x: number; left: number } | null = null
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, left: el.scrollLeft }
      el.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!drag) return
      el.scrollLeft = drag.left - (e.clientX - drag.x)
      spin()
    }
    const onUp = () => { drag = null }

    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      delete document.documentElement.dataset.scrolling
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [])

  const step = (direction: 1 | -1) => {
    const el = trackRef.current
    const card = el?.firstElementChild as HTMLElement | null
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: 'smooth' })
  }

  return (
    <div className="max-w-6xl mx-auto px-6 mt-14">
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-xs text-muted uppercase tracking-widest">
          Career phases <span className="hidden md:inline text-jarvis/70 normal-case">· scroll or drag</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={arrowClass} onClick={() => step(-1)} disabled={edges.start} aria-label="Previous phase">
            <ChevronLeft size={16} />
          </button>
          <button type="button" className={arrowClass} onClick={() => step(1)} disabled={edges.end} aria-label="Next phase">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="h-px bg-border mb-6">
        <motion.div className="h-px bg-gradient-to-r from-primary to-jarvis origin-left" style={{ scaleX: scrollXProgress }} />
      </div>

      <ol
        ref={trackRef}
        onScroll={updateEdges}
        tabIndex={0}
        aria-label="Career phases"
        data-wheel-scroll
        className="flex gap-6 overflow-x-auto overscroll-x-contain select-none py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-jarvis"
      >
        {phases.map((phase, i) => (
          <li
            key={phase.label}
            className="hud-corners glass group relative overflow-hidden shrink-0 flex flex-col w-[280px] md:w-[380px] p-6 transition-colors duration-300 hover:border-jarvis/60"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-gold to-jarvis opacity-60 group-hover:opacity-100" />
            <span className="absolute -right-2 -bottom-5 font-heading text-8xl font-bold text-foreground/[0.04] group-hover:text-jarvis/10 transition-colors" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="font-mono text-xs text-jarvis tracking-widest">PHASE {String(i + 1).padStart(2, '0')}</div>
            <h3 className="font-heading text-2xl text-foreground leading-tight mt-3 mb-6">{phase.label}</h3>
            <div className="relative mt-auto self-start font-mono text-sm text-gold border border-gold/30 bg-gold/5 px-3 py-1">
              {phase.period}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
