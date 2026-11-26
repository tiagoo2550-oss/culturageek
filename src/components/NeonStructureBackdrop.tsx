export function NeonStructureBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="neon-structure pointer-events-none fixed inset-0 z-0 select-none overflow-hidden bg-[#05050A]"
    >
      {/* Restrained cyan-blue & amber-orange ambient glows */}
      <div className="absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#FF6B00]/16 blur-[145px]" />
      <div className="absolute top-12 left-1/4 h-[460px] w-[520px] rounded-full bg-[#00D4FF]/12 blur-[145px]" />
      <div className="absolute top-1/2 -left-24 h-[480px] w-[480px] rounded-full bg-[#0EA5E9]/12 blur-[145px]" />
      <div className="absolute -bottom-24 right-1/4 h-[480px] w-[580px] rounded-full bg-[#FF3D00]/16 blur-[150px]" />

      {/* Low-opacity animated digital grid & abstract circuit paths */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="circuit-cyan" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="circuit-amber" x1="1440" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#FF2E63" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.1" />
          </linearGradient>

          <pattern id="neon-digital-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M 80 0 L 0 0 0 80"
              stroke="rgba(0, 212, 255, 0.055)"
              strokeWidth="1"
            />
            <path
              d="M 40 0 V 8 M 0 40 H 8"
              stroke="rgba(255, 159, 28, 0.08)"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.1" fill="rgba(0, 212, 255, 0.16)" />
          </pattern>
        </defs>

        {/* Subtle digital matrix base */}
        <rect width="1440" height="900" fill="url(#neon-digital-grid)" />

        {/* Static faint structural circuit rails */}
        <g strokeOpacity="0.14" strokeWidth="1">
          <path d="M -40 160 H 280 L 360 240 H 640 L 720 160 H 1120 L 1220 260 H 1480" stroke="#00D4FF" />
          <path d="M -40 720 H 220 L 320 620 H 680 L 780 720 H 1160 L 1260 620 H 1480" stroke="#FF9F1C" />
          <path d="M 180 -40 V 220 L 260 300 V 580 L 180 660 V 940" stroke="#38BDF8" />
          <path d="M 1240 -40 V 240 L 1160 320 V 600 L 1240 680 V 940" stroke="#FF2E63" />
        </g>

        {/* Animated glowing signal pulses traveling along circuit paths */}
        <g fill="none" strokeLinecap="round" strokeWidth="1.5" opacity="0.45">
          <path
            d="M -40 160 H 280 L 360 240 H 640 L 720 160 H 1120 L 1220 260 H 1480"
            stroke="url(#circuit-cyan)"
            className="animate-circuit-slow"
          />
          <path
            d="M -40 720 H 220 L 320 620 H 680 L 780 720 H 1160 L 1260 620 H 1480"
            stroke="url(#circuit-amber)"
            className="animate-circuit-reverse"
          />
          <path
            d="M 180 -40 V 220 L 260 300 V 580 L 180 660 V 940"
            stroke="url(#circuit-cyan)"
            className="animate-circuit-reverse"
          />
          <path
            d="M 1240 -40 V 240 L 1160 320 V 600 L 1240 680 V 940"
            stroke="url(#circuit-amber)"
            className="animate-circuit-slow"
          />
        </g>

        {/* Diagonal architectural wireframe lines */}
        <path d="M -80 840 L 1180 -60" stroke="url(#circuit-cyan)" strokeWidth="1.4" opacity="0.32" />
        <path d="M 650 920 L 1480 80" stroke="url(#circuit-amber)" strokeWidth="1.6" opacity="0.35" />

        {/* Subtle breathing circuit junction nodes */}
        <g>
          <circle cx="360" cy="240" r="3" fill="#00D4FF" className="animate-node-breathe" />
          <circle cx="720" cy="160" r="3" fill="#38BDF8" className="animate-node-breathe" />
          <circle cx="1160" cy="320" r="3" fill="#FF2E63" className="animate-node-breathe" />
          <circle cx="320" cy="620" r="3" fill="#FF9F1C" className="animate-node-breathe" />
          <circle cx="1160" cy="720" r="3" fill="#FF9F1C" className="animate-node-breathe" />
          <circle cx="260" cy="580" r="3" fill="#00D4FF" className="animate-node-breathe" />
        </g>
      </svg>
    </div>
  );
}
