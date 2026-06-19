export default function Globe({ size = 340 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.41

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block' }}>
      <defs>
        <radialGradient id="globeGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="#1A3A6B" />
          <stop offset="100%" stopColor="#060F1E" />
        </radialGradient>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#00C6FF" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#00C6FF" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globeClip">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Glow */}
      <circle cx={cx} cy={cy} r={r + 20} fill="url(#glowGrad)" />

      {/* Globe body */}
      <circle cx={cx} cy={cy} r={r} fill="url(#globeGrad)" stroke="#1A6FD4" strokeWidth="1" strokeOpacity="0.5" />

      {/* Latitude lines */}
      {[0.15, 0.32, 0.5, 0.68, 0.85].map((t, i) => {
        const latR = r * Math.sin(Math.PI * t)
        const latY = cy - r * Math.cos(Math.PI * t)
        return <ellipse key={i} cx={cx} cy={latY} rx={latR} ry={latR * 0.28} fill="none" stroke="#1A6FD4" strokeWidth="0.5" strokeOpacity="0.35" clipPath="url(#globeClip)" />
      })}

      {/* Longitude lines */}
      {[0, 30, 60, 90, 120, 150].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const x1 = cx + r * Math.sin(rad), x2 = cx - r * Math.sin(rad)
        return <ellipse key={i} cx={cx} cy={cy} rx={r * Math.abs(Math.cos(rad)) * 0.3 + 1} ry={r} fill="none" stroke="#1A6FD4" strokeWidth="0.5" strokeOpacity="0.25" />
      })}

      {/* Continent silhouettes */}
      <g fill="#1D5CA6" fillOpacity="0.65" clipPath="url(#globeClip)">
        <ellipse cx={cx - 45} cy={cy - 20} rx={50} ry={28} />
        <ellipse cx={cx + 30} cy={cy - 10} rx={38} ry={22} />
        <ellipse cx={cx + 65} cy={cy - 45} rx={25} ry={17} />
        <ellipse cx={cx - 60} cy={cy + 30} rx={28} ry={18} />
        <ellipse cx={cx + 10} cy={cy + 42} rx={20} ry={12} />
      </g>

      {/* Harbor pulse dots */}
      {[
        [cx-40, cy-22], [cx-15, cy-38], [cx+35, cy-12], [cx+60, cy-48],
        [cx-58, cy+28], [cx+8,  cy+40], [cx+70, cy+10], [cx+22, cy-5],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" fill="#00C6FF" fillOpacity="0.85">
            <animate attributeName="r" values="4;7;4" dur={`${1.4 + i * 0.25}s`} repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.85;0.3;0.85" dur={`${1.4 + i * 0.25}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r="2" fill="#00C6FF" />
        </g>
      ))}

      {/* Dashed flight arcs */}
      <path d={`M${cx-40} ${cy-22} Q${cx} ${cy-80} ${cx+60} ${cy-48}`} fill="none" stroke="#00C6FF" strokeWidth="1.2" strokeDasharray="5 4" strokeOpacity="0.6">
        <animate attributeName="stroke-dashoffset" values="0;-80" dur="3.5s" repeatCount="indefinite" />
      </path>
      <path d={`M${cx-58} ${cy+28} Q${cx-10} ${cy} ${cx+35} ${cy-12}`} fill="none" stroke="#F5A623" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.55">
        <animate attributeName="stroke-dashoffset" values="0;-60" dur="5s" repeatCount="indefinite" />
      </path>
      <path d={`M${cx+8} ${cy+40} Q${cx+50} ${cy+20} ${cx+70} ${cy+10}`} fill="none" stroke="#2196F3" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.5">
        <animate attributeName="stroke-dashoffset" values="0;-50" dur="4s" repeatCount="indefinite" />
      </path>

      {/* Orbiting plane */}
      <g>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="12s" repeatCount="indefinite" />
        <text x={cx + r + 8} y={cy - 5} fontSize="18" textAnchor="middle">✈</text>
      </g>

      {/* Slower orbiting ship (counter) */}
      <g>
        <animateTransform attributeName="transform" type="rotate" from={`180 ${cx} ${cy}`} to={`-180 ${cx} ${cy}`} dur="22s" repeatCount="indefinite" />
        <text x={cx} y={cy - r - 6} fontSize="15" textAnchor="middle">🚢</text>
      </g>

      {/* Centre lightning bolt */}
      <polygon
        points={`${cx+6},${cy-52} ${cx-10},${cy+2} ${cx+4},${cy+2} ${cx-4},${cy+52} ${cx+14},${cy-4} ${cx+2},${cy-4} ${cx+12},${cy-52}`}
        fill="#00C6FF" fillOpacity="0.9" stroke="white" strokeWidth="0.5" strokeOpacity="0.25"
      >
        <animate attributeName="fill-opacity" values="0.9;0.5;0.9" dur="2s" repeatCount="indefinite" />
      </polygon>
    </svg>
  )
}
