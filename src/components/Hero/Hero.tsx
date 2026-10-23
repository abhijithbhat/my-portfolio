import React from 'react';
import { ArrowDown, Cpu, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '82vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '80px',
        paddingBottom: '36px',
        borderBottom: '1px solid var(--border-fine)',
        background: 'radial-gradient(ellipse at 70% 30%, rgba(255, 255, 255, 0.7) 0%, rgba(246, 245, 240, 1) 70%)',
      }}
      aria-label="Portfolio Introduction"
    >
      <div className="site-container" style={{ width: '100%' }}>
        {/* Top Architectural Metadata Rule */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            borderBottom: '1px solid var(--border-fine)',
            paddingBottom: '12px',
            marginBottom: '28px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.06em',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', background: 'var(--color-cobalt)', display: 'inline-block' }} />
            <span>AI / ML ENGINEERING</span>
            <span>·</span>
            <span>AJIET (VTU) 8.7 CGPA</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span>MANGALURU, INDIA</span>
            <span>·</span>
            <span>BUILDING SYSTEMS, NOT JUST PROMPTS</span>
          </div>
        </div>

        {/* Hero Editorial Composition */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(280px, 1fr)',
            gap: '36px',
            alignItems: 'center',
          }}
          className="hero-grid-split"
        >
          {/* Left Column: Bold Display Typography */}
          <div>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)',
                fontWeight: 400,
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
                marginBottom: '20px',
              }}
            >
              Intelligence,
              <br />
              <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--color-cobalt)' }}>
                Engineered.
              </span>
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.15rem, 1.8vw, 1.5rem)',
                fontWeight: 400,
                color: 'var(--text-primary)',
                lineHeight: 1.35,
                maxWidth: '640px',
                marginBottom: '12px',
              }}
            >
              "I build systems that turn uncertain signals into evidence-backed action."
            </p>

            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8125rem',
                color: 'var(--color-verification)',
                letterSpacing: '0.05em',
                marginBottom: '18px',
              }}
            >
              RETRIEVAL. REASONING. VERIFICATION. ACTION.
            </p>

            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '540px',
                marginBottom: '26px',
              }}
            >
              AI/ML engineering across self-verifying RAG, autonomous agent orchestration, adversarial safety benchmarks, resilient WebRTC, and large-scale entity resolution.
            </p>

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#proof-engine" className="btn-editorial" style={{ padding: '9px 18px', fontSize: '0.8125rem' }}>
                Actuate Proof Engine <ArrowDown size={14} />
              </a>
              <a href="#system-atlas" className="btn-ghost" style={{ padding: '9px 18px', fontSize: '0.8125rem' }}>
                Explore System Atlas <ArrowRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Highlights Card */}
          <div
            className="paper-surface"
            style={{
              padding: 'clamp(20px, 2.5vw, 28px)',
              background: 'var(--surface-paper)',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              <Cpu size={14} color="var(--color-cobalt)" />
              <span>THE UNDERLYING PHILOSOPHY</span>
            </div>

            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-primary)',
                lineHeight: 1.6,
                marginBottom: '20px',
              }}
            >
              Most developer portfolios display finished products. This portfolio reveals the underlying engineering mechanisms that make those products work.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>A signal becomes a representation.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-cobalt)', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Representations form a connected system.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-verification)', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Evidence passes through verification gates.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-action)', borderRadius: '50%' }} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Humans act on what the system establishes.</span>
              </div>
            </div>

            <div
              style={{
                marginTop: '28px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-fine)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>16 VERIFIED SYSTEMS</span>
              <span style={{ color: 'var(--color-verification)' }}>100% REPOSITORY AUDITED</span>
            </div>
          </div>
        </div>

        {/* Scroll Cue Indicator */}
        <div
          style={{
            marginTop: '28px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          <span style={{ width: '32px', height: '1px', background: 'var(--border-fine)' }} />
          <span>SCROLL DOWN TO ENGAGE 3D SCULPTURE</span>
          <ArrowDown size={13} style={{ animation: 'bounce 2s infinite' }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
