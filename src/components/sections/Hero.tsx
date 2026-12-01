import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { IntroVoice } from '../ui/IntroVoice'
import { HeroCharacter } from '../ui/HeroCharacter'
import { JarvisHUD } from '../ui/JarvisHUD'
import { HeroDecorations } from '../ui/HeroDecorations'
import { site } from '../../data/site'

const typingStrings = [
  "build security programs.",
  "ship exploitability-first triage.",
  "automate repetitive security work.",
  "break things before attackers do.",
]

function TypingText() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const target = typingStrings[currentIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setCurrentIdx(i => (i + 1) % typingStrings.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, currentIdx])

  return (
    <span className="text-gradient-red font-heading">
      {reduced ? typingStrings[0] : displayed}
      <span className="inline-block w-0.5 h-8 md:h-10 bg-primary ml-1 align-middle animate-pulse motion-reduce:hidden" />
    </span>
  )
}

export function Hero() {
  const [speaking, setSpeaking] = useState(false)
  const [alert, setAlert] = useState(false)
  const [sensing, setSensing] = useState(false)

  useEffect(() => {
    if (!sensing) return
    const timer = setTimeout(() => setSensing(false), 1400)
    return () => clearTimeout(timer)
  }, [sensing])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      {/* Hex-grid HUD overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpolygon points='28,2 54,16 54,44 28,58 2,44 2,16' fill='none' stroke='%2300C8FF' stroke-width='0.6'/%3E%3C/svg%3E")`,
          backgroundSize: '56px 100px',
        }}
      />
      <HeroDecorations />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-gold/6 rounded-full blur-3xl pointer-events-none" />

      {/* Content — two-column split */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6">
        <div className="hero-layout flex flex-col-reverse lg:flex-row items-center justify-center gap-8 md:gap-8 lg:gap-16 min-h-screen pt-20 pb-16 md:py-24">

          {/* LEFT: Text content — left-aligned */}
          <div className="w-full lg:w-auto flex-1 text-left">
            <div className="flex flex-wrap items-center gap-3 mb-5 md:mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-jarvis/30 bg-jarvis/5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-jarvis animate-pulse" />
                <span className="font-mono text-xs text-jarvis">
                  {site.role}
                </span>
              </motion.div>
              <IntroVoice playing={speaking} onPlayingChange={setSpeaking} />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-none mb-4 md:mb-6"
            >
              <span className="text-foreground">Hey, I'm </span>
              <span className="text-gradient-red">{site.fullName.split(' ')[0]}</span>
              <span className="text-foreground">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-xl md:text-2xl lg:text-[1.375rem] xl:text-3xl font-heading font-semibold text-muted mb-4 min-h-[4rem] sm:min-h-[2.5rem]"
            >
              <span className="sr-only">I {typingStrings.join(' I ')}</span>
              <span aria-hidden="true">I <TypingText /></span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-muted text-base md:text-lg max-w-lg leading-relaxed mb-6 md:mb-10"
            >
              {site.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onMouseEnter={() => setAlert(true)}
                onMouseLeave={() => setAlert(false)}
                onFocus={() => setAlert(true)}
                onBlur={() => setAlert(false)}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-light text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                See my work
              </a>
              <a
                href={site.links.email}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-muted hover:text-jarvis transition-colors"
              >
                <Mail size={18} />
                Get in touch
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Spider-Man character — takes up right column */}
          <div className="hero-visual relative flex-shrink-0 flex justify-center items-center lg:w-[440px] py-5 md:py-12">
            <JarvisHUD speaking={speaking} sensing={sensing} />
            <HeroCharacter alert={alert} sensing={sensing} onSense={() => setSensing(true)} />
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          aria-label="Scroll to About"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="block p-2 text-muted/50 hover:text-muted transition-colors"
        >
          <ArrowDown size={20} aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  )
}
