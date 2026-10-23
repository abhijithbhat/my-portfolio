import React, { useState, useMemo } from 'react';
import { VERIFIED_PROJECTS, CATEGORIES } from '../../data/projects';
import { Search, ExternalLink, RotateCcw } from 'lucide-react';
import { GithubIcon } from '../Icons';

export const ProjectIndex: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProjects = useMemo(() => {
    return VERIFIED_PROJECTS.filter((proj) => {
      // Category match
      const categoryMatch =
        selectedCategory === 'all' || proj.categorySlug === selectedCategory;

      // Query match (name, description, problem, tech stack)
      const q = searchQuery.toLowerCase().trim();
      if (!q) return categoryMatch;

      const textMatch =
        proj.name.toLowerCase().includes(q) ||
        proj.shortDesc.toLowerCase().includes(q) ||
        proj.problem.toLowerCase().includes(q) ||
        proj.category.toLowerCase().includes(q) ||
        proj.techStack.some((t) => t.toLowerCase().includes(q));

      return categoryMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="project-index" className="editorial-section" aria-labelledby="index-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '22px' }}>
          <div className="section-index-badge">04 / VERIFIED REPOSITORY CATALOGUE</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2
                id="index-heading"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                Complete Works Index
              </h2>
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: 'var(--text-secondary)',
                  marginTop: '6px',
                  maxWidth: '560px',
                }}
              >
                Every project grounded in audited public repositories, verified commit trees, and live deployments.
              </p>
            </div>

            {/* Total verified count badge */}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                padding: '5px 12px',
                background: 'var(--surface-paper)',
                border: '1px solid var(--border-fine)',
              }}
            >
              SHOWING {filteredProjects.length} OF {VERIFIED_PROJECTS.length} VERIFIED SYSTEMS
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            marginBottom: '20px',
          }}
        >
          {/* Text Search Input */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '640px',
            }}
          >
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by system name, problem, or technology (e.g. Qdrant, WebRTC, LangGraph)..."
              style={{
                width: '100%',
                padding: '12px 16px 12px 46px',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9375rem',
                background: 'var(--surface-paper)',
                border: '1px solid var(--border-fine)',
                color: 'var(--text-primary)',
                outline: 'none',
                boxShadow: 'var(--shadow-paper)',
              }}
              aria-label="Filter project index"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  fontSize: '0.8125rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
            }}
            role="group"
            aria-label="Category filters"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    padding: '6px 12px',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--text-primary)' : 'var(--border-fine)',
                    background: isSelected ? 'var(--text-primary)' : 'var(--surface-paper)',
                    color: isSelected ? 'var(--surface-paper)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all var(--transition-fast)',
                  }}
                  aria-pressed={isSelected}
                >
                  <span>{cat.label}</span>
                  <span style={{ opacity: 0.65 }}>({cat.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Table Rows */}
        {filteredProjects.length > 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderTop: '1px solid var(--border-fine)',
            }}
          >
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '60px minmax(180px, 1.2fr) minmax(260px, 2fr) minmax(160px, 1fr) auto',
                  gap: '16px',
                  padding: '12px 14px',
                  borderBottom: '1px solid var(--border-fine)',
                  alignItems: 'center',
                  background: 'transparent',
                  transition: 'background var(--transition-fast)',
                }}
                className="project-index-row"
              >
                {/* Index */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {p.index}
                </div>

                {/* Name & Category */}
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.1rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      marginBottom: '2px',
                    }}
                  >
                    {p.name}
                  </h4>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--text-secondary)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {p.category}
                  </span>
                </div>

                {/* Short Description & Problem */}
                <div>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {p.shortDesc}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {p.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="tech-tag" style={{ fontSize: '0.6875rem', padding: '2px 6px' }}>
                      {tech}
                    </span>
                  ))}
                  {p.techStack.length > 3 && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.6875rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      +{p.techStack.length - 3}
                    </span>
                  )}
                </div>

                {/* Actions (Repo & Live) */}
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                      style={{ padding: '6px 10px', fontSize: '0.75rem' }}
                      title={`View ${p.name} repository`}
                    >
                      <GithubIcon size={13} />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial"
                      style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                      title={`Open ${p.name} live deployment`}
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div
            style={{
              padding: '64px 32px',
              textAlign: 'center',
              background: 'var(--surface-paper)',
              border: '1px solid var(--border-fine)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                marginBottom: '8px',
              }}
            >
              No systems match your filter "{searchQuery}".
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Try searching by technology like "Qdrant", "WebRTC", "FastAPI", or "LangGraph".
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="btn-editorial"
            >
              <RotateCcw size={14} /> Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectIndex;
