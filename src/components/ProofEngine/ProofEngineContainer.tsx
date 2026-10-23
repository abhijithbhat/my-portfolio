import React, { useState } from 'react';
import ProofEngineScene from './ProofEngineScene';
import { ArrowDown } from 'lucide-react';

export const ProofEngineContainer: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<number>(1);

  return (
    <section
      id="proof-engine"
      style={{
        position: 'relative',
        background: 'var(--bg-canvas)',
        borderBottom: '1px solid var(--border-fine)',
      }}
      aria-labelledby="engine-title"
    >
      {/* Introduction Banner before Pinned Section */}
      <div className="site-container" style={{ paddingTop: '36px', paddingBottom: '20px' }}>
        <div className="section-index-badge">01 / COMPUTATIONAL SCULPTURE</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2
              id="engine-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              The Proof Engine
            </h2>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                marginTop: '6px',
                maxWidth: '580px',
              }}
            >
              A bespoke, procedural 3D mechanism demonstrating how uncertain signals transform into verified, evidence-backed action. Scroll to drive the spatial transformations.
            </p>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>SCROLL-DRIVEN 3D TRANSFORMATION</span>
            <ArrowDown size={14} />
          </div>
        </div>
      </div>

      {/* Pinned Scroll Narrative Section */}
      <div
        id="proof-engine-narrative-section"
        style={{
          position: 'relative',
          height: '230vh', // Medium scroll runway for smooth 5-stage transition
        }}
      >
        {/* Sticky Viewport Container */}
        <div
          style={{
            position: 'sticky',
            top: '70px',
            height: 'calc(100vh - 70px)',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(320px, 1fr)',
            alignItems: 'stretch',
          }}
          className="narrative-sticky-viewport"
        >
          {/* Left: 3D Three.js Proof Engine Scene */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRight: '1px solid var(--border-fine)',
            }}
          >
            <ProofEngineScene
              currentStage={currentStage}
              onStageChange={setCurrentStage}
            />
          </div>

          {/* Right: Editorial Narrative Stage Card */}
          <div
            style={{
              padding: 'clamp(16px, 2.5vw, 32px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              background: 'var(--bg-canvas)',
              overflowY: 'auto',
            }}
          >
            {/* Stage 1: Input / Signal Field */}
            {currentStage === 1 && (
              <div className="narrative-stage-card">
                <span className="tech-tag" style={{ marginBottom: '16px' }}>
                  STAGE 01 / INPUT
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: '16px',
                  }}
                >
                  The Signal Field
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  Information arrives fragmented, incomplete, and uncertain. Isolated signals — sensor alerts, witness reports, raw regulatory circulars — float disconnected in high-dimensional space without verified context.
                </p>
                <div style={{ padding: '14px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    MECHANICAL STATE
                  </span>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                    Gimbal rings resting; peripheral evidence nodes unlinked; signal pathways disconnected.
                  </p>
                </div>
              </div>
            )}

            {/* Stage 2: Retrieval & Connection */}
            {currentStage === 2 && (
              <div className="narrative-stage-card">
                <span className="tech-tag cobalt" style={{ marginBottom: '16px' }}>
                  STAGE 02 / RETRIEVAL
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: '16px',
                  }}
                >
                  Retrieval & Connection
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  As the query activates, dense vector search and lexical token matching establish dynamic pathways. The isolated fragments assemble into an intelligible topological network connecting source gazettes to the reasoning nucleus.
                </p>
                <div style={{ padding: '14px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    RELEVANT SYSTEM
                  </span>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                    <strong>RegBrain & Marginalia:</strong> Hybrid Qdrant + BM25 reciprocal rank fusion pulling verified regulatory circulars.
                  </p>
                </div>
              </div>
            )}

            {/* Stage 3: Orchestration */}
            {currentStage === 3 && (
              <div className="narrative-stage-card">
                <span className="tech-tag cobalt" style={{ marginBottom: '16px' }}>
                  STAGE 03 / ORCHESTRATION
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: '16px',
                  }}
                >
                  Reasoning & Orchestration
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  Concentric mechanical rings rotate along orthogonal axes. Agents, tool-calling interfaces, multi-model cascades, and deterministic risk logic coordinate simultaneously to evaluate hypotheses without losing state.
                </p>
                <div style={{ padding: '14px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    RELEVANT SYSTEM
                  </span>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                    <strong>NEXUS & LEXIS-BHARAT:</strong> 15-node LangGraph state machines and multi-agent extraction pipelines.
                  </p>
                </div>
              </div>
            )}

            {/* Stage 4: Verification Gate */}
            {currentStage === 4 && (
              <div className="narrative-stage-card">
                <span className="tech-tag green" style={{ marginBottom: '16px' }}>
                  STAGE 04 / VERIFICATION
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: '16px',
                  }}
                >
                  The Verification Gate
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  A distinct mechanical iris collar closes tightly around the evidence bundle. Unsupported or ungrounded pathways terminate immediately. Verified routes lock into place with controlled green luminescence.
                </p>
                <div style={{ padding: '14px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    MECHANICAL RULE
                  </span>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                    Neural cross-encoder logit &gt; -1.5, lexical sequence match ≥ 0.35, and strict numeric consistency.
                  </p>
                </div>
              </div>
            )}

            {/* Stage 5: Action & Boundary */}
            {currentStage === 5 && (
              <div className="narrative-stage-card">
                <span className="tech-tag amber" style={{ marginBottom: '16px' }}>
                  STAGE 05 / ACTION
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: '16px',
                  }}
                >
                  Responsible Action
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  The structure resolves into a clear spatial hierarchy. An amber indicator projects forward, marking the human supervisor authorization boundary. Action is taken with verified evidence, complete audit trails, and zero guessing.
                </p>
                <div style={{ padding: '14px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                    RELEVANT SYSTEM
                  </span>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                    <strong>AegisGrid 2026:</strong> Supervisor approval barrier before evacuation dispatch.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofEngineContainer;
