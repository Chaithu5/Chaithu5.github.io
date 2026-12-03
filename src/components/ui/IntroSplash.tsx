import { useEffect, useRef, useState } from 'react'

const MAX_MS = 3200

type Variant = { src: string; poster: string; position: string }
// Both clips fill the screen. The wide one is framed at 30% rather than centred because the figure
// sits between 11% and 79% of its height — that keeps him whole while the edges crop away.
const MOBILE: Variant = { src: '/intro-spider.mp4', poster: '/intro-spider-poster.jpg', position: '50% 50%' }
const DESKTOP: Variant = { src: '/intro-spider-desktop.mp4', poster: '/intro-spider-desktop-poster.jpg', position: '50% 34%' }

// Frame 0 shows as the poster the instant the page loads; we wait two frames for the page's mount
// burst (particles, animations) to settle before playing, so the opening frames never drop.
function startPlayback(v: HTMLVideoElement) {
  if (v.dataset.started) return
  v.dataset.started = '1'
  requestAnimationFrame(() => requestAnimationFrame(() => v.play().catch(() => {})))
}

/** A short video plays on every load, then fades to reveal the site. Skippable by click/tap/key,
 * off under reduced motion. Phones get the vertical clip; tablet/laptop/desktop get the wide one. */
export function IntroSplash() {
  // Chosen synchronously on the first render (not in an effect, which only runs after the browser's
  // first paint) so the overlay is already up, with the right clip, before the page can show.
  const [variant] = useState<Variant | null>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? null
      : window.matchMedia('(max-width: 767px)').matches
        ? MOBILE
        : DESKTOP,
  )
  const [visible, setVisible] = useState(() => variant !== null)
  const [leaving, setLeaving] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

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

  // Insurance: if canplaythrough already fired before mount or is slow, start anyway
  useEffect(() => {
    if (!visible) return
    const v = videoRef.current
    if (v && v.readyState >= 3) startPlayback(v)
    const timer = window.setTimeout(() => videoRef.current && startPlayback(videoRef.current), 400)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible || !variant) return null

  return (
    <div
      role="presentation"
      onClick={() => setLeaving(true)}
      className={`fixed inset-0 z-[100] bg-bg overflow-hidden cursor-pointer transition-opacity duration-500 ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        poster={variant.poster}
        onCanPlayThrough={() => videoRef.current && startPlayback(videoRef.current)}
        onEnded={() => setLeaving(true)}
        onError={() => setLeaving(true)}
        className="w-full h-full object-cover"
        style={{ objectPosition: variant.position }}
        aria-hidden="true"
      >
        <source src={variant.src} type="video/mp4" />
      </video>
    </div>
  )
}
