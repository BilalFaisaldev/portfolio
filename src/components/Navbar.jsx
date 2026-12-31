import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Terminal, FileDown, Menu, X, Command, Box } from 'lucide-react';

export default function Navbar({ onOpenTerminal, onOpenPalette, theme, onToggleTheme }) {
  const { personalInfo } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);
  const navClass = ({ isActive }) => (isActive ? 'active-nav-link' : '');

  return (
    <nav className="site-navbar">
      <Link to="/" className="logo-badge" onClick={closeMenu}>
        <img
          src="./logo-icon-transparent.png"
          alt="BF Logo"
          className="nav-brand-logo"
        />
        {personalInfo.initials} <span>( )</span>
      </Link>

      {/* Desktop Navigation Links */}
      <div className="nav-links">
        <NavLink to="/" end className={navClass}>
          Home
        </NavLink>
        <NavLink to="/projects" className={navClass}>
          Projects
        </NavLink>
        <NavLink to="/videos" className={navClass}>
          Videos
        </NavLink>
        <NavLink to="/capabilities" className={navClass}>
          Capabilities
        </NavLink>
        <NavLink to="/qa" className={navClass}>
          QA
        </NavLink>
        <NavLink to="/about" className={navClass}>
          About
        </NavLink>
        <NavLink to="/contact" className={navClass}>
          Contact
        </NavLink>

        {/* Theme Switcher: Monochrome <-> Minecraft */}
        <button
          type="button"
          onClick={onToggleTheme}
          className={`nav-theme-btn ${theme === 'minecraft' ? 'is-mc' : ''}`}
          title={theme === 'minecraft' ? 'Switch to BF Monochrome Theme' : 'Switch to Minecraft Theme'}
        >
          <Box size={13} />
          <span>{theme === 'minecraft' ? 'MC ON' : 'MC'}</span>
        </button>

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
          onClick={onToggleTheme}
          className={`nav-theme-btn mobile-shell-btn ${theme === 'minecraft' ? 'is-mc' : ''}`}
          title="Toggle Minecraft Theme"
        >
          <Box size={13} />
        </button>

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
          <NavLink to="/" end className="mobile-nav-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/projects" className="mobile-nav-link" onClick={closeMenu}>
            Projects
          </NavLink>
          <NavLink to="/videos" className="mobile-nav-link" onClick={closeMenu}>
            AI &amp; Videos
          </NavLink>
          <NavLink to="/capabilities" className="mobile-nav-link" onClick={closeMenu}>
            Capabilities &amp; QA
          </NavLink>
          <NavLink to="/qa" className="mobile-nav-link" onClick={closeMenu}>
            Tested Apps (QA Log)
          </NavLink>
          <NavLink to="/about" className="mobile-nav-link" onClick={closeMenu}>
            About &amp; Journey
          </NavLink>
          <NavLink to="/contact" className="mobile-nav-link" onClick={closeMenu}>
            Contact
          </NavLink>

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
