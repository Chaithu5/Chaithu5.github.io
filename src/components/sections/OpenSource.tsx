import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Globe, Radar, type LucideIcon } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionWebAccent } from '../ui/HeroDecorations'
import { JarvisAccent } from '../ui/JarvisHUD'
import { Spotlight } from '../ui/Spotlight'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

const repoIcons: LucideIcon[] = [Radar, Globe]

export function OpenSource() {
  return (
    <section id="open-source" className="relative overflow-hidden py-12 md:py-20 max-w-6xl mx-auto px-6">
      <JarvisAccent label="SOURCE VERIFIED" />
      <AnimatedSection>
        <Decode text="05 / Open Source & Certifications" />
        <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-4 leading-none">
          Built
          <br />
          <span className="text-primary-light">in the open.</span>
        </Heading>
        <p className="text-muted max-w-xl mb-12">
          Code you can read for yourself, and the certifications behind the work.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-5 mb-16 [perspective:900px]">
        {site.openSource.map((repo, i) => {
          const Icon = repoIcons[i] ?? Globe
          return (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative overflow-hidden glass hud-corners rounded-2xl p-6 md:p-8 flex flex-col group hover:border-primary/30 transition-colors duration-300"
            >
              <Spotlight />
              <div className="flex items-center justify-between mb-5">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-jarvis">
                  View code
                  <ArrowUpRight size={14} aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-2 break-words">
                {repo.name}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-5 flex-1">{repo.summary}</p>

              <ul className="flex flex-wrap gap-1.5">
                {repo.tags.map(tag => (
                  <li key={tag} className="font-mono text-xs px-2 py-0.5 rounded-full border border-border text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.a>
          )
        })}
      </div>

      <AnimatedSection delay={0.2}>
        <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-5 font-normal">
          Certifications
        </h3>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {site.certifications.map(cert => (
            <li key={cert} className="glass hud-corners rounded-xl px-5 py-4 flex items-center gap-3">
              <Award size={20} aria-hidden="true" className="shrink-0 text-gold" />
              <span className="text-sm font-medium text-foreground">{cert}</span>
            </li>
          ))}
        </ul>
      </AnimatedSection>
      <SectionWebAccent position="bottom-right" opacity={0.05} />
    </section>
  )
}
