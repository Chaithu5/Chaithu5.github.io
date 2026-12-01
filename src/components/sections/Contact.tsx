import { motion } from 'framer-motion'
import { Github, Instagram, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { JarvisAccent } from '../ui/JarvisHUD'
import { Spotlight } from '../ui/Spotlight'
import { Decode, Heading } from '../ui/SectionTitle'
import { site } from '../../data/site'

const channels = [
  { label: 'Email', href: site.links.email, Icon: Mail },
  { label: 'GitHub', href: site.links.github, Icon: Github },
  { label: 'LinkedIn', href: site.links.linkedin, Icon: Linkedin },
  { label: 'Instagram', href: site.links.instagram, Icon: Instagram },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-12 md:py-20 max-w-6xl mx-auto px-6">
      <JarvisAccent label="COMMS OPEN" reactor />
      <AnimatedSection>
        <Decode text="07 / Contact" />
        <Heading className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-3 mb-12 leading-none">
          Let's <span className="text-primary-light">talk.</span>
        </Heading>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:mt-12 [perspective:900px]">
          {channels.map(({ label, href, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              className="relative overflow-hidden flex items-center gap-4 glass hud-corners rounded-xl px-5 py-5 hover:border-primary/40 transition-colors duration-200 group"
            >
              <Spotlight />
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{label}</div>
              </div>
              <ArrowUpRight size={14} className="shrink-0 text-muted/0 group-hover:text-muted transition-colors" />
            </motion.a>
          ))}
        </div>
      </AnimatedSection>

      {/* Footer */}
      <AnimatedSection delay={0.3}>
        <div className="border-t border-border mt-12 md:mt-16 pt-8 pb-10 md:pb-0 flex justify-center md:justify-start">
          <span className="font-mono text-xs text-muted">
            {site.fullName} · {site.role}
          </span>
        </div>
      </AnimatedSection>
    </section>
  )
}
