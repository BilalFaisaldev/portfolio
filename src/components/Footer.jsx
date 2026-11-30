import React, { useState, useEffect } from 'react';
import { ArrowUp, Lock } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Footer() {
  const { personalInfo, setIsAdminOpen } = useData();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer>
        <div className="footer-brand-badge">
          <img
            src="./logo-icon-transparent.png"
            alt="BF"
            className="footer-brand-logo"
          />
          <span className="footer-brand-name">
            {personalInfo.initials} <span style={{ color: 'var(--accent2)' }}>( )</span>
          </span>
        </div>
        <p>
          Architected & Engineered by {personalInfo.name} // {personalInfo.primaryTitle}
        </p>
        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.6rem' }}>
          Next.js • Node.js • React • TypeScript • Automated QA • Cloud Systems
        </p>
        <p style={{ fontSize: '0.82rem', color: '#888', marginTop: '0.4rem' }}>
          {personalInfo.copyrightText}
        </p>
        <div style={{ marginTop: '0.8rem' }}>
          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="footer-admin-link"
            title="Open Admin CMS (or press Ctrl+Shift+A)"
          >
            <Lock size={11} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
            ADMIN CMS
          </button>
        </div>
      </footer>

      {showScrollTop && (
        <button
          id="back-to-top"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          title="Back to Top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
