import { useEffect, useRef } from 'react'

const MAX_TILT = 6 // degrees

/** Cursor-following light and slight tilt for the card it is placed in (mouse only) */
export function Spotlight() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const light = ref.current
    const card = light?.parentElement
    if (!light || !card || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const move = (e: PointerEvent) => {
      const box = card.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width
      const y = (e.clientY - box.top) / box.height
      light.style.background = `radial-gradient(260px circle at ${x * 100}% ${y * 100}%, rgba(0,200,255,0.18), transparent 70%)`
      light.style.opacity = '1'
      // `rotate` leaves `transform` free for the card's own hover lift
      const dx = x - 0.5
      const dy = y - 0.5
      if (!still) card.style.rotate = `${-dy} ${dx} 0 ${Math.min(Math.hypot(dx, dy), 0.5) * MAX_TILT}deg`
    }
    const leave = () => {
      light.style.opacity = '0'
      if (!card.style.rotate) return
      card.animate([{ rotate: card.style.rotate }, { rotate: '0deg' }], 250)
      card.style.rotate = ''
    }

    card.addEventListener('pointermove', move)
    card.addEventListener('pointerleave', leave)
    return () => {
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <span ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300" />
}
