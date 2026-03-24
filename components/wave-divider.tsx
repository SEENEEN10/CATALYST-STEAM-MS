export function WaveDivider({ flip = false, color = "#0038a8" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-[200%] h-12 md:h-16 animate-wave"
      >
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 C1680,80 1920,0 2160,40 C2400,80 2640,0 2880,40 L2880,80 L0,80 Z"
          fill={color}
          fillOpacity="0.15"
        />
        <path
          d="M0,50 C240,10 480,70 720,30 C960,70 1200,10 1440,50 C1680,10 1920,70 2160,30 C2400,70 2640,10 2880,50 L2880,80 L0,80 Z"
          fill={color}
          fillOpacity="0.08"
        />
      </svg>
    </div>
  )
}
