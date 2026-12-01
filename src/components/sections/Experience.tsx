import { Building2, ChevronRight } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { SectionWebAccent } from '../ui/HeroDecorations'
import { JarvisAccent } from '../ui/JarvisHUD'
import { Awards } from '../ui/Awards'
import { MissionLog } from '../ui/MissionLog'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

export function Experience() {
  return (
    <section id="work" className="relative overflow-clip py-12 md:py-20 bg-surface/30">
      <JarvisAccent label="MISSION LOG" />
      <SectionWebAccent position="top-left" opacity={0.05} />
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <Decode text="04 / Experience" />
          <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-12 md:mb-16 leading-none">
            Building security
            <br />
            <span className="text-primary-light">that lasts.</span>
          </Heading>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-strong rounded-2xl p-6 md:p-8 grid md:grid-cols-5 gap-6">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-primary/15">
                  <Building2 size={20} className="text-primary" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-foreground">{site.experience.company}</div>
                  <div className="text-xs text-muted">{site.experience.team}</div>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                <div className="font-mono text-sm text-jarvis">{site.experience.title}</div>
                <div className="text-xs text-muted">{site.experience.dates}</div>
                <div className="text-xs text-muted">{site.experience.note}</div>
              </div>

              <Awards />
            </div>

            <div className="md:col-span-3 md:self-center space-y-4">
              {site.experience.bullets.map((b, i) => (
                <div key={i} className="flex gap-2 text-sm md:text-[15px] text-muted leading-relaxed">
                  <ChevronRight size={14} className="text-primary mt-1 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      <MissionLog />
    </section>
  )
}
