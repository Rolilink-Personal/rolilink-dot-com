import "./music-wave.css"

// Extend the curve beyond both edges so the traces can travel continuously.
const wave = "M-320 60q40-98 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"

export function MusicWave() {
  return (
    <svg className="music-wave" aria-hidden="true" viewBox="0 0 320 120" fill="none">
      <g className="wave-pulse">
        {[1, 0.92, 0.78, 0.62, 0.47, 0.34, 0.22].map((scale, i) => (
          <g key={scale} transform={`translate(${i * 14} ${60 * (1 - scale)}) scale(1 ${scale})`}>
            <path
              d={wave}
              stroke="currentColor"
              strokeWidth={i === 0 ? 2.4 : 1.4}
              opacity={1 - i * 0.1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </g>
    </svg>
  )
}
