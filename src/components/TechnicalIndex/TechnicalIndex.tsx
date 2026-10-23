import React from 'react';
import { TECHNICAL_PRACTICE } from '../../data/skills';

export const TechnicalIndex: React.FC = () => {
  return (
    <section id="practice" className="editorial-section" aria-labelledby="practice-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '22px' }}>
          <div className="section-index-badge">05 / TECHNICAL PRACTICE & REPERTOIRE</div>
          <h2
            id="practice-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Engineering Repertoire
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              marginTop: '6px',
              maxWidth: '600px',
            }}
          >
            A verified catalogue of toolchains, model orchestration frameworks, and system boundaries deployed across projects.
          </p>
        </div>

        {/* 6 Category Breakdown Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '18px',
          }}
        >
          {TECHNICAL_PRACTICE.map((category) => (
            <div
              key={category.title}
              className="paper-surface"
              style={{
                padding: '18px',
                background: 'var(--surface-paper)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ borderBottom: '1px solid var(--border-fine)', paddingBottom: '10px', marginBottom: '12px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  {category.title}
                </h3>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {category.subtitle}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                        {skill.name}
                      </strong>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.6875rem',
                          color: skill.level === 'Production' ? 'var(--color-cobalt)' : skill.level === 'Primary' ? 'var(--color-verification)' : 'var(--text-muted)',
                        }}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      {skill.context}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalIndex;
