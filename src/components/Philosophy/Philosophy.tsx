import React from 'react';
import { SYSTEM_PRINCIPLES } from '../../data/principles';
import { ArrowRight } from 'lucide-react';

export const Philosophy: React.FC = () => {
  return (
    <section id="principles" className="editorial-section" aria-labelledby="principles-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '56px' }}>
          <div className="section-index-badge">04 / ENGINEERING DOCTRINE</div>
          <h2
            id="principles-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 4vw, 3.75rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            How I Think About Systems
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--text-secondary)',
              marginTop: '10px',
              maxWidth: '620px',
            }}
          >
            Four core principles forged across hackathons, production pipelines, adversarial benchmarks, and real-world system failures.
          </p>
        </div>

        {/* 4 Architectural Principle Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {SYSTEM_PRINCIPLES.map((item) => (
            <article
              key={item.number}
              className="paper-surface"
              style={{
                padding: '32px 28px',
                background: 'var(--surface-paper)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: item.number === '01' ? 'var(--color-cobalt)' : item.number === '02' ? 'var(--color-verification)' : item.number === '03' ? 'var(--color-cobalt)' : 'var(--color-action)',
                    display: 'block',
                    marginBottom: '12px',
                  }}
                >
                  PRINCIPLE {item.number}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 500,
                    lineHeight: 1.25,
                    marginBottom: '14px',
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    lineHeight: 1.55,
                    marginBottom: '16px',
                  }}
                >
                  "{item.statement}"
                </p>

                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.elaboration}
                </p>
              </div>

              {/* Anchor to Real Project */}
              <div
                style={{
                  marginTop: '28px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-fine)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6875rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  PROVEN IN PROJECT:
                </span>
                <a
                  href={`#case-study-${item.projectAnchor.projectId}`}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: 'var(--color-cobalt)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  {item.projectAnchor.projectName} <ArrowRight size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
