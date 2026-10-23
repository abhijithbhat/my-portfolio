import React from 'react';
import { Mail, Code2, ArrowUp, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const Contact: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer id="contact" className="editorial-section" style={{ borderBottom: 'none', background: 'var(--surface-paper)' }}>
      <div className="site-container">
        {/* Contact Invitation */}
        <div style={{ maxWidth: '780px', marginBottom: '28px' }}>
          <div className="section-index-badge">08 / TRANSMISSION & CONTACT</div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '12px',
            }}
          >
            Let's build something that matters.
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '20px',
            }}
          >
            I'm interested in thoughtful engineering, ambitious AI systems, multi-agent architectures, and opportunities to solve real problems. My inbox is open for remote and on-site internships.
          </p>

          <a
            href="mailto:abhijithmbhat@gmail.com"
            className="btn-editorial"
            style={{ fontSize: '0.875rem', padding: '10px 20px' }}
          >
            <Mail size={15} /> abhijithmbhat@gmail.com <Send size={13} style={{ marginLeft: '4px' }} />
          </a>
        </div>

        {/* Fine Rule */}
        <hr className="fine-line" style={{ marginBottom: '24px' }} />

        {/* Lower Footer Dossier */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '24px',
          }}
        >
          {/* Identity & Status */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <strong style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', letterSpacing: '0.04em' }}>
                ABHIJITH M BHAT
              </strong>
              <span className="tech-tag" style={{ fontSize: '0.6875rem' }}>
                MANGALURU, INDIA
              </span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              THE PROOF ENGINE · RETRIEVAL · REASONING · VERIFICATION · ACTION
            </span>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <a
              href="https://www.linkedin.com/in/abhijithmbhat"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ padding: '8px 14px' }}
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={15} /> LinkedIn
            </a>

            <a
              href="https://github.com/abhijithbhat"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ padding: '8px 14px' }}
              aria-label="GitHub Profile"
            >
              <GithubIcon size={15} /> GitHub
            </a>

            <a
              href="https://leetcode.com/u/abhijith29/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ padding: '8px 14px' }}
              aria-label="LeetCode Profile"
            >
              <Code2 size={15} /> LeetCode
            </a>

            <button
              onClick={scrollToTop}
              className="btn-ghost"
              style={{ padding: '8px 14px' }}
              title="Return to top of page"
              aria-label="Back to top"
            >
              <ArrowUp size={15} /> Top
            </button>
          </div>
        </div>

        {/* Bottom Proof Engine Resolution Signature */}
        <div
          style={{
            marginTop: '36px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>ENGINE STATUS: RESOLVED AND BALANCED. ZERO DISPUTED CLAIMS.</span>
          <span>SYSTEM TIME: {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
