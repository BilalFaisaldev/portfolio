import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Terminal, FileDown, Menu, X, Command } from 'lucide-react';

const NAV_SECTIONS = ['work', 'capabilities', 'qa-standards', 'journey', 'about', 'contact'];

export default function Navbar({ onOpenTerminal, onOpenPalette }) {
  const { personalInfo } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="site-navbar">
      <a href="#home" className="logo-badge" onClick={closeMenu}>
        <img
          src="./logo-icon-transparent.png"
          alt="BF Logo"
          className="nav-brand-logo"
        />
        {personalInfo.initials} <span>( )</span>
      </a>

      {/* Desktop Navigation Links */}
      <div className="nav-links">
        <a href="#work" className={activeSection === 'work' ? 'active-nav-link' : ''}>
          Work
        </a>
        <a href="#capabilities" className={activeSection === 'capabilities' ? 'active-nav-link' : ''}>
          Capabilities
        </a>
        <a href="#qa-standards" className={activeSection === 'qa-standards' ? 'active-nav-link' : ''}>
          QA
        </a>
        <a href="#journey" className={activeSection === 'journey' ? 'active-nav-link' : ''}>
          Journey
        </a>
        <a href="#about" className={activeSection === 'about' ? 'active-nav-link' : ''}>
          About
        </a>
        <a href="#contact" className={activeSection === 'contact' ? 'active-nav-link' : ''}>
          Contact
        </a>

        {/* Command Palette Trigger */}
        <button
          type="button"
          onClick={onOpenPalette}
          className="nav-cmdk-btn"
          title="Open Command Palette (Ctrl+K)"
        >
          <Command size={13} />
          <span>K</span>
        </button>

        {/* Developer Terminal Toggle */}
        <button
          type="button"
          onClick={onOpenTerminal}
          className="nav-terminal-btn"
          title="Open Developer Shell"
        >
          <Terminal size={14} />
          <span>SHELL</span>
        </button>

        {/* Resume CV Download Button */}
        <a
          href={personalInfo.resumeUrl}
          download={personalInfo.resumeDownloadName}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cv-btn"
          title="Download Curriculum Vitae"
        >
          <FileDown size={14} />
          <span>CV</span>
        </a>
      </div>

      {/* Mobile Actions */}
      <div className="mobile-nav-actions">
        <button
          type="button"
          onClick={onOpenPalette}
          className="nav-cmdk-btn mobile-shell-btn"
          title="Open Command Palette"
        >
          <Command size={13} />
        </button>

        <button
          type="button"
          onClick={onOpenTerminal}
          className="nav-terminal-btn mobile-shell-btn"
          title="Open Developer Shell"
        >
          <Terminal size={14} />
        </button>

        <button
          type="button"
          className="mobile-hamburger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-menu">
          <a href="#work" className="mobile-nav-link" onClick={closeMenu}>
            Work
          </a>
          <a href="#capabilities" className="mobile-nav-link" onClick={closeMenu}>
            Capabilities
          </a>
          <a href="#qa-standards" className="mobile-nav-link" onClick={closeMenu}>
            QA &amp; Delivery
          </a>
          <a href="#journey" className="mobile-nav-link" onClick={closeMenu}>
            Journey
          </a>
          <a href="#about" className="mobile-nav-link" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
            Contact
          </a>

          <div className="mobile-drawer-footer">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
              className="submit-btn"
              style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }}
              onClick={closeMenu}
            >
              <FileDown size={16} />
              <span>Download CV</span>
            </a>

            <div className="mobile-drawer-socials">
              <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={personalInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              {personalInfo.instagramUrl && (
                <a href={personalInfo.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
