import { useEffect, useRef, useState } from 'react'

const MAX_MS = 3200

type Variant = { src: string; poster: string; fit: 'cover' | 'contain' }
// Phones: a vertical clip fills the screen. Everything wider: a 4:3 clip sits centred, its
// surrounding space filled with a blurred wash of its own frame so it melts into the dark page.
const MOBILE: Variant = { src: '/intro-spider.mp4', poster: '/intro-spider-poster.jpg', fit: 'cover' }
const DESKTOP: Variant = { src: '/intro-spider-desktop.mp4', poster: '/intro-spider-desktop-poster.jpg', fit: 'contain' }

// Frame 0 shows as the poster the instant the page loads; we wait two frames for the page's mount
// burst (particles, animations) to settle before playing, so the opening frames never drop. Guarded
// so the two insurance paths can't start it twice.
function startPlayback(v: HTMLVideoElement, wash?: HTMLVideoElement | null) {
  if (v.dataset.started) return
  v.dataset.started = '1'
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      v.play().catch(() => {})
      wash?.play().catch(() => {})
    }),
  )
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
  const washRef = useRef<HTMLVideoElement>(null)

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
    if (v && v.readyState >= 3) startPlayback(v, washRef.current)
    const timer = window.setTimeout(
      () => videoRef.current && startPlayback(videoRef.current, washRef.current),
      400,
    )
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible || !variant) return null

  return (
    <div
      role="presentation"
      onClick={() => setLeaving(true)}
      style={{ background: 'radial-gradient(circle at 50% 42%, rgb(11 17 34), rgb(5 7 15))' }}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer transition-opacity duration-500 ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {variant.fit === 'contain' && (
        <>
          {/* The bars sit at the left and right edges, so the blue has to live there: the site's
              deep navy beside the clip, easing out to the page's own near-black at the extremes */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgb(5 7 15) 0%, rgb(18 30 64) 7%, rgb(32 48 92) 22%, rgb(32 48 92) 78%, rgb(18 30 64) 93%, rgb(5 7 15) 100%)',
            }}
          />
          {/* The clip itself, blurred and drained of colour, added as light only — the blue stays
              the site's, but its brightness moves with the video instead of sitting still */}
          <video
            ref={washRef}
            muted
            playsInline
            preload="auto"
            poster={variant.poster}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-125"
            style={{ filter: 'grayscale(1) blur(72px)', mixBlendMode: 'screen', opacity: 0.28 }}
          >
            <source src={variant.src} type="video/mp4" />
          </video>
          {/* A breath of the jarvis cyan — the blue actually visible on the page */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 85% 55% at 50% 48%, rgb(0 200 255 / 0.13), transparent 72%)' }}
          />
        </>
      )}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        poster={variant.poster}
        // Hold on the poster until the whole clip is decode-ready, then play — so the first frames
        // never drop. Fallback plays anyway if the browser is slow to fire canplaythrough.
        onCanPlayThrough={() => videoRef.current && startPlayback(videoRef.current, washRef.current)}
        onEnded={() => setLeaving(true)}
        onError={() => setLeaving(true)}
        className={`relative w-full h-full ${variant.fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        aria-hidden="true"
      >
        <source src={variant.src} type="video/mp4" />
      </video>
    </div>
  )
}
