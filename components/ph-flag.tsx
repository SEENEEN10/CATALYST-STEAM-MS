"use client"

export function PhFlag({ className = "w-12 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" className={className} aria-label="Philippine Flag">
      {/* Blue top half */}
      <rect width="360" height="120" fill="#0038A8" />
      {/* Red bottom half */}
      <rect y="120" width="360" height="120" fill="#CE1126" />
      {/* White triangle */}
      <polygon points="0,0 170,120 0,240" fill="#FFFFFF" />
      {/* Sun - golden yellow */}
      <g transform="translate(56, 120)">
        {/* Sun center */}
        <circle r="16" fill="#FCD116" />
        {/* 8 rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1="0"
            y1="0"
            x2={Math.cos((angle * Math.PI) / 180) * 36}
            y2={Math.sin((angle * Math.PI) / 180) * 36}
            stroke="#FCD116"
            strokeWidth="4"
          />
        ))}
        {/* 8 ray tips */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <circle
            key={`tip-${angle}`}
            cx={Math.cos((angle * Math.PI) / 180) * 36}
            cy={Math.sin((angle * Math.PI) / 180) * 36}
            r="3"
            fill="#FCD116"
          />
        ))}
      </g>
      {/* Three stars */}
      <StarShape cx={32} cy={36} r={10} fill="#FCD116" />
      <StarShape cx={32} cy={204} r={10} fill="#FCD116" />
      <StarShape cx={140} cy={120} r={10} fill="#FCD116" />
    </svg>
  )
}

function StarShape({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  const points = []
  for (let i = 0; i < 5; i++) {
    const outerAngle = (i * 72 - 90) * (Math.PI / 180)
    const innerAngle = ((i * 72 + 36) - 90) * (Math.PI / 180)
    points.push(`${cx + r * Math.cos(outerAngle)},${cy + r * Math.sin(outerAngle)}`)
    points.push(`${cx + (r * 0.4) * Math.cos(innerAngle)},${cy + (r * 0.4) * Math.sin(innerAngle)}`)
  }
  return <polygon points={points.join(" ")} fill={fill} />
}
