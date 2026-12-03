import { useEffect, useState } from 'react'

// The mobile clip's aspect is close enough to a phone screen that a cover fit only trims a
// thin, even sliver off one axis. The desktop clip (~1.97:1) is noticeably wider than any
// 13"-17" laptop screen (1.5:1-1.78:1), so cover would crop hard into the sides on every one of
// them; it gets shown in full (contain) over a blurred, scaled-up copy of itself instead, so
// there's never a flat black bar without ever cropping the real frame.
// maxMs is a safety net (in case autoplay/onEnded never fires), sized just past each clip's own length.
const SOURCES = {
  mobile: { src: '/intro-spider.mp4', poster: '/intro-spider-poster.jpg', fit: 'object-cover', blurBackdrop: false, maxMs: 3200 },
  desktop: { src: '/intro-spider-desktop.mp4', poster: '/intro-spider-desktop-poster.jpg', fit: 'object-contain', blurBackdrop: true, maxMs: 4000 },
}

/** A short video plays on every load, then fades to reveal the site. Skippable by click/tap/key, and off entirely under reduced motion. */
export function IntroSplash() {
  // Computed synchronously on the first render (not in an effect, which only runs after the
  // browser's first paint) so the overlay is already up before the page underneath can show.
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [leaving, setLeaving] = useState(false)
  // The desktop clip is landscape-framed, so it only fits a viewport that's actually wider than tall
  // (a portrait tablet at the same width stays on the mobile clip, or it'd over-crop).
  const [variant] = useState(() =>
    window.matchMedia('(min-width: 768px) and (orientation: landscape)').matches ? SOURCES.desktop : SOURCES.mobile,
  )

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    const skip = () => setLeaving(true)
    // Any key skips, not just a clicked/focused element — the overlay itself isn't focusable
    document.addEventListener('keydown', skip)
    const timer = window.setTimeout(skip, variant.maxMs)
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
      {variant.blurBackdrop && (
        // A second live video decoding the same clip was dropping frames on both (measured via
        // getVideoPlaybackQuality) — the blur hides any detail anyway, so a still poster behind
        // it looks identical without doubling decode cost.
        <img
          src={variant.poster}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-3xl brightness-50"
          aria-hidden="true"
        />
      )}
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={variant.poster}
        onEnded={() => setLeaving(true)}
        onError={() => setLeaving(true)}
        className={`relative w-full h-full ${variant.fit}`}
        aria-hidden="true"
      >
        <source src={variant.src} type="video/mp4" />
      </video>
    </div>
  )
}
