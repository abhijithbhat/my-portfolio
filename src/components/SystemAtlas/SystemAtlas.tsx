import React, { useState } from 'react';
import { VERIFIED_PROJECTS, type AtlasNode } from '../../data/projects';
import { ExternalLink, ArrowRight, ShieldCheck, Cpu, UserCheck, Layers } from 'lucide-react';
import { GithubIcon } from '../Icons';

export const SystemAtlas: React.FC = () => {
  // Available systems for architectural deep-dive
  const atlasProjects = VERIFIED_PROJECTS.slice(0, 9);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(atlasProjects[0].id);

  const activeProject = atlasProjects.find((p) => p.id === selectedProjectId) || atlasProjects[0];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    activeProject.systemAtlas.nodes[0]?.id || ''
  );

  // If active project changed, default to its first node
  const activeNode: AtlasNode =
    activeProject.systemAtlas.nodes.find((n) => n.id === selectedNodeId) ||
    activeProject.systemAtlas.nodes[0];

  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const proj = atlasProjects.find((p) => p.id === projectId);
    if (proj && proj.systemAtlas.nodes.length > 0) {
      setSelectedNodeId(proj.systemAtlas.nodes[0].id);
    }
  };

  const getRoleBadge = (role: AtlasNode['role']) => {
    switch (role) {
      case 'source':
        return { label: 'SOURCE / CONTEXT', color: 'var(--text-secondary)', bg: 'var(--surface-secondary)', border: 'var(--border-fine)' };
      case 'reasoning':
        return { label: 'AI REASONING / MODEL', color: 'var(--color-cobalt)', bg: 'var(--surface-tint-cobalt)', border: 'rgba(49, 86, 200, 0.3)' };
      case 'verification':
        return { label: 'DETERMINISTIC VERIFICATION', color: 'var(--color-verification)', bg: 'var(--surface-tint-green)', border: 'rgba(84, 116, 90, 0.35)' };
      case 'action':
        return { label: 'HUMAN ACTION / BOUNDARY', color: 'var(--color-action)', bg: 'var(--surface-tint-amber)', border: 'rgba(169, 111, 54, 0.35)' };
      case 'storage':
        return { label: 'IMMUTABLE AUDIT / STORE', color: 'var(--text-primary)', bg: 'var(--surface-subtle)', border: 'var(--border-dark)' };
    }
  };

  const roleMeta = getRoleBadge(activeNode.role);

  return (
    <section id="system-atlas" className="editorial-section" aria-labelledby="atlas-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '24px' }}>
          <div className="section-index-badge">02 / ARCHITECTURAL OBSERVATORY</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2
                id="atlas-heading"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                The System Atlas
              </h2>
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: 'var(--text-secondary)',
                  marginTop: '6px',
                  maxWidth: '560px',
                }}
              >
                Choose a system. Inspect its underlying computational topology, verification gates, deterministic boundaries, and human sign-off constraints.
              </p>
            </div>

            {/* Quick Legend */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                padding: '6px 12px',
                background: 'var(--surface-paper)',
                border: '1px solid var(--border-fine)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--text-muted)' }} /> Context
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-cobalt)' }} /> AI Reasoning
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-verification)' }} /> Verification
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', background: 'var(--color-action)' }} /> Human Action
              </span>
            </div>
          </div>
        </div>

        {/* Project Selector Ribbon */}
        <div
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '8px',
            paddingBottom: '12px',
            marginBottom: '24px',
            borderBottom: '1px solid var(--border-fine)',
          }}
          role="tablist"
          aria-label="Engineered Systems"
        >
          {atlasProjects.map((p) => {
            const isSelected = p.id === activeProject.id;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${p.id}`}
                id={`tab-${p.id}`}
                onClick={() => handleSelectProject(p.id)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  padding: '7px 14px',
                  whiteSpace: 'nowrap',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--text-primary)' : 'var(--border-fine)',
                  background: isSelected ? 'var(--surface-paper)' : 'var(--surface-secondary)',
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: isSelected ? 'var(--shadow-paper)' : 'none',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <span style={{ opacity: isSelected ? 1 : 0.6 }}>{p.index}</span>
                <span style={{ fontWeight: isSelected ? 600 : 400 }}>{p.name}</span>
                {isSelected && (
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--color-cobalt)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active System Topology Workspace */}
        <div
          id={`panel-${activeProject.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeProject.id}`}
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(320px, 1fr)',
            gap: '32px',
            alignItems: 'start',
          }}
          className="atlas-workspace-grid"
        >
          {/* Left Column: Spatial Architecture Topology Flow */}
          <div
            className="paper-surface"
            style={{
              padding: 'clamp(16px, 2.5vw, 28px)',
              background: 'var(--surface-paper)',
              position: 'relative',
            }}
          >
            {/* Top metadata bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="tech-tag" style={{ marginRight: '8px' }}>
                  {activeProject.category}
                </span>
                <span className="tech-tag cobalt">
                  {activeProject.badge}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                  >
                    <GithubIcon size={13} /> Repo
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                  >
                    <ExternalLink size={13} /> Live
                  </a>
                )}
              </div>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                marginBottom: '16px',
                letterSpacing: '0.04em',
              }}
            >
              DATA PIPELINE: {activeProject.systemAtlas.flowLabel}
            </p>

            {/* Interactive Node Flowchart Sequence */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                position: 'relative',
              }}
            >
              {activeProject.systemAtlas.nodes.map((node, idx) => {
                const isNodeActive = node.id === activeNode.id;
                const nodeRoleMeta = getRoleBadge(node.role);

                return (
                  <div key={node.id} style={{ position: 'relative' }}>
                    {/* Connecting line to next node */}
                    {idx < activeProject.systemAtlas.nodes.length - 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: '23px',
                          top: '100%',
                          height: '8px',
                          width: '2px',
                          background: isNodeActive ? 'var(--color-cobalt)' : 'var(--border-fine)',
                          zIndex: 1,
                        }}
                      />
                    )}

                    {/* Node Button */}
                    <button
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '10px 14px',
                        background: isNodeActive ? nodeRoleMeta.bg : 'var(--surface-paper)',
                        border: '1px solid',
                        borderColor: isNodeActive ? nodeRoleMeta.color : 'var(--border-fine)',
                        boxShadow: isNodeActive ? 'var(--shadow-elevated)' : 'none',
                        cursor: 'pointer',
                        display: 'grid',
                        gridTemplateColumns: '28px 1fr auto',
                        gap: '12px',
                        alignItems: 'center',
                        transition: 'all var(--transition-fast)',
                      }}
                      aria-pressed={isNodeActive}
                    >
                      {/* Step index circular badge */}
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: isNodeActive ? nodeRoleMeta.color : 'var(--surface-secondary)',
                          color: isNodeActive ? '#FFFFFF' : 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        0{idx + 1}
                      </div>

                      {/* Node Title & Description Snippet */}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.9375rem',
                              fontWeight: 600,
                              color: 'var(--text-primary)',
                            }}
                          >
                            {node.label}
                          </span>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.6875rem',
                              padding: '2px 6px',
                              background: nodeRoleMeta.bg,
                              color: nodeRoleMeta.color,
                              border: `1px solid ${nodeRoleMeta.border}`,
                              borderRadius: '2px',
                              textTransform: 'uppercase',
                            }}
                          >
                            {node.role}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '0.8125rem',
                            color: 'var(--text-secondary)',
                            marginTop: '2px',
                            lineHeight: 1.4,
                          }}
                        >
                          {node.description}
                        </p>
                      </div>

                      {/* Right Indicator */}
                      <ArrowRight
                        size={16}
                        style={{
                          color: isNodeActive ? nodeRoleMeta.color : 'var(--text-muted)',
                          transform: isNodeActive ? 'translateX(3px)' : 'none',
                          transition: 'transform var(--transition-fast)',
                        }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Node Inspector & Concrete Verified Details */}
          <div
            className="paper-surface"
            style={{
              padding: 'clamp(16px, 2.5vw, 24px)',
              background: 'var(--surface-paper)',
              position: 'sticky',
              top: '90px',
            }}
          >
            {/* Inspector Header */}
            <div style={{ borderBottom: '1px solid var(--border-fine)', paddingBottom: '12px', marginBottom: '16px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.08em',
                  color: roleMeta.color,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '8px',
                }}
              >
                {activeNode.role === 'verification' ? (
                  <ShieldCheck size={14} />
                ) : activeNode.role === 'reasoning' ? (
                  <Cpu size={14} />
                ) : activeNode.role === 'action' ? (
                  <UserCheck size={14} />
                ) : (
                  <Layers size={14} />
                )}
                <span>COMPONENT INSPECTOR</span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  fontWeight: 500,
                  lineHeight: 1.25,
                }}
              >
                {activeNode.label}
              </h3>
            </div>

            {/* Architectural Role Badge */}
            <div style={{ marginBottom: '16px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  padding: '4px 10px',
                  background: roleMeta.bg,
                  color: roleMeta.color,
                  border: `1px solid ${roleMeta.border}`,
                  display: 'inline-block',
                }}
              >
                {roleMeta.label}
              </span>
            </div>

            {/* Deep Description */}
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--text-primary)',
                lineHeight: 1.6,
                marginBottom: '20px',
              }}
            >
              {activeNode.description}
            </p>

            {/* Concrete Mathematical Rule or Threshold */}
            {activeNode.metricOrRule && (
              <div
                style={{
                  background: 'var(--surface-secondary)',
                  border: '1px solid var(--border-fine)',
                  padding: '12px 14px',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  FORMULA / BOUNDARY CONSTRAINT
                </span>
                <code
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--text-primary)',
                    wordBreak: 'break-word',
                  }}
                >
                  {activeNode.metricOrRule}
                </code>
              </div>
            )}

            {/* Source Code File Reference */}
            {activeNode.codeReference && (
              <div style={{ marginBottom: '16px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  VERIFIED IMPLEMENTATION
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    color: 'var(--color-cobalt)',
                    background: 'var(--surface-tint-cobalt)',
                    padding: '3px 8px',
                    border: '1px solid rgba(49, 86, 200, 0.2)',
                    display: 'inline-block',
                  }}
                >
                  {activeNode.codeReference}
                </span>
              </div>
            )}

            {/* Inputs & Outputs Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-fine)' }}>
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  INPUTS
                </span>
                {activeNode.inputs?.map((inp, i) => (
                  <div
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.4,
                    }}
                  >
                    • {inp}
                  </div>
                ))}
              </div>

              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--text-muted)',
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  OUTPUTS
                </span>
                {activeNode.outputs?.map((out, i) => (
                  <div
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.4,
                    }}
                  >
                    • {out}
                  </div>
                ))}
              </div>
            </div>

            {/* Jump to Case Study Button */}
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-fine)' }}>
              <a
                href={`#case-study-${activeProject.id}`}
                className="btn-editorial"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Read Case Study Evidence <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SystemAtlas;
