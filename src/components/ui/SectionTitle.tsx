import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion'

const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

/** Section label that unscrambles, left to right, the first time it is seen */
export function Decode({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(text)

  useEffect(() => {
    if (!seen || reduced) return
    let solved = 0
    const timer = setInterval(() => {
      solved += 1
      setShown([...text].map((c, i) =>
        i < solved || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(''))
      if (solved >= text.length) clearInterval(timer)
    }, 30)
    return () => {
      clearInterval(timer)
      setShown(text)
    }
  }, [seen, reduced, text])

  return (
    <span ref={ref} className="font-mono text-xs text-jarvis tracking-widest uppercase">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
}

// Follows the hidden/visible state of the surrounding AnimatedSection
const rise: Variants = {
  hidden: { clipPath: 'inset(0% -5% 100% -5%)', y: 28 },
  visible: { clipPath: 'inset(-10% -5% -15% -5%)', y: 0, transition: { duration: 0.8, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] } },
}

export function Heading({ className, children }: { className: string; children: ReactNode }) {
  const reduced = useReducedMotion()
  return <motion.h2 variants={reduced ? undefined : rise} className={className}>{children}</motion.h2>
}
