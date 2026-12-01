import { motion } from 'framer-motion'

/** Spider web in a corner — set className for position/size */
function WebCorner({ className }: { className: string }) {
  const arcs = [30, 55, 80, 108]
  const angles = [0, 18, 36, 54, 72, 90] // degrees from corner

  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Radial spokes from (0,0) */}
      {angles.map(deg => {
        const rad = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={0} y1={0}
            x2={+(120 * Math.cos(rad)).toFixed(1)}
            y2={+(120 * Math.sin(rad)).toFixed(1)}
            stroke="#CC1414"
            strokeWidth="0.8"
          />
        )
      })}

      {/* Concentric quarter-arcs */}
      {arcs.map(r => (
        <path
          key={r}
          d={`M ${r} 0 Q ${r} ${r} 0 ${r}`}
          fill="none"
          stroke="#CC1414"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  )
}

/** Iron Man arc reactor — Jarvis blue pulsing hexagon rings */
function ArcReactor({ className }: { className: string }) {
  return (
    <motion.div
      className={className}
      animate={{ opacity: [0.25, 0.55, 0.25] }}
      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Outer hex ring */}
        <polygon
          points="30,4 52,17 52,43 30,56 8,43 8,17"
          fill="none"
          stroke="#00C8FF"
          strokeWidth="1.2"
        />
        {/* Middle ring */}
        <polygon
          points="30,12 46,21 46,39 30,48 14,39 14,21"
          fill="none"
          stroke="#00C8FF"
          strokeWidth="1"
        />
        {/* Inner ring */}
        <polygon
          points="30,20 40,26 40,34 30,40 20,34 20,26"
          fill="none"
          stroke="#00C8FF"
          strokeWidth="0.8"
        />
        {/* Core glow dot */}
        <circle cx="30" cy="30" r="4" fill="#00C8FF" opacity="0.7" />
        {/* Spoke lines */}
        <line x1="30" y1="4"  x2="30" y2="12" stroke="#00C8FF" strokeWidth="0.8" />
        <line x1="52" y1="17" x2="46" y2="21" stroke="#00C8FF" strokeWidth="0.8" />
        <line x1="52" y1="43" x2="46" y2="39" stroke="#00C8FF" strokeWidth="0.8" />
        <line x1="30" y1="56" x2="30" y2="48" stroke="#00C8FF" strokeWidth="0.8" />
        <line x1="8"  y1="43" x2="14" y2="39" stroke="#00C8FF" strokeWidth="0.8" />
        <line x1="8"  y1="17" x2="14" y2="21" stroke="#00C8FF" strokeWidth="0.8" />
      </svg>
    </motion.div>
  )
}

/** Spider body symbol — classic 8-legged silhouette */
export function SpiderSymbol({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="20" cy="17" rx="4"   ry="5"   fill="currentColor" />
      <ellipse cx="20" cy="27" rx="5.5" ry="7"   fill="currentColor" />
      {/* 8 legs (4 per side) */}
      {/* Left */}
      <path d="M 16 14 C 10 10 4 8 2 5"  stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 15 17 C 8 15 3 14 1 12"  stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 15 21 C 8 22 3 23 1 26"  stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 16 25 C 10 28 5 32 3 36"  stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Right */}
      <path d="M 24 14 C 30 10 36 8 38 5"  stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 25 17 C 32 15 37 14 39 12" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 25 21 C 32 22 37 23 39 26" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M 24 25 C 30 28 35 32 37 36" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** All hero background decorations bundled */
export function HeroDecorations() {
  return (
    <>
      {/* Top-left web corner */}
      <WebCorner className="absolute top-0 left-0 w-36 h-36 opacity-[0.08] pointer-events-none" />

      {/* Bottom-right web corner (rotated 180°) */}
      <div className="absolute bottom-0 right-0 w-36 h-36 opacity-[0.08] pointer-events-none rotate-180">
        <WebCorner className="w-full h-full" />
      </div>

      {/* Arc reactor — upper right floating */}
      <ArcReactor className="absolute top-28 right-10 w-14 h-14 opacity-30 pointer-events-none hidden md:block" />

      {/* Arc reactor — lower left */}
      <ArcReactor className="absolute bottom-32 left-12 w-10 h-10 opacity-20 pointer-events-none hidden md:block" />
    </>
  )
}

// Subtle web corner decoration for section backgrounds — use in any section
export function SectionWebAccent({ position = 'top-right', opacity = 0.06 }: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  opacity?: number
}) {
  const isRight  = position.includes('right')
  const isBottom = position.includes('bottom')
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute pointer-events-none"
      style={{
        width: 220, height: 220, opacity,
        top:    isBottom ? 'auto' : 0,
        bottom: isBottom ? 0 : 'auto',
        right:  isRight  ? 0 : 'auto',
        left:   isRight  ? 'auto' : 0,
        transform: `
          ${isRight ? 'scaleX(-1)' : ''}
          ${isBottom ? 'scaleY(-1)' : ''}
        `.trim() || 'none',
      }}
      aria-hidden="true"
    >
      {/* 8 spokes from corner */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i * Math.PI) / 2 / 7
        const x2 = 200 * Math.cos(angle)
        const y2 = 200 * Math.sin(angle)
        return <line key={i} x1="0" y1="0" x2={x2.toFixed(1)} y2={y2.toFixed(1)}
          stroke="#CC1414" strokeWidth="1" />
      })}
      {/* Concentric arcs */}
      {[40, 80, 120, 160, 200].map(r => (
        <path key={r}
          d={`M ${(200*Math.cos(Math.PI/14)).toFixed(1)} 0 A ${r} ${r} 0 0 1 0 ${(200*Math.sin(Math.PI/2)).toFixed(1)}`}
          fill="none" stroke="#CC1414" strokeWidth="1"
        />
      ))}
    </svg>
  )
}
