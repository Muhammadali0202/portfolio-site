export default function CircuitConnector({ variant = 'curved-left' }) {
  const renderSvg = (pathD) => (
    <div className="circuit-connector-wrapper" aria-hidden="true">
      <svg viewBox="0 0 100 200" preserveAspectRatio="none" fill="none" className="circuit-svg">
        <defs>
          <linearGradient id="pulseGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#cfc4ff" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <filter id="neonPulseGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path className="connector-track" d={pathD} />
        <path
          className="connector-pulse"
          d={pathD}
          stroke="url(#pulseGlowGrad)"
          filter="url(#neonPulseGlow)"
        />
      </svg>
    </div>
  );

  if (variant === 'curved-right') {
    return renderSvg("M50,0 V56 Q50,64 58,64 H70 Q78,64 78,72 V128 Q78,136 70,136 H58 Q50,136 50,144 V200");
  }

  if (variant === 'straight') {
    return renderSvg("M50,0 V200");
  }

  return renderSvg("M50,0 V56 Q50,64 42,64 H30 Q22,64 22,72 V128 Q22,136 30,136 H42 Q50,136 50,144 V200");
}
