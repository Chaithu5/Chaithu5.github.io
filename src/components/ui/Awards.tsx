import { useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Users, X } from 'lucide-react'
import { useDialog } from './useDialog'
import { site } from '../../data/site'

type AwardEntry = (typeof site.awards)[number]

function CertificateViewer({ award, onClose }: { award: AwardEntry; onClose: () => void }) {
  const closeRef = useDialog(onClose)

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-bg/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="award-title"
        className="hud-corners w-full max-w-3xl border border-gold/40 bg-surface p-5 md:p-6 glow-gold"
        initial={{ scale: 0.85 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 id="award-title" className="font-heading text-xl md:text-2xl text-foreground">{award.title}</h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="shrink-0 p-2 border border-gold/40 text-gold hover:bg-gold hover:text-bg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {award.image ? (
          <img src={award.image} alt={`${award.title} certificate`} className="w-full max-h-[70vh] object-contain" />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 aspect-[4/3] max-h-[60vh] w-full border border-dashed border-gold/40 text-muted">
            <Award size={40} className="text-gold" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-widest">Certificate coming soon</p>
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body,
  )
}

export function Awards() {
  const [open, setOpen] = useState<AwardEntry | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <div className="border-t border-border pt-4">
      <p className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Awards</p>
      <div className="space-y-2">
        {site.awards.map(award => {
          const Icon = award.kind === 'team' ? Users : Award
          return (
            <button
              key={award.title}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(award)}
              className="w-full flex items-center gap-3 border border-gold/25 bg-gold/5 px-3 py-3 md:py-2 text-left hover:border-gold hover:bg-gold/15 transition-colors"
            >
              <Icon size={16} className="shrink-0 text-gold" aria-hidden="true" />
              <span className="flex-1 text-sm text-foreground">{award.title}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-gold">{award.image ? 'View' : 'Soon'}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {open && <CertificateViewer award={open} onClose={close} />}
      </AnimatePresence>
    </div>
  )
}
