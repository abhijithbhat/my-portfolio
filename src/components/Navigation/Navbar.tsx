import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Proof Engine', href: '#proof-engine' },
    { label: 'System Atlas', href: '#system-atlas' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Index', href: '#project-index' },
    { label: 'Practice', href: '#practice' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: isScrolled ? 'rgba(246, 245, 240, 0.94)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid var(--border-fine)' : '1px solid transparent',
        transition: 'all var(--transition-fast)',
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '70px',
          }}
        >
          {/* Brand & Monospace Subtitle */}
          <a
            href="#"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: '0.04em',
                color: 'var(--text-primary)',
              }}
            >
              ABHIJITH M BHAT
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                color: 'var(--text-secondary)',
                letterSpacing: '0.06em',
              }}
            >
              AI/ML SYSTEMS · 8.7 CGPA
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'center',
            }}
            className="desktop-nav-links"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                  transition: 'color var(--transition-fast)',
                }}
                className="nav-link-item"
              >
                {link.label}
              </a>
            ))}

            {/* Quick Status Pill */}
            <a
              href="mailto:abhijithmbhat@gmail.com"
              className="tech-tag green"
              style={{
                fontSize: '0.6875rem',
                padding: '4px 10px',
                cursor: 'pointer',
              }}
            >
              Open to Internships <ArrowUpRight size={12} />
            </a>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              background: 'none',
              border: '1px solid var(--border-fine)',
              padding: '8px',
              cursor: 'pointer',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              background: 'var(--surface-paper)',
              borderBottom: '1px solid var(--border-fine)',
              padding: '24px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.875rem',
                  padding: '8px 16px',
                  color: 'var(--text-primary)',
                  display: 'block',
                }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ padding: '8px 16px' }}>
              <a
                href="mailto:abhijithmbhat@gmail.com"
                className="btn-editorial"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Contact for Internship
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
