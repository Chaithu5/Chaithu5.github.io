const spin = 'origin-[0_0] animate-spin motion-reduce:animate-none'

/** Small rotating arc reactor; `arc-ring` lets sideways scrolling spin it up */
export function ArcReactorIcon({ className }: { className: string }) {
  return (
    <svg viewBox="-19 -19 38 38" className={className} fill="none" aria-hidden="true">
      <g className={`arc-ring ${spin}`} style={{ animationDuration: '5s' }}>
        <circle r="15" stroke="#00C8FF" strokeWidth="3" strokeDasharray="11 4.71" />
      </g>
      <circle r="9" stroke="#00C8FF" strokeWidth="1.5" />
      <circle r="5" fill="#FFFFFF" />
    </svg>
  )
}
