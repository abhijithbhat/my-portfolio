import React from 'react';

export interface ProofEngineFallbackProps {
  activeStage: number;
  onJumpStage: (stage: number) => void;
}

export const ProofEngineFallback: React.FC<ProofEngineFallbackProps> = ({
  activeStage,
  onJumpStage,
}) => {
  return (
    <div
      className="proof-engine-fallback"
      style={{
        width: '100%',
        height: '100%',
        minHeight: '480px',
        background: 'var(--bg-canvas)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        padding: '32px',
        border: '1px solid var(--border-fine)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '520px', marginBottom: '24px' }}>
        <span className="section-index-badge">2D ARCHITECTURAL PROJECTION</span>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.75rem',
            fontWeight: 500,
            marginBottom: '8px',
          }}
        >
          The Proof Engine — Schematic View
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Transforming uncertain inputs into verified evidence. (WebGL fallback rendered).
        </p>
      </div>

      {/* SVG Architectural Schematic */}
      <svg
        viewBox="0 0 400 400"
        style={{ width: '100%', maxWidth: '340px', height: 'auto' }}
        aria-label="Schematic diagram of the Proof Engine"
      >
        {/* Outer Reference Gimbal */}
        <circle cx="200" cy="200" r="160" fill="none" stroke="#D9D8D0" strokeWidth="1.5" />
        <circle
          cx="200"
          cy="200"
          r="125"
          fill="none"
          stroke="#D9D8D0"
          strokeWidth="1"
          strokeDasharray="4 3"
        />

        {/* Verification Iris Gate (Lights up when Stage >= 4) */}
        <circle
          cx="200"
          cy="200"
          r="90"
          fill="none"
          stroke={activeStage >= 4 ? '#54745A' : '#D9D8D0'}
          strokeWidth={activeStage >= 4 ? '3' : '1.5'}
          strokeDasharray={activeStage >= 4 ? 'none' : '6 4'}
        />

        {/* Nucleus Core */}
        <circle
          cx="200"
          cy="200"
          r="45"
          fill="#FFFFFF"
          stroke="#3156C8"
          strokeWidth="2"
        />
        <circle cx="200" cy="200" r="18" fill="#3156C8" opacity="0.8" />

        {/* Radial Evidence Tracks */}
        <line x1="60" y1="200" x2="155" y2="200" stroke="#3156C8" strokeWidth="1.5" />
        <line x1="245" y1="200" x2="340" y2="200" stroke="#54745A" strokeWidth="2" />
        <line x1="200" y1="60" x2="200" y2="155" stroke="#73736C" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="200" y1="245" x2="200" y2="340" stroke="#A96F36" strokeWidth="2" />

        {/* Peripheral Nodes */}
        <circle cx="60" cy="200" r="8" fill="#FFFFFF" stroke="#3156C8" strokeWidth="2" />
        <circle cx="340" cy="200" r="8" fill="#54745A" />
        <circle cx="200" cy="60" r="6" fill="#73736C" />
        <circle cx="200" cy="340" r="9" fill="#A96F36" />
      </svg>

      {/* Stage Selector Controls */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginTop: '24px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {[1, 2, 3, 4, 5].map((stg) => (
          <button
            key={stg}
            onClick={() => onJumpStage(stg)}
            className="btn-ghost"
            style={{
              borderColor: activeStage === stg ? 'var(--text-primary)' : 'var(--border-fine)',
              background: activeStage === stg ? 'var(--surface-paper)' : 'transparent',
              fontWeight: activeStage === stg ? 600 : 400,
            }}
          >
            Stage 0{stg}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProofEngineFallback;
