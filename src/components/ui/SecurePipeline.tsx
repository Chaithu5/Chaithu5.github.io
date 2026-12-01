import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, Bot, Cloud, Code2, Crosshair, FlaskConical, Package, Pause, Play, Siren, type LucideIcon } from 'lucide-react'
import { ToolLogo } from './ToolLogo'
import { site } from '../../data/site'

const { stages, tracks } = site.pipeline
const steps = [...stages, ...tracks]
const ICONS: Record<(typeof steps)[number]['id'], LucideIcon> = {
  code: Code2, build: Package, test: Crosshair, cloud: Cloud, respond: Siren, ai: Bot, lab: FlaskConical,
}
// Centre of each stage column, in percent of the line's width
const centre = (i: number) => ((i + 0.5) / stages.length) * 100

/** The toolkit as the journey of one change, a stage at a time */
export function SecurePipeline() {
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const onLine = active < stages.length
  const next = (active + 1) % steps.length

  // One commit walks the line while it is on screen; any choice by the visitor stops it
  const rootRef = useRef<HTMLDivElement>(null)
  const seen = useInView(rootRef, { amount: 0.5 })
  const [playing, setPlaying] = useState(!reduced)

  useEffect(() => {
    if (!playing || !seen) return
    if (active >= stages.length - 1) {
      setPlaying(false)
      return
    }
    const timer = setTimeout(() => setActive(active + 1), 2200)
    return () => clearTimeout(timer)
  }, [playing, seen, active])

  const pick = (i: number) => {
    setPlaying(false)
    setActive(i)
  }
  const toggleRun = () => {
    if (!playing && active >= stages.length - 1) setActive(0)
    setPlaying(p => !p)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const target = (active + step + steps.length) % steps.length
    pick(target)
    tabsRef.current[target]?.focus()
  }

  const tabProps = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => { tabsRef.current[i] = el },
    type: 'button' as const,
    role: 'tab',
    id: `pipeline-tab-${steps[i].id}`,
    'aria-selected': i === active,
    'aria-controls': `pipeline-panel-${steps[i].id}`,
    'aria-label': steps[i].label,
    tabIndex: i === active ? 0 : -1,
    onClick: () => pick(i),
  })

  return (
    <div ref={rootRef}>
      <div role="tablist" aria-label="Stages of a secure delivery pipeline" onKeyDown={onKeyDown}>
        <div role="presentation" className="relative">
          {/* Track, progress and a pulse of data heading to production */}
          <div aria-hidden="true" className="absolute top-6 md:top-7 h-0.5 bg-border"
            style={{ left: `${centre(0)}%`, right: `${100 - centre(stages.length - 1)}%` }}>
            <motion.div className="h-full bg-jarvis origin-left" initial={false}
              animate={{ scaleX: onLine ? active / (stages.length - 1) : 1, opacity: onLine ? 1 : 0.25 }}
              transition={{ duration: reduced ? 0 : 0.5 }} />
            {/* The commit being checked */}
            {onLine && (
              <motion.span className="absolute -top-[5px] -ml-1.5 w-3 h-3 rounded-full bg-primary-light shadow-[0_0_12px_4px_rgba(255,59,59,0.7)]"
                initial={false}
                animate={{ left: `${(active / (stages.length - 1)) * 100}%` }}
                transition={{ duration: reduced ? 0 : 0.5, ease: 'easeInOut' }} />
            )}
          </div>

          <div role="presentation" className="relative flex">
            {stages.map((stage, i) => {
              const Icon = ICONS[stage.id]
              const selected = i === active
              return (
                <button key={stage.id} {...tabProps(i)} className="group flex flex-1 flex-col items-center gap-2">
                  <span className={`relative flex w-12 h-12 md:w-14 md:h-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    selected
                      ? 'border-jarvis bg-jarvis text-bg scale-110 glow-jarvis'
                      : 'border-border bg-surface text-primary-light group-hover:border-jarvis group-hover:scale-105'
                  }`}>
                    {selected && !reduced && (
                      <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-jarvis animate-ping [animation-iteration-count:2]" />
                    )}
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className={`font-mono text-[11px] md:text-xs uppercase md:tracking-widest ${selected ? 'text-jarvis' : 'text-muted'}`}>
                    {stage.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div role="presentation" className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <span className="font-mono text-xs text-muted w-full text-center sm:w-auto">Side tracks</span>
          {tracks.map((track, i) => {
            const Icon = ICONS[track.id]
            const index = stages.length + i
            return (
              <button key={track.id} {...tabProps(index)}
                className={`flex items-center gap-2 min-h-[44px] rounded-full border px-4 font-mono text-xs uppercase tracking-widest transition-colors ${
                  index === active ? 'border-gold bg-gold text-bg' : 'border-border text-gold hover:border-gold'
                }`}>
                <Icon size={15} aria-hidden="true" />
                {track.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Each panel takes only the height it needs, so short stages leave no gap */}
      <div className="mt-8">
        {steps.map((step, i) => (
          <motion.div key={step.id} role="tabpanel" id={`pipeline-panel-${step.id}`} aria-labelledby={`pipeline-tab-${step.id}`}
            hidden={i !== active} initial={false}
            animate={i === active ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
            className={`glass hud-corners rounded-xl p-6 md:p-8 md:min-h-0 ${i < stages.length ? 'min-h-[29rem]' : ''}`}>
            <div className="font-mono text-xs tracking-[0.25em] text-gold">
              {i < stages.length ? `STAGE 0${i + 1} OF 0${stages.length}` : 'SIDE TRACK'}
            </div>
            <h3 className="font-heading text-2xl md:text-3xl text-foreground mt-3 mb-3">{step.title}</h3>
            <p className="text-foreground/80 leading-relaxed max-w-2xl mb-6">{step.body}</p>
            <ul className="flex flex-wrap gap-2.5">
              {step.tools.map(tool => (
                <li key={tool} className="flex items-center gap-2 rounded border border-border bg-bg/60 pl-2 pr-3.5 py-2 text-sm text-foreground">
                  <ToolLogo name={tool} />
                  {tool}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {reduced ? <span /> : (
          <button type="button" onClick={toggleRun}
            className="flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-widest text-gold hover:text-foreground transition-colors">
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {playing ? 'Pause run' : 'Run a commit'}
          </button>
        )}
        <button type="button" onClick={() => pick(next)}
          className="flex items-center gap-2 min-h-[44px] font-mono text-xs uppercase tracking-widest text-jarvis hover:text-foreground transition-colors">
          Next: {steps[next].label}
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
