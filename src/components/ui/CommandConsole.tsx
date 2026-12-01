import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence } from 'framer-motion'
import { Terminal } from 'lucide-react'
import { ProjectDossier, type Project } from './ProjectDossier'
import { site } from '../../data/site'

interface Command {
  group: string
  label: string
  run: () => void
}

const SECTIONS = [
  ['hero', 'Top'], ['about', 'About'], ['impact', 'Impact'], ['projects', 'Projects'],
  ['work', 'Work'], ['open-source', 'Open Source'], ['tools', 'Tools'], ['contact', 'Contact'],
] as const

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

const openLink = (href: string) => window.open(href, '_blank', 'noopener,noreferrer')

function Palette({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const matches = commands.filter(c =>
    `${c.group} ${c.label}`.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    inputRef.current?.focus()
    return () => {
      document.documentElement.style.overflow = overflow
      opener?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    document.getElementById(`command-${selected}`)?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  const choose = (command: Command) => {
    onClose()
    command.run()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    // The input is the only focus stop; arrows move through results
    if (e.key === 'Tab') e.preventDefault()
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      setSelected(i => (i + step + matches.length) % Math.max(matches.length, 1))
    }
    if (e.key === 'Enter' && matches[selected]) {
      e.preventDefault()
      choose(matches[selected])
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[14vh] bg-bg/85 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command console"
        className="hud-corners w-full max-w-xl border border-jarvis/40 bg-surface glow-jarvis"
        onClick={e => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 px-4 border-b border-jarvis/30">
          <span className="font-mono text-jarvis" aria-hidden="true">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(0) }}
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={matches[selected] ? `command-${selected}` : undefined}
            aria-label="Search commands"
            placeholder="Jump to a section or project"
            className="flex-1 bg-transparent py-4 font-mono text-base md:text-sm text-foreground placeholder:text-muted outline-none focus-visible:outline-none"
          />
          <button type="button" tabIndex={-1} onClick={onClose} className="font-mono text-xs text-muted border border-border px-1.5 py-0.5">
            ESC
          </button>
        </div>

        <ul id="command-list" role="listbox" className="max-h-[50vh] overflow-y-auto py-2">
          {matches.map((command, i) => (
            <li
              key={`${command.group}-${command.label}`}
              id={`command-${i}`}
              role="option"
              aria-selected={i === selected}
              onMouseMove={() => setSelected(i)}
              onClick={() => choose(command)}
            >
              <div
                className={`w-full flex items-center justify-between gap-4 px-4 py-2 text-left text-sm ${i === selected ? 'bg-jarvis/15 text-foreground' : 'text-muted'}`}
              >
                <span>{command.label}</span>
                <span className="font-mono text-xs tracking-widest uppercase text-jarvis">{command.group}</span>
              </div>
            </li>
          ))}
          {matches.length === 0 && <li className="px-4 py-3 font-mono text-sm text-muted">No matching command.</li>}
        </ul>
      </div>
    </div>,
    document.body,
  )
}

/** Keyboard-driven navigator, opened with Cmd/Ctrl+K or the floating button */
export function CommandConsole() {
  const [open, setOpen] = useState(false)
  const [project, setProject] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(false), [])
  const closeProject = useCallback(() => setProject(null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        // Never stack the console on top of another dialog
        if (document.querySelector('[role="dialog"]:not([aria-label="Command console"])')) return
        setOpen(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const commands: Command[] = [
    ...SECTIONS.map(([id, label]) => ({
      group: 'Section',
      label,
      // Waits a frame so the scroll lock is released first, and moves focus off the opener
      run: () => requestAnimationFrame(() => {
        document.getElementById('main')?.focus({ preventScroll: true })
        document.getElementById(id)?.scrollIntoView()
      }),
    })),
    ...site.highlights.map(item => ({ group: 'Project', label: item.title, run: () => setProject(item) })),
    ...(site.links.resume ? [{ group: 'Link', label: 'Resume', run: () => openLink(site.links.resume) }] : []),
    { group: 'Link', label: 'GitHub', run: () => openLink(site.links.github) },
    { group: 'Link', label: 'LinkedIn', run: () => openLink(site.links.linkedin) },
    { group: 'Link', label: 'Instagram', run: () => openLink(site.links.instagram) },
    { group: 'Link', label: 'Email', run: () => openLink(site.links.email) },
  ]

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Open command console"
        className="fixed bottom-3 right-3 z-40 flex items-center justify-center gap-2 min-w-10 min-h-10 md:min-h-0 px-3 py-2 border border-jarvis/40 bg-bg/90 font-mono text-xs text-jarvis hover:bg-jarvis hover:text-bg transition-colors"
      >
        <Terminal size={14} aria-hidden="true" />
        <span className="hidden md:inline">{shortcut}</span>
      </button>

      {open && <Palette commands={commands} onClose={close} />}
      <AnimatePresence>
        {project && <ProjectDossier project={project} onClose={closeProject} />}
      </AnimatePresence>
    </>
  )
}
