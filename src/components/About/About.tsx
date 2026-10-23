import React from 'react';
import { GraduationCap, Award, MapPin, Terminal, BookOpen, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="editorial-section" aria-labelledby="about-heading">
      <div className="site-container">
        {/* Section Header */}
        <div style={{ marginBottom: '22px' }}>
          <div className="section-index-badge">07 / ACADEMIC BACKGROUND & IDENTITY</div>
          <h2
            id="about-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Behind the Systems
          </h2>
        </div>

        {/* 2-Column Asymmetric Profile Spread */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(320px, 1fr)',
            gap: '24px',
            alignItems: 'start',
          }}
          className="about-grid-spread"
        >
          {/* Left Column: Personal Statement */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
                fontWeight: 400,
                color: 'var(--text-primary)',
                lineHeight: 1.5,
                marginBottom: '16px',
              }}
            >
              "I'm an AI/ML engineering student interested in the engineering behind intelligent systems — from retrieval and tool orchestration to verification, evaluation, and reliable execution."
            </p>

            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p>
                I'd rather ship a working multi-agent system or solve an entity-resolution pipeline under a competition deadline than write another generic to-do list tutorial. Most of what I know, I learned by building it under real pressure: WhatsApp-based LangGraph state machines, self-verifying RAG over Reserve Bank of India circulars, and late nights collaborating with <strong>Team AlgoRythms</strong>.
              </p>
              <p>
                I use Python and Flutter to build fast, and I use AI/ML to tackle the harder challenge: getting systems to reason reliably and fail safely. What interests me most is the engineering difference between a model that merely outputs plausible text, and a system whose claims can be mathematically verified, audited, and constrained.
              </p>
              <p>
                Off the keyboard: avid cricket enthusiast, follower of story-driven interactive fiction, and regular reader of daily arXiv preprints and Hugging Face daily research papers.
              </p>
            </div>

            {/* Current Daily Practice Badges */}
            <div
              style={{
                marginTop: '20px',
                padding: '14px 16px',
                background: 'var(--surface-paper)',
                border: '1px solid var(--border-fine)',
                boxShadow: 'var(--shadow-paper)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                  color: 'var(--text-muted)',
                  display: 'block',
                  marginBottom: '8px',
                }}
              >
                CURRENT DAILY REGIMEN & STUDY
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8125rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Terminal size={14} color="var(--color-cobalt)" />
                  <span><strong>NeetCode 150/250</strong> — Systematically advancing data structures & algorithms.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={14} color="var(--color-verification)" />
                  <span><strong>Daily Research Papers</strong> — arXiv, Hugging Face Daily Papers (multi-agent & grounding).</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Heart size={14} color="var(--color-action)" />
                  <span><strong>Team AlgoRythms</strong> — Core competitive hackathon collaboration squad.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Academic & Verification Dossier */}
          <div
            className="paper-surface"
            style={{
              padding: '20px',
              background: 'var(--surface-paper)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'var(--color-cobalt)',
                display: 'block',
                marginBottom: '16px',
              }}
            >
              ACADEMIC DOSSIER
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Institution */}
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <GraduationCap size={20} color="var(--color-cobalt)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', display: 'block' }}>
                    B.E. in Artificial Intelligence & Machine Learning
                  </strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block' }}>
                    A.J. Institute of Engineering and Technology (AJIET), Mangaluru
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Affiliated with Visvesvaraya Technological University (VTU)
                  </span>
                </div>
              </div>

              {/* CGPA */}
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Award size={20} color="var(--color-verification)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', display: 'block' }}>
                    Academic Standing: 8.7 / 10.0 CGPA
                  </strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    Consistent first-class distinction across computational theory, machine learning, and systems engineering.
                  </span>
                </div>
              </div>

              {/* IBM Certification */}
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <Award size={20} color="var(--color-action)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', display: 'block' }}>
                    IBM Certified in AI Fundamentals
                  </strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block' }}>
                    Issued February 2026 · IBM SkillsBuild
                  </span>
                </div>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <MapPin size={20} color="var(--text-muted)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: '0.9375rem', color: 'var(--text-primary)', display: 'block' }}>
                    Mangaluru, Karnataka, India
                  </strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    Open to on-site and remote engineering internships.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
