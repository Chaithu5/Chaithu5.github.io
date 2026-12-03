import { useEffect, useState } from 'react'

const SRC = '/intro-spider.mp4'
const POSTER = '/intro-spider-poster.jpg'
const MAX_MS = 3200

/** A short video plays on every load on phones, then fades to reveal the site. Skippable by
 * click/tap/key, off under reduced motion, and skipped entirely on tablet/laptop/desktop. */
export function IntroSplash() {
  // Computed synchronously on the first render (not in an effect, which only runs after the
  // browser's first paint) so the overlay is already up before the page underneath can show.
  const [visible, setVisible] = useState(
    () => window.matchMedia('(max-width: 767px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    const skip = () => setLeaving(true)
    // Any key skips, not just a clicked/focused element — the overlay itself isn't focusable
    document.addEventListener('keydown', skip)
    // Safety net in case autoplay, the video source, or the 'ended' event never fires
    const timer = window.setTimeout(skip, MAX_MS)
    return () => {
      document.removeEventListener('keydown', skip)
      window.clearTimeout(timer)
    }
  }, [visible])

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => {
      setVisible(false)
      document.body.style.overflow = ''
    }, 500)
    return () => window.clearTimeout(timer)
  }, [leaving])

  if (!visible) return null

  return (
    <div
      role="presentation"
      onClick={() => setLeaving(true)}
      className={`fixed inset-0 z-[100] bg-bg flex items-center justify-center cursor-pointer transition-opacity duration-500 ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={POSTER}
        onEnded={() => setLeaving(true)}
        onError={() => setLeaving(true)}
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src={SRC} type="video/mp4" />
      </video>
    </div>
  )
}
