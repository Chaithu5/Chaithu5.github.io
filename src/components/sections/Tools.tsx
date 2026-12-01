import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutGrid, Workflow } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { JarvisAccent } from '../ui/JarvisHUD'
import { SecurePipeline } from '../ui/SecurePipeline'
import { ToolLogo } from '../ui/ToolLogo'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

const STRIP_COLORS = ['text-primary-light', 'text-jarvis', 'text-gold', 'text-emerald-400', 'text-jarvis-light', 'text-gold-light']
const categories = [...site.pipeline.stages, ...site.pipeline.tracks].map((step, i) => ({
  id: step.id,
  label: step.label,
  color: STRIP_COLORS[i % STRIP_COLORS.length],
}))

export function Tools() {
  const [showAll, setShowAll] = useState(false)
  const ViewIcon = showAll ? Workflow : LayoutGrid

  return (
    <section id="tools" className="relative overflow-hidden py-12 md:py-20 bg-surface/30">
      <JarvisAccent label="ARSENAL SYNCED" />
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <Decode text="06 / Skills & Tools" />
          <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-4 leading-none">
            Technologies
            <br />
            <span className="text-primary-light">I've worked with.</span>
          </Heading>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <p className="text-muted max-w-xl">
              Follow one change from commit to production and see what I reach for at each step,
              from engineering work to personal lab research.
            </p>
            <button type="button" onClick={() => setShowAll(v => !v)} aria-pressed={showAll}
              className="flex items-center gap-2 min-h-[44px] border border-jarvis/40 px-4 font-mono text-xs uppercase tracking-widest text-jarvis hover:bg-jarvis hover:text-bg transition-colors">
              <ViewIcon size={14} aria-hidden="true" />
              {showAll ? 'Show pipeline' : 'View all tools'}
            </button>
          </div>
        </AnimatedSection>

        {!showAll ? <SecurePipeline /> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {site.toolkit.map((group, i) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass hud-corners rounded-xl p-5 last:md:col-span-2 last:lg:col-span-3"
            >
              <h3 className={`font-mono text-xs uppercase tracking-widest mb-4 ${group.color}`}>
                {group.domain}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.tools.map(tool => (
                  <li key={tool} className="flex items-center gap-2 rounded border border-border bg-bg/60 pl-1.5 pr-3 py-1.5 text-sm text-foreground">
                    <ToolLogo name={tool} />
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        )}

        {/* Rolling category strip: two identical halves make the loop seamless */}
        <AnimatedSection delay={0.3} className="mt-8">
          <div className="group overflow-clip [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
            <div className="flex w-max animate-roll group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-auto">
              {[0, 1, 2, 3].map(copy => (
                <ul
                  key={copy}
                  aria-hidden={copy > 0}
                  className={`flex gap-3 pr-3 py-1 motion-reduce:flex-wrap ${copy > 0 ? 'motion-reduce:hidden' : ''}`}
                >
                  {categories.map(category => (
                    <li
                      key={category.id}
                      className={`font-mono text-xs whitespace-nowrap px-2.5 py-1 rounded-full border border-border ${category.color}`}
                    >
                      {category.label}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
