import { useEffect, useRef } from 'react'
import { TOUCH_HOLD_MS } from './ParticleCanvas'

// Emblem traced in its own coordinates, centred on x = 429; BODY is whole, LEGS is the left half
const BODY =
  'M 390 732 L 420 718 L 429 732 L 438 718 L 468 732 L 456 750 L 475 770 ' +
  'C 477 820 462 850 429 887 C 396 850 382 820 384 770 L 402 751 Z'
const LEGS =
  'M 322 539 C 285 565 255 612 253 659 L 361 745 L 248 797 C 249 875 268 935 305 990 ' +
  'C 288 925 273 865 276 807 L 388 749 L 273 654 C 277 612 295 573 322 539 Z ' +
  'M 358 613 C 340 625 335 650 331 699 L 387 749 L 313 786 C 310 842 320 890 343 930 ' +
  'C 333 885 328 845 331 799 L 402 751 L 348 702 C 347 668 350 638 358 613 Z'

const TARGETS = 'a[href], button:not(:disabled), [role="option"], [data-wheel-scroll]'

/** Spider that sits at the hub of the cursor web and grows over anything clickable */
export function SpiderCursor() {
  const ref = useRef<HTMLDivElement>(null)

  // Updates the node directly so pointer movement never re-renders React
  useEffect(() => {
    const node = ref.current
    if (!node) return
    let lastTouch = -Infinity
    let fade = 0
    // Phones send imitation mouse events after a touch, which would leave the cursor stuck
    const imitated = () => performance.now() - lastTouch < 900

    const place = (x: number, y: number) => {
      node.style.translate = `${x}px ${y}px`
      node.style.opacity = '1'
    }
    const aim = (target: EventTarget | null) => {
      node.dataset.hover = String(!!(target as Element | null)?.closest?.(TARGETS))
    }

    const onMove  = (e: MouseEvent) => { if (!imitated()) { node.dataset.touch = 'false'; place(e.clientX, e.clientY) } }
    const onOver  = (e: MouseEvent) => { if (!imitated()) aim(e.target) }
    const onDown  = () => { if (!imitated()) node.style.scale = '0.75' }
    const onUp    = () => { node.style.scale = '1' }
    const onLeave = () => { if (!imitated()) node.style.opacity = '0' }

    // Touch events keep firing while the page scrolls, unlike pointer events
    const onTouch = (e: TouchEvent) => {
      const finger = e.touches[0]
      if (!finger) return
      lastTouch = performance.now()
      window.clearTimeout(fade)
      node.dataset.touch = 'true'
      if (e.type === 'touchstart') aim(e.target)
      place(finger.clientX, finger.clientY)
    }
    const onTouchEnd = (e: TouchEvent) => {
      lastTouch = performance.now()
      if (e.touches.length) return
      fade = window.setTimeout(() => { node.style.opacity = '0' }, TOUCH_HOLD_MS)
    }

    const root = document.documentElement
    const passive = { passive: true }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    root.addEventListener('mouseleave', onLeave)
    window.addEventListener('touchstart', onTouch, passive)
    window.addEventListener('touchmove', onTouch, passive)
    window.addEventListener('touchend', onTouchEnd, passive)
    window.addEventListener('touchcancel', onTouchEnd, passive)
    return () => {
      window.clearTimeout(fade)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      root.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  return (
    // The clipping layer stops a finger near the edge from widening the page on phones
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 100000 }}>
      <div
        ref={ref}
        className="group absolute -left-7 -top-7 w-14 h-14 pointer-events-none opacity-0"
        style={{ transition: 'scale 0.1s' }}
      >
        <svg
          viewBox="-28 -28 56 56"
          className="w-full h-full overflow-visible scale-[0.8] group-data-[hover=true]:scale-110 group-data-[touch=true]:scale-[0.7] transition-transform duration-200 drop-shadow-[0_0_4px_rgba(204,20,20,0.75)]"
          fill="none"
        >
          {/* Thin pale edge keeps the dark red readable on the navy background */}
          <g transform="scale(0.07) translate(-429 -755)" fill="#B30F17" stroke="#FF8A8A">
            {[undefined, 'translate(858 0) scale(-1 1)'].map((mirror, i) => (
              <path key={i} d={LEGS} transform={mirror} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            ))}
            <path d={BODY} strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          </g>
          {/* Marks the exact click point */}
          <circle r="0.9" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  )
}
