import { MotionConfig } from 'framer-motion'
import { IntroSplash } from './components/ui/IntroSplash'
import { ParticleCanvas } from './components/ui/ParticleCanvas'
import { SpiderThread } from './components/ui/SpiderThread'
import { Navbar } from './components/ui/Navbar'
import { CommandConsole } from './components/ui/CommandConsole'
import { SpiderCursor } from './components/ui/SpiderCursor'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Impact } from './components/sections/Impact'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { OpenSource } from './components/sections/OpenSource'
import { Tools } from './components/sections/Tools'
import { Contact } from './components/sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg">
        <IntroSplash />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-bg focus:border focus:border-jarvis focus:px-4 focus:py-2 focus:text-jarvis focus:font-mono focus:text-sm"
        >
          Skip to content
        </a>
        <ParticleCanvas />
        <SpiderCursor />
        <Navbar />
        <SpiderThread />
        <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
          <Hero />
          <About />
          <Impact />
          <Projects />
          <Experience />
          <OpenSource />
          <Tools />
          <Contact />
        </main>
        <CommandConsole />
      </div>
    </MotionConfig>
  )
}
