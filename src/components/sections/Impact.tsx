import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'
import { JarvisAccent } from '../ui/JarvisHUD'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

function useCountUp(target: number, duration = 1600, start = false) {
  const [count, setCount] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!start) return
    if (reduced) {
      setCount(target)
      return
    }
    let frame = 0
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, duration, start, reduced])

  return count
}

interface MetricCardProps {
  value: number
  suffix?: string
  label: string
  sub: string
  color: string
  delay?: number
  started: boolean
}

function MetricCard({ value, suffix = '+', label, sub, color, delay = 0, started }: MetricCardProps) {
  const count = useCountUp(value, 1800, started)

  return (
    <div
      className="glass rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`relative flex items-center justify-center w-36 h-36 md:w-40 md:h-40 mb-4 ${color}`}>
        {/* Reactor ring charges as the number counts up */}
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <circle cx="60" cy="60" r="57" strokeWidth="1" strokeDasharray="3 7" opacity="0.5"
            className="origin-center animate-spin [animation-duration:24s] motion-reduce:animate-none" />
          <circle cx="60" cy="60" r="49" strokeWidth="5" opacity="0.15" />
          <circle cx="60" cy="60" r="49" strokeWidth="5" pathLength={1} strokeDasharray="1"
            strokeDashoffset={1 - count / value} transform="rotate(-90 60 60)" className="drop-shadow-[0_0_4px_currentColor]" />
        </svg>
        <span className="font-heading text-3xl font-bold tabular-nums">
          {count.toLocaleString('en-US')}{suffix}
        </span>
      </div>
      <div className="font-medium text-foreground text-sm mb-1">{label}</div>
      <div className="text-muted text-xs leading-relaxed">{sub}</div>
    </div>
  )
}

const metricColors = ['text-primary', 'text-jarvis', 'text-amber-400']

export function Impact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="impact" className="relative overflow-hidden py-12 md:py-20 bg-surface/30">
      <JarvisAccent label="IMPACT METRICS" />
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <Decode text="02 / Impact" />
          <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-12 md:mb-16 leading-none">
            Numbers tell part
            <br />
            <span className="text-primary-light">of the story.</span>
          </Heading>
        </AnimatedSection>

        <div ref={ref} className="grid md:grid-cols-3 gap-4">
          {site.metrics.map((m, i) => (
            <MetricCard
              key={m.label}
              value={m.value}
              label={m.label}
              sub={m.sub}
              color={metricColors[i]}
              delay={i * 60}
              started={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
