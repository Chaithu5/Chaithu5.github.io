import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Crosshair, Layers, Lock, Pause, Play, RefreshCw, Scale, ShieldCheck, type LucideIcon } from 'lucide-react'
import { site } from '../../data/site'

const principles = site.philosophy
const ICONS: LucideIcon[] = [Crosshair, Scale, ShieldCheck, Lock, Layers, RefreshCw]
const STEP_SECONDS = 6
const RADIUS = 36

// Node positions in percent, clockwise from the top
const NODES = principles.map((_, i) => {
  const angle = (i * 2 * Math.PI) / principles.length - Math.PI / 2
  return { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) }
})
const HEXAGON = NODES.map(n => `${n.x},${n.y}`).join(' ')

const spinStyle = (seconds: number, reverse = false) => ({
  transformOrigin: '50px 50px',
  animationDuration: `${seconds}s`,
  animationDirection: reverse ? 'reverse' : 'normal',
})

/** Miniature arc reactor for the centre of the system */
function ArcCore() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-12 md:w-[4.5rem] md:h-[4.5rem]" fill="none">
      <circle cx="24" cy="24" r="22" stroke="#00C8FF" strokeWidth="1" opacity="0.5" />
      {/* Ten coils: the dash pattern divides the ring's circumference evenly */}
      <circle cx="24" cy="24" r="17" stroke="#00C8FF" strokeWidth="6" pathLength="100" strokeDasharray="7 3"
        className="animate-spin motion-reduce:animate-none"
        style={{ transformOrigin: '24px 24px', animationDuration: '14s' }} />
      <circle cx="24" cy="24" r="11" stroke="#E8A000" strokeWidth="1" />
      <circle cx="24" cy="24" r="8" fill="#00C8FF" opacity="0.35" className="animate-pulse motion-reduce:animate-none" />
      <circle cx="24" cy="24" r="4.5" fill="#E8FBFF" />
    </svg>
  )
}

/** The six security principles as one connected system, shown one at a time */
export function DefenseReactor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const inView = useInView(rootRef, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const [keyboardBrowsing, setKeyboardBrowsing] = useState(false)
  const running = autoPlay && !keyboardBrowsing && inView && !reduced

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setActive(a => (a + 1) % principles.length), STEP_SECONDS * 1000)
    return () => window.clearTimeout(timer)
  }, [running, active])

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + principles.length) % principles.length
    setActive(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <div
      ref={rootRef}
      className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center"
    >
      <div className="relative w-full max-w-[460px] aspect-square mx-auto">
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="48" stroke="#00C8FF" strokeWidth="0.25" strokeDasharray="30 8 2 8" opacity="0.4"
            className="animate-spin motion-reduce:animate-none" style={spinStyle(50)} />
          <circle cx="50" cy="50" r="22" stroke="#E8A000" strokeWidth="0.5" strokeDasharray="14 20" opacity="0.5"
            className="animate-spin motion-reduce:animate-none" style={spinStyle(18, true)} />

          {NODES.map((n, i) => (
            <line key={i} x1="50" y1="50" x2={n.x} y2={n.y}
              stroke={i === active ? '#00C8FF' : '#1E2A48'} strokeWidth={i === active ? 0.8 : 0.35}
              className="transition-all duration-500" />
          ))}

          <polygon points={HEXAGON} stroke="#1E2A48" strokeWidth="0.6" />
          {/* A pulse of data travelling around the loop */}
          <motion.polygon
            points={HEXAGON}
            pathLength={100}
            stroke="#FF3B3B"
            strokeWidth="0.9"
            strokeLinecap="round"
            strokeDasharray="7 93"
            animate={reduced ? undefined : { strokeDashoffset: [100, 0] }}
            transition={{ duration: 7, ease: 'linear', repeat: Infinity }}
          />
        </svg>

        {/* Core */}
        <div className="absolute inset-0 m-auto w-[28%] h-[28%] rounded-full border border-jarvis/50 bg-bg glow-jarvis flex flex-col items-center justify-center" aria-hidden="true">
          {/* Remounting on each change replays the power-up */}
          <motion.div key={active} initial={{ scale: 0.7, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }}>
            <ArcCore />
          </motion.div>
          <span className="font-mono text-xs text-muted mt-1">{active + 1} / {principles.length}</span>
        </div>

        {/* Waits only while someone is stepping through with the keyboard; mouse and touch never stall it */}
        <div role="tablist" aria-label="Security principles" onKeyDown={onKeyDown}
          onFocus={e => setKeyboardBrowsing(e.target.matches(':focus-visible'))}
          onBlur={() => setKeyboardBrowsing(false)}>
          {principles.map((p, i) => {
            const Icon = ICONS[i]
            const selected = i === active
            return (
              <button
                key={p.title}
                ref={el => { tabsRef.current[i] = el }}
                type="button"
                role="tab"
                id={`principle-tab-${i}`}
                aria-selected={selected}
                aria-controls={`principle-panel-${i}`}
                aria-label={p.title}
                tabIndex={selected ? 0 : -1}
                onClick={() => { setActive(i); setKeyboardBrowsing(false) }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: `${NODES[i].x}%`, top: `${NODES[i].y}%` }}
              >
                <span className={`flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  selected
                    ? 'border-jarvis bg-jarvis text-bg scale-110 glow-jarvis'
                    : 'border-border bg-surface text-primary-light group-hover:border-jarvis group-hover:scale-105'
                }`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className={`absolute top-full mt-1.5 whitespace-nowrap font-mono text-xs bg-bg/80 px-1 ${selected ? 'text-jarvis' : 'text-muted'}`}>
                  {p.short}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        {/* Panels share one cell, so the height never jumps between principles */}
        <div className="grid">
          {principles.map((p, i) => (
            <div
              key={p.title}
              role="tabpanel"
              id={`principle-panel-${i}`}
              aria-labelledby={`principle-tab-${i}`}
              className={`[grid-area:1/1] glass hud-corners rounded-xl p-6 md:p-8 transition-all duration-500 ${
                i === active ? 'opacity-100 translate-x-0' : 'invisible opacity-0 translate-x-6'
              }`}
            >
              <div className="font-mono text-xs tracking-[0.25em] text-gold">PRINCIPLE 0{i + 1}</div>
              <h4 className="font-heading text-2xl md:text-3xl text-foreground mt-3 mb-4">{p.title}</h4>
              <p className="text-foreground/80 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-5">
          {!reduced && (
            <button
              type="button"
              onClick={() => setAutoPlay(v => !v)}
              aria-label={autoPlay ? 'Pause rotation' : 'Resume rotation'}
              className="flex shrink-0 w-10 h-10 md:w-8 md:h-8 items-center justify-center border border-jarvis/40 text-jarvis hover:bg-jarvis hover:text-bg transition-colors"
            >
              {autoPlay ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            </button>
          )}
          <div className="flex flex-1 gap-1.5" aria-hidden="true">
            {principles.map((p, i) => (
              <div key={p.title} className="h-1 flex-1 bg-border overflow-hidden">
                {i === active && (
                  <motion.div
                    key={`${active}-${running}`}
                    className="h-full bg-jarvis origin-left"
                    initial={{ scaleX: running ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: running ? STEP_SECONDS : 0, ease: 'linear' }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
