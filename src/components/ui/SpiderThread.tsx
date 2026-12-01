import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArcReactorIcon } from './ArcReactorIcon'

const STOPS = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'impact', label: 'Impact' },
  { id: 'projects', label: 'Projects' },
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
]

export function SpiderThread() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const spring = useSpring(scrollYProgress, { stiffness: 90, damping: 18 })
  const position = useTransform(reduced ? scrollYProgress : spring, v => `${Math.min(Math.max(v, 0), 1) * 100}%`)
  const [marks, setMarks] = useState<number[]>([])

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setMarks(STOPS.map(({ id }) => {
        const el = document.getElementById(id)
        if (!el || max <= 0) return 0
        return Math.min((el.getBoundingClientRect().top + window.scrollY) / max, 1)
      }))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <nav aria-label="Page progress" className="fixed right-0.5 md:right-0 lg:right-3 top-20 lg:top-24 bottom-16 w-3 md:w-5 lg:w-6 z-40 pointer-events-none">
      <div className="absolute left-1/2 inset-y-0 w-px bg-foreground/10" />
      <motion.div className="absolute left-1/2 top-0 w-px bg-foreground/60" style={{ height: position }} />

      {marks.map((mark, i) => (
        <button
          key={STOPS[i].id}
          type="button"
          aria-label={`Jump to ${STOPS[i].label}`}
          onClick={() => document.getElementById(STOPS[i].id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })}
          className="group absolute left-0 w-5 lg:w-6 h-6 -translate-y-1/2 hidden md:flex items-center justify-center pointer-events-auto"
          style={{ top: `${mark * 100}%` }}
        >
          <span className="w-2 h-2 rotate-45 border border-jarvis bg-bg group-hover:bg-jarvis group-focus-visible:bg-jarvis transition-colors" />
          <span className="hidden lg:block absolute right-7 font-mono text-xs tracking-widest uppercase text-jarvis bg-bg/90 border border-jarvis/30 px-2 py-1 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
            {STOPS[i].label}
          </span>
        </button>
      ))}

      <motion.div className="absolute left-0 w-3 md:w-5 lg:w-6 pointer-events-none" style={{ top: position }}>
        <ArcReactorIcon className="w-3 h-3 md:w-5 md:h-5 lg:w-6 lg:h-6 -translate-y-1/2 drop-shadow-[0_0_5px_rgba(0,200,255,0.8)]" />
      </motion.div>
    </nav>
  )
}
