import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionWebAccent } from '../ui/HeroDecorations'
import { JarvisAccent } from '../ui/JarvisHUD'
import { DefenseReactor } from '../ui/DefenseReactor'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-12 md:py-20 max-w-6xl mx-auto px-6">
      <JarvisAccent label="PROFILE LOADED" reactor />
      <SectionWebAccent position="top-right" opacity={0.05} />
      <AnimatedSection>
        <Decode text="01 / About" />
        <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-8 leading-none">
          Defender by role,<br />
          <span className="text-primary-light">attacker by curiosity.</span>
        </Heading>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <AnimatedSection delay={0.1}>
          <div className="space-y-5 text-muted leading-relaxed">
            <p className="text-lg text-foreground/90 [text-wrap:pretty]">
              I work across cloud, application and operational security: finding risk, fixing it and
              making sure it stays fixed. Good security is invisible to users and enabling for
              engineers, not a blocker that shows up at the end of a sprint.
            </p>
            <p className="[text-wrap:pretty]">
              When I'm not chasing down a stubborn misconfiguration, I'm hunting bugs on HackerOne
              or reading about AI × security intersections.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-4 font-normal">Education</h3>
          <ol className="space-y-4">
            {site.education.map((edu, i) => (
              <motion.li
                key={edu.school}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i + 0.3 }}
                className="glass hud-corners rounded-xl p-5 flex items-start gap-4 group hover:border-primary/40 transition-colors duration-300"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-widest text-gold">{edu.period}</div>
                  <h3 className="font-heading text-lg text-foreground leading-snug mt-1">{edu.school}</h3>
                  <div className="text-sm text-jarvis mt-0.5">{edu.program}</div>
                </div>
              </motion.li>
            ))}
          </ol>
        </AnimatedSection>
      </div>

      {/* Philosophy */}
      <AnimatedSection delay={0.2} className="mt-20">
        <h3 className="font-mono text-xs text-muted uppercase tracking-widest mb-8 font-normal">
          How I approach security
        </h3>
        <DefenseReactor />
      </AnimatedSection>
      <SectionWebAccent position="bottom-left" opacity={0.04} />
    </section>
  )
}
