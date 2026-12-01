import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import profilePhoto from '../../assets/profile-mask.webp'

const CSS = `
@keyframes spFloat {
  0%,100% { transform:translateY(0); }
  50%     { transform:translateY(-10px); }
}
@keyframes spGlitch {
  0%,74%,79%,88%,90%,100% { transform:translate(0,0); filter:none; }
  75% { transform:translate(-6px,0);  filter:drop-shadow( 8px 0 0 rgba(204,20,20,0.9)); }
  76% { transform:translate( 5px,0);  filter:drop-shadow(-6px 0 0 rgba(0,200,255,0.7)); }
  77% { transform:translate(-4px,1px);filter:drop-shadow( 5px 0 0 rgba(204,20,20,0.8)); }
  78% { transform:translate( 2px,0);  filter:drop-shadow(-3px 0 0 rgba(0,200,255,0.6)); }
  89% { transform:translate(-3px,0);  filter:drop-shadow( 4px 0 0 rgba(204,20,20,0.6)); }
}
@keyframes spScan {
  0%   { transform:translateY(-20px); }
  100% { transform:translateY(310px); }
}
@keyframes spPx {
  0%,100% { opacity:0; }
  42%,58% { opacity:1; }
}
`

const HEAD =
  'M 120 14 C 68 14 32 52 30 112 C 29 152 36 190 52 228 C 66 258 94 288 120 288 ' +
  'C 146 288 174 258 188 228 C 204 190 211 152 210 112 C 208 52 172 14 120 14 Z'

// Left eye only; the right eye is the same geometry mirrored
const EYE_RIM =
  'M 38 80 C 64 94 94 128 107 180 C 101 203 88 222 70 224 ' +
  'C 47 218 31 178 31 134 C 31 111 33 93 38 80 Z'
const EYE_LENS =
  'M 43 106 C 63 119 86 144 97 175 C 92 194 82 209 69 211 ' +
  'C 53 205 40 175 40 141 C 40 127 41 115 43 106 Z'

// Web radiates from the nose bridge, with threads sagging toward the centre
const WEB_X = 120
const WEB_Y = 164
const SPOKE_COUNT = 16
const RADII = [13, 29, 48, 71, 98, 129, 164]

function webPoint(angleStep: number, radius: number) {
  const a = (angleStep * 2 * Math.PI) / SPOKE_COUNT
  const x = WEB_X + Math.sin(a) * radius
  const y = WEB_Y - Math.cos(a) * radius
  return `${x.toFixed(1)} ${y.toFixed(1)}`
}

const SPOKE_PATH = Array.from(
  { length: SPOKE_COUNT },
  (_, i) => `M ${WEB_X} ${WEB_Y} L ${webPoint(i, 200)}`,
).join(' ')

const RING_PATH = RADII.map(r =>
  `M ${webPoint(0, r)} ` +
  Array.from(
    { length: SPOKE_COUNT },
    (_, i) => `Q ${webPoint(i + 0.5, r * 0.86)} ${webPoint(i + 1, r)}`,
  ).join(' '),
).join(' ')

// [x, y, size, delay, duration]
const NOISE_PX: [number, number, number, number, number][] = [
  [14, 80, 5, 0.0, 0.9], [220, 94, 4, 0.3, 1.1], [8, 142, 7, 0.6, 0.8],
  [224, 158, 5, 0.1, 1.3], [22, 214, 5, 0.8, 0.7], [210, 52, 6, 0.4, 1.0],
  [228, 120, 4, 0.2, 1.2], [26, 44, 4, 0.5, 1.4], [206, 244, 5, 0.9, 0.7],
]

interface Props {
  /** Eyes narrow while the visitor is about to act */
  alert?: boolean
  sensing?: boolean
  onSense: () => void
}

export function HeroCharacter({ alert = false, sensing = false, onSense }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [flipped, setFlipped] = useState(false)
  const [revealedOnce, setRevealedOnce] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const handleClick = () => {
    onSense()
    setRevealedOnce(true)
    setFlipped(f => !f)
  }

  useEffect(() => {
    const id = 'sp-glitch-css'
    if (!document.getElementById(id)) {
      const s = document.createElement('style')
      s.id = id
      s.textContent = CSS
      document.head.appendChild(s)
    }
  }, [])

  // The whole head turns toward the cursor, so the eyes never drift off the face
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const clamp = (v: number) => Math.max(-1, Math.min(1, v))
      setTilt({
        x: clamp((e.clientX - (r.left + r.width / 2)) / 600),
        y: clamp((e.clientY - (r.top + r.height / 2)) / 600),
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <motion.div
      ref={wrapRef}
      initial={{ opacity: 0, scale: 0.8, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex justify-center"
    >
      <button type="button" onClick={handleClick}
        aria-label={flipped ? 'Show the Spider-Man mask' : 'Reveal my photo'}
        className="relative rounded-[45%] w-[130px] md:w-[245px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jarvis/50 focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        style={{ animation: 'spFloat 3.8s ease-in-out infinite, spGlitch 9s ease-in-out infinite', perspective: 1000 }}>
        <motion.div
          style={{ transformStyle: 'preserve-3d', position: 'relative' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
        <svg
          viewBox="0 0 240 300"
          className="hero-face w-full h-auto overflow-visible"
          style={{
            transform: `perspective(700px) rotateY(${tilt.x * 14}deg) rotateX(${tilt.y * -10}deg)`,
            transition: 'transform 0.15s ease-out',
            backfaceVisibility: 'hidden',
          }}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="spMask" gradientUnits="userSpaceOnUse" cx="78" cy="62" r="240">
              <stop offset="0%"   stopColor="#FF6A2A" />
              <stop offset="28%"  stopColor="#EE2A18" />
              <stop offset="60%"  stopColor="#B80D12" />
              <stop offset="100%" stopColor="#4A0210" />
            </radialGradient>
            <linearGradient id="spLens" x1="0" y1="0" x2="0.7" y2="1">
              <stop offset="0%"   stopColor="#FFFFFF" />
              <stop offset="65%"  stopColor="#F4F8FF" />
              <stop offset="100%" stopColor="#BFD0E8" />
            </linearGradient>
            <filter id="spBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <clipPath id="spHeadClip">
              <path d={HEAD} />
            </clipPath>
          </defs>

          {NOISE_PX.map(([x, y, size, delay, dur], i) => (
            <rect key={i} x={x} y={y} width={size} height={size}
              fill={i % 3 === 0 ? '#00C8FF' : '#CC1414'}
              style={{ animation: `spPx ${dur}s ${delay}s ease-in-out infinite` }}
            />
          ))}

          {/* Widens and shortens the whole face together, so its structure is unchanged */}
          <g transform="translate(120 151) scale(1.11 0.95) translate(-120 -151)">
            <path d={HEAD} fill="url(#spMask)" />

            <g clipPath="url(#spHeadClip)">
              {/* Cel shading: warm rim top-left, deep shadow lower-right */}
              <path d="M 34 120 C 34 62 66 24 112 18 C 76 34 48 72 42 128 Z"
                fill="#FFC247" opacity="0.75" />
              <path d="M 214 70 C 222 170 196 252 120 292 C 160 250 188 206 190 130 Z"
                fill="#2A0014" opacity="0.38" />
              <path d="M 52 228 C 80 256 160 256 188 228 L 188 295 L 52 295 Z"
                fill="#2A0014" opacity="0.28" />

              <path d={`${SPOKE_PATH} ${RING_PATH}`}
                fill="none" stroke="#1C0308" strokeWidth="1.25" opacity="0.85" />

              <rect x="20" y="0" width="200" height="14" fill="#00C8FF" opacity="0.12"
                style={{ animation: 'spScan 3.4s linear infinite' }} />
            </g>

            <path d={HEAD} fill="none" stroke="#170206" strokeWidth="3.5" />

            {[undefined, 'translate(240 0) scale(-1 1)'].map((mirror, i) => (
              <g key={i} transform={mirror}>
                <g style={{
                  transformBox: 'fill-box',
                  transformOrigin: 'center',
                  transform: sensing ? 'scale(1.1)' : alert ? 'scaleY(0.55)' : 'none',
                  transition: 'transform 0.25s ease-out',
                }}>
                <path d={EYE_RIM} fill="#0C0508" stroke="#0C0508" strokeWidth="2" strokeLinejoin="round" />
                <path d={EYE_LENS} fill="#FFFFFF" opacity="0.45" filter="url(#spBlur)" />
                <path d={EYE_LENS} fill="url(#spLens)" />
                {/* Rim light along the brow */}
                <path d="M 42 89 C 55 97 67 108 77 121" fill="none"
                  stroke="#6B7C9C" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                </g>
              </g>
            ))}
          </g>
        </svg>

        {/* Back face — revealed once the mask has been clicked at least once. Background already cut out, so it renders at full size, no shape clipping. Sized off the HUD ring (not the smaller mask box) so the photo isn't shrunk down to the mask's own footprint. */}
        {revealedOnce && (
          <div
            className="absolute left-1/2 top-[44%] w-[168px] min-[360px]:w-[186px] md:w-[335px] lg:w-[267px] xl:w-[335px]"
            style={{ transform: 'translate(-50%, -50%) rotateY(180deg)', backfaceVisibility: 'hidden' }}
          >
            <img src={profilePhoto} alt="" className="w-full h-auto" aria-hidden="true" />
          </div>
        )}
        </motion.div>

        {/* Non-verbal cue that the mask is interactive — pulses so a visitor notices without a label. Sits in the open space outside the HUD ring, level with the mask's midline, clear of the ARC ONLINE / THREAT SCAN connector lines. */}
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 right-[-76px] md:right-[-116px] lg:right-[-50px] xl:right-[-50px] flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-black/50 ring-1 ring-primary/50 text-white/80 backdrop-blur-sm"
          animate={reduced ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <RotateCw className="w-2.5 h-2.5 md:w-3 md:h-3" strokeWidth={2.5} />
        </motion.span>
      </button>
    </motion.div>
  )
}
