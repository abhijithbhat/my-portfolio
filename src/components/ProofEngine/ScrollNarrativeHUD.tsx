import React from 'react';

export interface ScrollNarrativeHUDProps {
  activeStage: number;
  scrollProgress: number;
  onJumpStage: (stage: number) => void;
}

const STAGES = [
  {
    num: '01',
    label: 'INPUT',
    title: 'The Signal Field',
    description: 'Information arrives fragmented, incomplete, and uncertain.',
    colorTag: 'var(--color-gray)',
  },
  {
    num: '02',
    label: 'RETRIEVAL',
    title: 'Retrieval & Connection',
    description: 'Relevant source circulars and multi-hop context are assembled.',
    colorTag: 'var(--color-cobalt)',
  },
  {
    num: '03',
    label: 'ORCHESTRATION',
    title: 'Reasoning & Logic',
    description: 'Agents, tools, models, and deterministic logic coordinate.',
    colorTag: 'var(--color-cobalt)',
  },
  {
    num: '04',
    label: 'VERIFICATION',
    title: 'The Verification Gate',
    description: 'Dual-gate checks close. Unsupported routes terminate.',
    colorTag: 'var(--color-verification)',
  },
  {
    num: '05',
    label: 'ACTION',
    title: 'Responsible Action',
    description: 'Output resolves under explicit human authorization.',
    colorTag: 'var(--color-action)',
  },
];

export const ScrollNarrativeHUD: React.FC<ScrollNarrativeHUDProps> = ({
  activeStage,
  scrollProgress,
  onJumpStage,
}) => {
  const current = STAGES[activeStage - 1] || STAGES[0];

  return (
    <div
      className="proof-engine-hud"
      style={{
        position: 'absolute',
        bottom: '24px',
        left: '24px',
        right: '24px',
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        zIndex: 10,
        gap: '24px',
      }}
    >
      {/* Active Stage Callout Card (Paper Layered) */}
      <div
        className="paper-surface"
        style={{
          pointerEvents: 'auto',
          padding: '16px 20px',
          maxWidth: '380px',
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(10px)',
          border: '1px solid var(--border-fine)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: current.colorTag,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
            }}
          >
            STAGE {current.num} / {current.label}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--text-muted)',
              marginLeft: 'auto',
            }}
          >
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        <h4
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.25rem',
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: '4px',
            lineHeight: 1.2,
          }}
        >
          {current.title}
        </h4>

        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.45,
            margin: 0,
          }}
        >
          {current.description}
        </p>
      </div>

      {/* Stage Stepper Quick-Selector (Desktop & Tablet) */}
      <div
        className="stage-stepper-container"
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          gap: '6px',
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '6px',
          border: '1px solid var(--border-fine)',
          backdropFilter: 'blur(8px)',
        }}
        role="navigation"
        aria-label="Proof Engine Stages"
      >
        {STAGES.map((s, idx) => {
          const stageIdx = idx + 1;
          const isActive = activeStage === stageIdx;
          return (
            <button
              key={s.num}
              onClick={() => onJumpStage(stageIdx)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                padding: '6px 12px',
                border: '1px solid',
                borderColor: isActive ? 'var(--text-primary)' : 'transparent',
                background: isActive ? 'var(--text-primary)' : 'transparent',
                color: isActive ? 'var(--surface-paper)' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all var(--transition-fast)',
              }}
              title={`Jump to Stage ${s.num}: ${s.label}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span>{s.num}</span>
              <span className="hud-stage-name" style={{ fontWeight: isActive ? 600 : 400 }}>
                {s.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollNarrativeHUD;
