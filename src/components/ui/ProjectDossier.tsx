import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useDialog } from './useDialog'
import { site } from '../../data/site'

export type Project = (typeof site.highlights)[number]

export function ProjectDossier({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useDialog(onClose)

  const blocks = [
    { label: 'Problem', text: project.problem, color: 'text-primary-light' },
    { label: 'Action', text: project.action, color: 'text-jarvis' },
    { label: 'Result', text: project.result, color: 'text-emerald-400' },
  ]

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-bg/85 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dossier-title"
        className="hud-corners w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-jarvis/40 bg-surface/95 p-6 md:p-8 glow-jarvis"
        initial={{ scaleY: 0.02, scaleX: 0.6 }}
        animate={{ scaleY: 1, scaleX: 1 }}
        exit={{ scaleY: 0.02, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3 id="dossier-title" className="font-heading text-2xl md:text-3xl text-foreground">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="shrink-0 p-2 border border-jarvis/40 text-jarvis hover:bg-jarvis hover:text-bg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-jarvis"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5">
          {blocks.map((block, i) => (
            <motion.div
              key={block.label}
              className="border-l-2 border-jarvis/30 pl-4"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.12 }}
            >
              <span className={`font-mono text-xs uppercase tracking-widest ${block.color}`}>{block.label}</span>
              <p className="text-foreground/90 mt-1 leading-relaxed">{block.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-7 pt-5 border-t border-jarvis/20">
          {project.tags.map(tag => (
            <span key={tag} className="font-mono text-xs px-2 py-0.5 border border-jarvis/30 text-jarvis">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
