import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Shield, Zap, Code, Network, Bug, Radar, type LucideIcon } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionWebAccent } from '../ui/HeroDecorations'
import { JarvisAccent } from '../ui/JarvisHUD'
import { ProjectDossier, type Project } from '../ui/ProjectDossier'
import { Spotlight } from '../ui/Spotlight'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

const iconMap: Record<string, LucideIcon> = {
  shield: Shield,
  zap: Zap,
  code: Code,
  network: Network,
  bug: Bug,
  radar: Radar,
}

const colorMap: Record<number, string> = {
  0: 'from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40',
  1: 'from-gold/10 to-gold/5 border-gold/20 hover:border-gold/40',
  2: 'from-jarvis/10 to-jarvis/5 border-jarvis/20 hover:border-jarvis/40',
  3: 'from-primary/8 to-gold/5 border-primary/15 hover:border-gold/30',
  4: 'from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40',
  5: 'from-jarvis/10 to-jarvis/5 border-jarvis/20 hover:border-jarvis/40',
}

const iconColorMap: Record<number, string> = {
  0: 'text-primary bg-primary/15',
  1: 'text-gold bg-gold/15',
  2: 'text-jarvis bg-jarvis/15',
  3: 'text-gold bg-gold/15',
  4: 'text-primary bg-primary/15',
  5: 'text-jarvis bg-jarvis/15',
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="projects" className="relative overflow-hidden py-12 md:py-20">
      <JarvisAccent label="BUILD ARCHIVE" reactor />
      <SectionWebAccent position="top-right" opacity={0.05} />
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <Decode text="03 / Projects" />
          <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-4 leading-none">
            What I've actually
            <br />
            <span className="text-primary-light">built and shipped.</span>
          </Heading>
          <p className="text-muted max-w-xl mb-16">
            Each one started with a real problem. Proof of concept first, then rollout.
            Open a card for the full dossier.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 [perspective:900px]">
          {site.highlights.map((project, i) => {
            const Icon = iconMap[project.icon] ?? Shield

            return (
              <motion.button
                type="button"
                onClick={() => setOpen(project)}
                aria-haspopup="dialog"
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`hud-corners text-left flex flex-col relative overflow-hidden rounded-md border bg-gradient-to-br p-5 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-jarvis transition-all duration-300 ${colorMap[i] ?? colorMap[0]}`}
              >
                <Spotlight />
                {/* Web corner accent — top right of card */}
                <svg
                  viewBox="0 0 60 60"
                  className="absolute top-0 right-0 w-12 h-12 opacity-20 pointer-events-none"
                  aria-hidden="true"
                >
                  {[0,1,2,3].map(j => {
                    const a = (j * Math.PI) / 2 / 3
                    return <line key={j} x1="60" y1="0"
                      x2={(60 - 60*Math.cos(a)).toFixed(1)}
                      y2={(60*Math.sin(a)).toFixed(1)}
                      stroke="#CC1414" strokeWidth="1" />
                  })}
                  {[20, 40, 60].map(r => (
                    <path key={r}
                      d={`M 60 ${r} A ${r} ${r} 0 0 0 ${60-r} 0`}
                      fill="none" stroke="#CC1414" strokeWidth="0.8" />
                  ))}
                </svg>
                <div className="flex items-center gap-3 mb-4 pr-6">
                  <div className={`shrink-0 p-2 rounded-lg ${iconColorMap[i] ?? iconColorMap[0]}`}>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold leading-snug text-foreground">
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-0.5 rounded-full border border-border text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="font-mono text-xs text-jarvis tracking-widest uppercase mt-auto pt-4">
                  Open dossier →
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {open && <ProjectDossier project={open} onClose={close} />}
      </AnimatePresence>
    </section>
  )
}
