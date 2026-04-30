import React from "react";

/**
 * Animated radar-style "Time Accuracy Meter" — replaces the GIF on the old site.
 * The needle sweeps around the center hub across the gauge arc.
 */
interface AccuracyMeterProps {
  value?: number; // 0..100 — where on the arc to point
  label?: string;
  size?: number;
  className?: string;
}

const AccuracyMeter: React.FC<AccuracyMeterProps> = ({
  value = 92,
  label = "Time Accuracy Meter",
  size = 220,
  className = "",
}) => {
  // Map 0..100 onto the visible top semicircle, from left red to right green.
  const angle = -180 + (value / 100) * 180;

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`} style={{ width: size }}>
      <svg viewBox="0 0 240 200" width={size} height={size * (200 / 240)}>
        <defs>
          <linearGradient id="arcRed" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#f0a3b2" />
            <stop offset="100%" stopColor="#f6b7a6" />
          </linearGradient>
          <linearGradient id="arcAmber" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#f6d58b" />
            <stop offset="100%" stopColor="#f7e6b8" />
          </linearGradient>
          <linearGradient id="arcGreen" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#c5e4be" />
            <stop offset="100%" stopColor="#95cfb0" />
          </linearGradient>
          <linearGradient id="needleGlow" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#f0a3b2" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#f0a3b2" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Arc background segments */}
        <g transform="translate(120, 130)">
          {/* Red zone (left) */}
          <path d="M -90 0 A 90 90 0 0 1 -45 -77.94" fill="none" stroke="url(#arcRed)" strokeWidth="22" strokeLinecap="round" />
          {/* Amber zone */}
          <path d="M -38 -81.6 A 90 90 0 0 1 38 -81.6" fill="none" stroke="url(#arcAmber)" strokeWidth="22" strokeLinecap="round" />
          {/* Green zone */}
          <path d="M 45 -77.94 A 90 90 0 0 1 90 0" fill="none" stroke="url(#arcGreen)" strokeWidth="22" strokeLinecap="round" />

          {/* Tick marks */}
          {Array.from({ length: 13 }).map((_, i) => {
            const a = (-180 + i * 15) * (Math.PI / 180);
            const x1 = Math.cos(a) * 76;
            const y1 = Math.sin(a) * 76;
            const x2 = Math.cos(a) * 66;
            const y2 = Math.sin(a) * 66;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4f3c48" strokeWidth="1.5" opacity="0.38" />;
          })}

          {/* Pulse rings on center */}
          <circle r="8" fill="none" stroke="#f0a3b2" strokeWidth="1.5" className="pulse-ring" style={{ transformOrigin: "0 0" }} />

          {/* Needle */}
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={`-180 0 0;${angle} 0 0;-180 0 0`}
              keyTimes="0;0.55;1"
              dur="3.6s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.45 0 0.25 1;0.65 0 0.35 1"
            />
            <path d="M 0 0 L 86 -12 A 86 86 0 0 1 86 12 Z" fill="url(#needleGlow)" opacity="0.45" />
            <line x1="0" y1="0" x2="82" y2="0" stroke="#4f3c48" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="82" cy="0" r="3.2" fill="#f0a3b2" />
          </g>

          {/* Center hub */}
          <circle r="9" fill="#4f3c48" />
          <circle r="4" fill="#f0a3b2" />
        </g>

        {/* Labels */}
        <text x="22" y="160" fontSize="9" fill="#7c6a75" fontFamily="JetBrains Mono">10 min/yr</text>
        <text x="103" y="38" fontSize="9" fill="#7c6a75" fontFamily="JetBrains Mono">1 min/yr</text>
        <text x="180" y="160" fontSize="9" fill="#7c6a75" fontFamily="JetBrains Mono">.06 sec/yr</text>
      </svg>
      <div className="mt-1 text-[11px] font-mono tracking-[0.2em] uppercase text-foreground/70">
        {label}
      </div>
    </div>
  );
};

export default AccuracyMeter;
