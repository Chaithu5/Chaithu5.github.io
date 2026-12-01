const CENTER = 200

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i * Math.PI) / 36
  const inner = i % 6 === 0 ? 170 : 178
  return `M ${(CENTER + Math.cos(a) * inner).toFixed(1)} ${(CENTER + Math.sin(a) * inner).toFixed(1)} ` +
    `L ${(CENTER + Math.cos(a) * 184).toFixed(1)} ${(CENTER + Math.sin(a) * 184).toFixed(1)}`
}).join(' ')

const RINGS = [
  { r: 194, color: '#00C8FF', width: 1,   dash: '120 40 8 40',  seconds: 60, reverse: false, opacity: 0.45 },
  { r: 162, color: '#E8A000', width: 2,   dash: '60 200',       seconds: 22, reverse: true,  opacity: 0.55 },
  { r: 150, color: '#00C8FF', width: 6,   dash: '2 10',         seconds: 90, reverse: false, opacity: 0.25 },
  { r: 132, color: '#00C8FF', width: 1,   dash: '180 30 40 30', seconds: 34, reverse: true,  opacity: 0.35 },
]

function ReactorRings() {
  return (
    <>
      <path d={TICKS} stroke="#00C8FF" strokeWidth="1" opacity="0.35" />

      {RINGS.map(ring => (
        <circle
          key={ring.r}
          cx={CENTER} cy={CENTER} r={ring.r}
          fill="none"
          stroke={ring.color}
          strokeWidth={ring.width}
          strokeDasharray={ring.dash}
          opacity={ring.opacity}
          className="animate-spin motion-reduce:animate-none"
          style={{
            transformOrigin: `${CENTER}px ${CENTER}px`,
            animationDuration: `${ring.seconds}s`,
            animationDirection: ring.reverse ? 'reverse' : 'normal',
          }}
        />
      ))}
    </>
  )
}

export function JarvisHUD({ speaking = false, sensing = false }: { speaking?: boolean; sensing?: boolean }) {
  return (
    <svg
      viewBox="-40 0 480 400"
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hero-hud w-[272px] min-[360px]:w-[300px] md:w-[540px] lg:w-[430px] xl:w-[540px] max-w-none pointer-events-none"
      aria-hidden="true"
    >
      <ReactorRings />

      {/* Sound waves rippling out from the face while the intro plays */}
      {speaking && [0, 1, 2].map(i => (
        <circle
          key={i}
          cx={CENTER} cy={CENTER} r="165"
          fill="none" stroke="#00C8FF" strokeWidth="3"
          className="animate-speak motion-reduce:animate-none motion-reduce:opacity-60"
          style={{ transformOrigin: `${CENTER}px ${CENTER}px`, animationDelay: `${i * 0.4}s` }}
        />
      ))}

      {/* Spider-sense: a quick red pulse */}
      {sensing && [0, 1, 2].map(i => (
        <circle
          key={i}
          cx={CENTER} cy={CENTER} r="165"
          fill="none" stroke="#FF3B3B" strokeWidth="4" strokeDasharray="26 14"
          className="animate-speak motion-reduce:animate-none motion-reduce:opacity-60"
          style={{ transformOrigin: `${CENTER}px ${CENTER}px`, animationDelay: `${i * 0.18}s`, animationDuration: '0.7s' }}
        />
      ))}

      <g className="hud-labels font-mono" fontSize="9" letterSpacing="2" fill="#00C8FF" opacity="0.8">
        <path d="M 62 62 L 38 38 L -30 38" fill="none" stroke="#00C8FF" strokeWidth="1" />
        <text x="-30" y="31">ZERO TRUST</text>
        <path d="M 338 338 L 362 362 L 430 362" fill="none" stroke="#00C8FF" strokeWidth="1" />
        <text x="430" y="375" textAnchor="end">THREAT SCAN</text>
        <path d="M 338 62 L 362 38 L 430 38" fill="none" stroke="#E8A000" strokeWidth="1" />
        <text x="430" y="31" textAnchor="end" fill="#E8A000">ARC ONLINE</text>
      </g>
    </svg>
  )
}

/** Quieter HUD layer for content sections: top divider, readout and corner reactor */
export function JarvisAccent({ label, reactor = false }: { label: string; reactor?: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-jarvis/40 to-transparent" />
      {reactor && <div className="hidden lg:flex flex-col items-center gap-2 absolute top-10 right-12">
        <svg viewBox="0 0 400 400" className="w-32 h-32">
          <ReactorRings />
          <polygon points="200,150 243,175 243,225 200,250 157,225 157,175"
            fill="none" stroke="#00C8FF" strokeWidth="2" opacity="0.5" />
          <circle cx={CENTER} cy={CENTER} r="14" fill="#00C8FF"
            className="animate-pulse motion-reduce:animate-none" opacity="0.7" />
        </svg>
        <span className="font-mono text-xs tracking-[0.25em] text-jarvis">{label}</span>
      </div>}
    </div>
  )
}
