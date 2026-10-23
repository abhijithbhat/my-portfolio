import React from 'react';
import { TIMELINE_ENTRIES } from '../../data/timeline';
import { ExternalLink, Calendar } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section id="timeline" className="editorial-section" aria-labelledby="timeline-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '22px' }}>
          <div className="section-index-badge">06 / COMPETITION & ENGINEERING RECORD</div>
          <h2
            id="timeline-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Engineering Milestones
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              marginTop: '6px',
              maxWidth: '600px',
            }}
          >
            Competitive engineering, national hackathons, and AI research milestones solved under tight timelines with Team AlgoRythms.
          </p>
        </div>

        {/* Timeline Stream */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            position: 'relative',
          }}
        >
          {TIMELINE_ENTRIES.map((entry) => (
            <div
              key={entry.id}
              className="paper-surface timeline-item-grid"
              style={{
                padding: '16px 20px',
                background: 'var(--surface-paper)',
                display: 'grid',
                gridTemplateColumns: '170px 1fr',
                gap: '18px',
                alignItems: 'start',
              }}
            >
              {/* Date & Category Column */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '6px',
                  }}
                >
                  <Calendar size={13} /> {entry.dateStr}
                </span>

                <span
                  className={`tech-tag ${
                    entry.category === 'Competition'
                      ? 'cobalt'
                      : entry.category === 'Certification'
                      ? 'amber'
                      : 'green'
                  }`}
                  style={{ fontSize: '0.6875rem' }}
                >
                  {entry.category}
                </span>

                {entry.badge && (
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: 'var(--color-cobalt)',
                      marginTop: '10px',
                    }}
                  >
                    {entry.badge}
                  </div>
                )}
              </div>

              {/* Event Content Column */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.35rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {entry.title}
                    </h3>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {entry.organizer} · {entry.role}
                    </span>
                  </div>

                  {entry.link && (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                      style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                    >
                      Inspect Code <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
                  {entry.summary}
                </p>

                {/* Bullet highlights */}
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {entry.technicalHighlights.map((hl, i) => (
                    <li
                      key={i}
                      style={{
                        fontSize: '0.8125rem',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '8px',
                      }}
                    >
                      <span style={{ color: 'var(--color-cobalt)', fontFamily: 'var(--font-mono)' }}>→</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
