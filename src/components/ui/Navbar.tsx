import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import { SpiderSymbol } from './HeroDecorations'
import { site } from '../../data/site'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Work', href: '#work' },
  { label: 'Code', href: '#open-source' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'GitHub', href: site.links.github, Icon: Github },
  { label: 'LinkedIn', href: site.links.linkedin, Icon: Linkedin },
]

const linkClass = 'text-xs md:text-sm text-muted hover:text-foreground aria-[current=true]:text-foreground transition-colors relative group whitespace-nowrap py-3 md:py-2'
const underlineClass = 'absolute bottom-1 left-0 w-0 h-px bg-primary-light group-hover:w-full group-aria-[current=true]:w-full transition-all duration-300'

// The section crossing the upper-middle of the screen counts as current
function useCurrentSection() {
  const [current, setCurrent] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id) }),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('main > section').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return current
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const current = useCurrentSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong py-1.5 md:py-3' : 'py-2 md:py-5'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-3 md:px-6 flex items-center justify-between">
        <a href="#hero" aria-label="Back to top" className="flex max-[359px]:hidden items-center gap-2 group shrink-0 py-2.5 md:py-1">
          <SpiderSymbol className="w-5 h-5 text-primary group-hover:text-gold transition-colors" />
          <span className="hidden sm:inline font-mono text-sm text-muted group-hover:text-foreground transition-colors">
            {site.name.toLowerCase()}<span className="text-primary-light">@sec</span>
            <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-pulse align-middle" />
          </span>
        </a>

        <div className="flex flex-1 md:flex-none items-center justify-between md:justify-start gap-1.5 ml-2 sm:ml-8 md:ml-0 md:gap-7 max-[359px]:ml-0">
          {navItems.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className={linkClass}
              aria-current={current === item.href.slice(1) ? 'true' : undefined}
            >
              {item.label}
              <span className={underlineClass} />
            </motion.a>
          ))}
          {site.links.resume ? (
            <a href={site.links.resume} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Resume
              <span className={underlineClass} />
            </a>
          ) : (
            <span className="group relative text-xs md:text-sm text-muted underline decoration-dotted underline-offset-4 whitespace-nowrap py-3 md:py-2" tabIndex={0}>
              Resume
              <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 font-mono text-xs tracking-widest uppercase text-jarvis bg-bg border border-jarvis/30 px-2 py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
                Coming soon
              </span>
            </span>
          )}

          <div className="flex items-center gap-1.5 md:gap-2">
            {socials.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center justify-center gap-1.5 text-sm w-8 h-10 md:w-auto md:h-auto md:p-1.5 md:px-3 rounded border border-primary text-primary-light hover:bg-primary hover:text-white transition-all duration-200 whitespace-nowrap"
              >
                <Icon size={14} aria-hidden="true" />
                <span className="hidden md:inline">{label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </nav>
    </motion.header>
  )
}
