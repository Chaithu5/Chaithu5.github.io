import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Square, Volume2 } from 'lucide-react'

// Must match the words in public/intro.m4a
const CAPTION = "Hi, I'm Chaitanya. Security engineer by day. Also by night, because alerts don't sleep. Scroll down, it gets better."

export function IntroVoice({ playing, onPlayingChange }: {
  playing: boolean
  onPlayingChange: (playing: boolean) => void
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    return () => audio?.pause()
  }, [])

  // Only ever starts from a click, so visitors are never surprised by sound
  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      return
    }
    setFailed(false)
    // A failed element stays broken until it fetches the file again
    if (audio.error) audio.load()
    audio.currentTime = 0
    audio.play().catch(() => setFailed(true))
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        className="relative inline-flex items-center gap-2 px-3 py-2.5 md:py-1 rounded-full border border-gold/50 bg-gold/10 font-mono text-xs text-gold hover:bg-gold hover:text-bg transition-colors"
      >
        {playing ? <Square size={12} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
        {playing ? 'Stop intro' : 'Hear my intro'}
        {!playing && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-gold animate-ping motion-reduce:hidden" aria-hidden="true" />
        )}
      </button>

      <audio
        ref={audioRef}
        src="/intro.m4a"
        preload="none"
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onEnded={() => onPlayingChange(false)}
        onError={() => setFailed(true)}
      />

      {/* Subtitle bar lives on the body so it stays visible while scrolling */}
      {createPortal(
        <p
          aria-live="polite"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 w-max max-w-[min(90vw,36rem)] text-center font-mono text-sm leading-relaxed text-foreground pointer-events-none empty:hidden bg-bg/95 border border-jarvis/40 px-4 py-3"
        >
          {playing ? CAPTION : failed ? 'The intro could not play in this browser.' : null}
        </p>,
        document.body,
      )}
    </>
  )
}
