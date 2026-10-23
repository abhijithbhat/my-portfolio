import React from 'react';
import { VERIFIED_PROJECTS } from '../../data/projects';
import { CheckCircle2, ShieldAlert, Cpu, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../Icons';

export const CaseStudies: React.FC = () => {
  const featured = VERIFIED_PROJECTS.filter((p) => p.featured);

  return (
    <section id="case-studies" className="editorial-section" aria-labelledby="case-studies-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '28px' }}>
          <div className="section-index-badge">03 / FEATURED CASE STUDIES</div>
          <h2
            id="case-studies-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Systems in Practice
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              marginTop: '6px',
              maxWidth: '640px',
            }}
          >
            Engineering depth across self-verifying RAG, autonomous agents, asymmetric safety benchmarks, resilient WebRTC, and large-scale entity resolution.
          </p>
        </div>

        {/* Featured Studies List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* =================================================================
              1. REGBRAIN — Regulatory Evidence Spread
              ================================================================= */}
          {(() => {
            const rb = featured.find((p) => p.id === 'regbrain')!;
            return (
              <article
                id="case-study-regbrain"
                className="paper-surface"
                style={{
                  padding: 'clamp(18px, 2.5vw, 32px)',
                  background: 'var(--surface-paper)',
                  border: '1px solid var(--border-fine)',
                  position: 'relative',
                }}
              >
                {/* Header ribbon */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
                  <div>
                    <span className="tech-tag cobalt" style={{ marginBottom: '6px' }}>
                      PROJECT {rb.index} · REGULATORY INTELLIGENCE
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                        fontWeight: 400,
                        lineHeight: 1.15,
                        marginTop: '4px',
                      }}
                    >
                      {rb.name} — Self-Verifying RAG for RBI Compliance
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {rb.githubUrl && (
                      <a href={rb.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        <GithubIcon size={14} /> Repository
                      </a>
                    )}
                    {rb.liveUrl && (
                      <a href={rb.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial">
                        Live System <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Subtitle / Core Idea */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '840px', marginBottom: '18px' }}>
                  {rb.problem}
                </p>

                {/* Asymmetric 2-Column Editorial Spread */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.2fr) minmax(320px, 1fr)',
                    gap: '24px',
                    marginBottom: '24px',
                  }}
                  className="editorial-grid-spread"
                >
                  {/* Left: Engineering Decision & Dual-Gate Architecture */}
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '12px', fontWeight: 500 }}>
                      The Dual-Gate Verification Pipeline
                    </h4>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>
                      Unlike standard RAG architectures that blindly trust generative outputs, RegBrain decomposes each synthesized answer into atomic propositions and runs them through a dual-gate pipeline before response delivery:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div style={{ padding: '16px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <CheckCircle2 size={16} color="var(--color-verification)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>GATE 1: LEXICAL & NUMERICAL BOUNDARY</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                          Strict keyword overlap (KW ≥ 0.60), sequence match (Seq ≥ 0.35), and 100% numerical consistency (every numeric percentage or crore threshold must exist verbatim in the source passage).
                        </p>
                      </div>

                      <div style={{ padding: '16px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <CheckCircle2 size={16} color="var(--color-cobalt)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>GATE 2: NEURAL CROSS-ENCODER ENTAILMENT</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                          Evaluates sentence-level neural cross-encoder relevance (<code>Xenova/ms-marco-MiniLM-L-6-v2</code>) requiring positive relevance logits (&gt; -1.5, with an observed average of +8.75) against source text.
                        </p>
                      </div>

                      <div style={{ padding: '16px', background: 'var(--surface-tint-amber)', border: '1px solid rgba(169, 111, 54, 0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <ShieldAlert size={16} color="var(--color-action)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-action)' }}>CONTROLLED ABSTENTION GUARDRAIL</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                          Safely abstains whenever confidence falls below 33% or zero claims are grounded. In our benchmark, 11 of 38 questions were safely abstained rather than hallucinated.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Official Evaluation Benchmark Results Table */}
                  <div style={{ background: 'var(--surface-secondary)', padding: '24px', border: '1px solid var(--border-fine)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em' }}>
                        OFFICIAL BENCHMARK EVALUATION (38 QUERIES)
                      </span>
                      <span className="tech-tag green">RAGAS SUITE</span>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)', textAlign: 'left', color: 'var(--text-muted)' }}>
                          <th style={{ paddingBottom: '8px' }}>METRIC</th>
                          <th style={{ paddingBottom: '8px' }}>REGBRAIN</th>
                          <th style={{ paddingBottom: '8px' }}>NAIVE RAG</th>
                          <th style={{ paddingBottom: '8px', textAlign: 'right' }}>DELTA</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Hallucination Rate</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>0.0%</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>2.9%</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>-2.9%</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Context Recall</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>0.7500</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>0.5000</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>+25.0 pts</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Verified Citations</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>4.04 / ans</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>1.71</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>+2.33</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Faithfulness (Ans)</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>1.0000</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>0.9786</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>+0.0214</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px 0' }}>Answer Rate</td>
                          <td style={{ padding: '8px 0', fontWeight: 600 }}>71.1% (27/38)</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>100.0%</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-action)' }}>11 Abstentions</td>
                        </tr>
                      </tbody>
                    </table>

                    <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-fine)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <em>Note on Evaluation:</em> Naive baseline generated 100% answers with unchecked hallucination risks. RegBrain correctly refused 11 questions where evidence was incomplete.
                    </div>
                  </div>
                </div>

                {/* Tech Pills Footer */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '8px' }}>
                    VERIFIED STACK:
                  </span>
                  {rb.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })()}

          {/* =================================================================
              2. AEGISGRID 2026 — Stadium Spatial Topology & Decision Support
              ================================================================= */}
          {(() => {
            const ag = featured.find((p) => p.id === 'aegisgrid')!;
            return (
              <article
                id="case-study-aegisgrid"
                className="paper-surface"
                style={{
                  padding: 'clamp(18px, 2.5vw, 32px)',
                  background: 'var(--surface-paper)',
                  border: '1px solid var(--border-fine)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
                  <div>
                    <span className="tech-tag green" style={{ marginBottom: '6px' }}>
                      PROJECT {ag.index} · DECISION SYSTEMS & HYBRID AI
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                        fontWeight: 400,
                        lineHeight: 1.15,
                        marginTop: '4px',
                      }}
                    >
                      {ag.name} — Stadium Safety Decision Support
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {ag.githubUrl && (
                      <a href={ag.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        <GithubIcon size={14} /> Repository
                      </a>
                    )}
                    {ag.liveUrl && (
                      <a href={ag.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial">
                        Cloud Run Live <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '840px', marginBottom: '18px' }}>
                  {ag.problem}
                </p>

                {/* Important Disclaimer Alert as mandated in prompt */}
                <div
                  style={{
                    background: 'var(--surface-secondary)',
                    borderLeft: '3px solid var(--color-action)',
                    padding: '10px 14px',
                    marginBottom: '20px',
                    fontSize: '0.8125rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  <strong>ENGINEERING SCOPE:</strong> AegisGrid uses a synthetic venue demonstration environment. It is an explainable decision-support copilot, not a live biometric surveillance system. It does not autonomously dispatch personnel without supervisor sign-off.
                </div>

                {/* Hybrid Architecture Matrix: Deterministic Code vs. Gemini */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '18px',
                    marginBottom: '24px',
                  }}
                  className="editorial-grid-2"
                >
                  <div style={{ padding: '24px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <CheckCircle2 size={16} color="var(--color-verification)" />
                      <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600 }}>
                        DETERMINISTIC CODE OWNS
                      </h4>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>• 0–100 risk arithmetic and multi-factor breakdown</li>
                      <li>• Binary-heap ordering for priority alert queues</li>
                      <li>• Dynamic Dijkstra routing with hazardous edge penalties</li>
                      <li>• Server-set audit actors and cryptographically logged events</li>
                      <li>• Strict runtime schema validation and source ID checks</li>
                    </ul>
                  </div>

                  <div style={{ padding: '24px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                      <Cpu size={16} color="var(--color-cobalt)" />
                      <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', fontWeight: 600 }}>
                        GEMINI REASONING OWNS
                      </h4>
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>• Interpreting messy, multilingual witness statements</li>
                      <li>• Identifying cross-language duplicate incident reports</li>
                      <li>• Synthesizing conflicting reports without inventing facts</li>
                      <li>• Drafting urgency- and audience-aware announcements</li>
                      <li>• Formulating minimum high-value clarifying questions</li>
                    </ul>
                  </div>
                </div>

                {/* Verified Test Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                  {ag.measuredResults.map((res, i) => (
                    <div key={i} style={{ padding: '16px', background: 'var(--surface-paper)', border: '1px solid var(--border-fine)' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                        {res.label}
                      </span>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                        {res.value}
                      </span>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
                        {res.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '8px' }}>
                    VERIFIED STACK:
                  </span>
                  {ag.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })()}

          {/* =================================================================
              3. MARGINALIA — Autonomous Research Digest & Claim Verifier
              ================================================================= */}
          {(() => {
            const mg = featured.find((p) => p.id === 'marginalia')!;
            return (
              <article
                id="case-study-marginalia"
                className="paper-surface"
                style={{
                  padding: 'clamp(18px, 2.5vw, 32px)',
                  background: 'var(--surface-paper)',
                  border: '1px solid var(--border-fine)',
                  position: 'relative',
                }}
              >
                {/* Header ribbon */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '18px' }}>
                  <div>
                    <span className="tech-tag cobalt" style={{ marginBottom: '6px' }}>
                      PROJECT {mg.index} · AUTONOMOUS RESEARCH & CLAIM VERIFICATION
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                        fontWeight: 400,
                        lineHeight: 1.15,
                        marginTop: '4px',
                      }}
                    >
                      {mg.name} — Autonomous arXiv Digest & Claim Verifier
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {mg.githubUrl && (
                      <a href={mg.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        <GithubIcon size={14} /> Repository
                      </a>
                    )}
                    {mg.liveUrl && (
                      <a href={mg.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial">
                        Render Dashboard <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Subtitle / Core Idea */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '840px', marginBottom: '18px' }}>
                  {mg.problem}
                </p>

                {/* Asymmetric 2-Column Editorial Spread */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.2fr) minmax(320px, 1fr)',
                    gap: '24px',
                    marginBottom: '24px',
                  }}
                  className="editorial-grid-spread"
                >
                  {/* Left: Engineering Decision & Dual-Gate Architecture */}
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '10px', fontWeight: 500 }}>
                      The Dual-Gate Autonomous Architecture
                    </h4>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>
                      Rather than trusting LLMs to autocomplete academic digests, Marginalia enforces deterministic scoring and vector claim verification against the researcher's personal ground-truth notes:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <div style={{ padding: '16px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <CheckCircle2 size={16} color="var(--color-verification)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>GATE 1: WORD-BOUNDARY REGEX SCORING</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                          Evaluates domain keyword density with strict word-boundary matching (<code>\b...</code> in <code>scoring.py</code>), eliminating substring false positives across dense arXiv mathematical abstracts.
                        </p>
                      </div>

                      <div style={{ padding: '16px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <CheckCircle2 size={16} color="var(--color-cobalt)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>GATE 2: QDRANT VECTOR CLAIM VERIFICATION</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: 0 }}>
                          Encodes synthesized claims into vector embeddings (<code>sentence-transformers/all-MiniLM-L6-v2</code>) and computes cosine similarity against personal note embeddings in Qdrant Cloud. Claims below 0.50 are explicitly labeled <code>REJECTED</code>.
                        </p>
                      </div>

                      <div style={{ padding: '16px', background: 'var(--surface-tint-amber)', border: '1px solid rgba(169, 111, 54, 0.3)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                          <ShieldAlert size={16} color="var(--color-action)" />
                          <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', color: 'var(--color-action)' }}>FASTMCP & HUMAN-IN-THE-LOOP TRIAGE</strong>
                        </div>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', margin: 0 }}>
                          Standardized Model Context Protocol server exposes verified research tools to Llama 3 agents, presenting accepted digests to an interactive triage dashboard on Render for final researcher sign-off.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Official Evaluation Benchmark Results Table */}
                  <div style={{ background: 'var(--surface-secondary)', padding: '24px', border: '1px solid var(--border-fine)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.06em' }}>
                        OFFICIAL BENCHMARK EVALUATION (SYNTHETIC EVALS)
                      </span>
                      <span className="tech-tag cobalt">FAST-MCP SUITE</span>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)', textAlign: 'left', color: 'var(--text-muted)' }}>
                          <th style={{ paddingBottom: '8px' }}>METRIC</th>
                          <th style={{ paddingBottom: '8px' }}>MARGINALIA</th>
                          <th style={{ paddingBottom: '8px' }}>UNCHECKED LLM</th>
                          <th style={{ paddingBottom: '8px', textAlign: 'right' }}>RESULT</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Precision</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>100.0%</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>42.0%</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>0 False Decoys</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Recall</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>100.0%</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>60.0%</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>100% Coverage</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Decoy Rejection</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>100% (10/10)</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>0% (Unchecked)</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>Caught All Decoys</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border-fine)' }}>
                          <td style={{ padding: '8px 0' }}>Claim Cosine Sim</td>
                          <td style={{ padding: '8px 0', color: 'var(--color-verification)', fontWeight: 600 }}>≥ 0.50 Gate</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>Unverified</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-verification)' }}>Claims &lt; 0.50 Rejected</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '8px 0' }}>Human Sign-Off</td>
                          <td style={{ padding: '8px 0', fontWeight: 600 }}>Dashboard Triage</td>
                          <td style={{ padding: '8px 0', color: 'var(--text-muted)' }}>Blind Autocomplete</td>
                          <td style={{ padding: '8px 0', textAlign: 'right', color: 'var(--color-action)' }}>Human-in-the-Loop</td>
                        </tr>
                      </tbody>
                    </table>

                    <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-fine)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <em>Note on Evaluation:</em> 10-paper synthetic benchmark (<code>evals/test_precision_recall.py</code>) stress-testing regex scoring and Qdrant vector claim verification against adversarial off-topic papers.
                    </div>
                  </div>
                </div>

                {/* 4 Measured Results Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
                  {mg.measuredResults.map((res, i) => (
                    <div key={i} style={{ padding: '16px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                        {res.label}
                      </span>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                        {res.value}
                      </span>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.4 }}>
                        {res.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tech Pills Footer */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '8px' }}>
                    VERIFIED STACK:
                  </span>
                  {mg.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })()}

          {/* =================================================================
              4. TELETHREAD & CONTENTGUARD & AMAZON ML (Compact Editorial Showcase)
              ================================================================= */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '20px',
            }}
          >
            {/* TeleThread */}
            {(() => {
              const tt = featured.find((p) => p.id === 'telethread')!;
              return (
                <article
                  id="case-study-telethread"
                  className="paper-surface"
                  style={{
                    padding: '20px',
                    background: 'var(--surface-paper)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span className="tech-tag amber" style={{ marginBottom: '6px' }}>
                      PROJECT {tt.index} · RESILIENT REAL-TIME NETWORKING
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 400, marginTop: '4px', marginBottom: '8px' }}>
                      {tt.name}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
                      {tt.problem}
                    </p>

                    <div style={{ padding: '12px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)', marginBottom: '14px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                        4-TIER WEBRTC STATE MACHINE
                      </span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-action)' }}>
                        0 Restarts · Case TT-101
                      </strong>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
                        Shifts from HD video (≥300 kbps) down to audio-only, Opus 12kbps vitals, and offline IndexedDB outbox.
                      </p>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {tt.techStack.map((t) => (
                        <span key={t} className="tech-tag" style={{ fontSize: '0.6875rem', padding: '2px 6px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {tt.githubUrl && (
                        <a href={tt.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ fontSize: '0.75rem', padding: '5px 12px' }}>
                          <GithubIcon size={13} /> Repo
                        </a>
                      )}
                      {tt.liveUrl && (
                        <a href={tt.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial" style={{ fontSize: '0.75rem', padding: '5px 12px' }}>
                          Live App <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* ContentGuard (OpenEnv) */}
            {(() => {
              const cg = featured.find((p) => p.id === 'openenv-contentguard')!;
              return (
                <article
                  id="case-study-openenv-contentguard"
                  className="paper-surface"
                  style={{
                    padding: '20px',
                    background: 'var(--surface-paper)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span className="tech-tag green" style={{ marginBottom: '6px' }}>
                      PROJECT {cg.index} · AI SAFETY & ADVERSARIAL EVAL
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 400, marginTop: '4px', marginBottom: '8px' }}>
                      {cg.name} — OpenEnv v1.0
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
                      {cg.problem}
                    </p>

                    <div style={{ padding: '12px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)', marginBottom: '14px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                        ASYMMETRIC SEVERITY REWARD MATRIX
                      </span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-cobalt)' }}>
                        0.0 vs. 0.45 Loss Asymmetry
                      </strong>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
                        Letting hate speech through receives zero reward (0.0). Removing satirical testimony preserves partial credit (0.45).
                      </p>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {cg.techStack.map((t) => (
                        <span key={t} className="tech-tag" style={{ fontSize: '0.6875rem', padding: '2px 6px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {cg.githubUrl && (
                        <a href={cg.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ fontSize: '0.75rem', padding: '5px 12px' }}>
                          <GithubIcon size={13} /> Repo
                        </a>
                      )}
                      {cg.liveUrl && (
                        <a href={cg.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-editorial" style={{ fontSize: '0.75rem', padding: '5px 12px' }}>
                          Hugging Face Space <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })()}

            {/* Amazon ML Challenge 2026 */}
            {(() => {
              const amz = featured.find((p) => p.id === 'amazon-ml-2026')!;
              return (
                <article
                  id="case-study-amazon-ml-2026"
                  className="paper-surface"
                  style={{
                    padding: '20px',
                    background: 'var(--surface-paper)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span className="tech-tag amber" style={{ marginBottom: '6px' }}>
                      PROJECT {amz.index} · SCALE ENTITY RESOLUTION
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 400, marginTop: '4px', marginBottom: '8px' }}>
                      {amz.name}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
                      Multi-source entity resolution across 1,732,544 S1 reference entities in US, India, and France with zero common IDs.
                    </p>

                    <div style={{ padding: '12px', background: 'var(--surface-secondary)', border: '1px solid var(--border-fine)', marginBottom: '14px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                        OFFICIAL LEADERBOARD SCORE
                      </span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-action)' }}>
                        Macro F0.5 = 0.708 (Recall: 93.86%)
                      </strong>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
                        Search space reduced by &gt; 99.99% with 228,166 singletons preserved with zero false merges.
                      </p>
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {amz.techStack.map((t) => (
                        <span key={t} className="tech-tag" style={{ fontSize: '0.6875rem', padding: '2px 6px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    {amz.githubUrl && (
                      <a href={amz.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ fontSize: '0.75rem', padding: '5px 12px' }}>
                        <GithubIcon size={13} /> Competition Repo
                      </a>
                    )}
                  </div>
                </article>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
