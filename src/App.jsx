import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Videos from './components/Videos';
import Capabilities from './components/Capabilities';
import QAStandards from './components/QAStandards';
import QATestedApps from './components/QATestedApps';
import Journey from './components/Journey';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TerminalModal from './components/Terminal';
import CommandPalette from './components/CommandPalette';
import { centralConfig } from './data/portfolioData';
import { Check, ArrowRight, Calendar } from 'lucide-react';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function HomePage({ onCopyEmail }) {
  return (
    <>
      <Hero onCopyEmail={onCopyEmail} />
      <Marquee />
      <Projects limit={4} />
      <Videos limit={2} />
      <section className="pro-home-cta">
        <div className="pro-home-cta-card">
          <div>
            <span className="pro-section-eyebrow" style={{ marginBottom: '0.4rem' }}>
              READY TO COLLABORATE
            </span>
            <h2 className="pro-home-cta-title">Need a Full Stack Engineer or QA Specialist?</h2>
            <p className="pro-home-cta-desc">
              Explore my technical capabilities or book a free 30-minute discovery call directly.
            </p>
          </div>
          <div className="pro-home-cta-actions">
            <Link to="/capabilities" className="pro-btn-secondary">
              <span>Capabilities &amp; QA</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="pro-btn-primary">
              <Calendar size={15} />
              <span>Book a Call / Contact</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('mbf_theme_mode') === 'minecraft' ? 'minecraft' : 'monochrome';
    } catch {
      return 'monochrome';
    }
  });

  useEffect(() => {
    if (theme === 'minecraft') {
      document.documentElement.setAttribute('data-theme', 'minecraft');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('mbf_theme_mode', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'minecraft' ? 'monochrome' : 'minecraft';
      setToastMsg(next === 'minecraft' ? 'Minecraft Edition Activated!' : 'BF Monochrome Theme Activated!');
      setTimeout(() => setToastMsg(''), 2400);
      return next;
    });
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(centralConfig.EMAIL);
      showToast(`Copied ${centralConfig.EMAIL} to clipboard`);
    } catch {
      window.location.href = `mailto:${centralConfig.EMAIL}`;
    }
  }, [showToast]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <HashRouter>
      <DataProvider>
        <ScrollToTopOnRoute />
        <div className="pro-grid-bg" aria-hidden="true" />
        <div className="pro-spotlight" aria-hidden="true" />
        <Navbar
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenPalette={() => setIsPaletteOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <Routes>
            <Route path="/" element={<HomePage onCopyEmail={handleCopyEmail} />} />
            <Route
              path="/projects"
              element={
                <div className="pro-page-wrap">
                  <Projects />
                </div>
              }
            />
            <Route
              path="/videos"
              element={
                <div className="pro-page-wrap">
                  <Videos />
                </div>
              }
            />
            <Route
              path="/qa"
              element={
                <div className="pro-page-wrap">
                  <QATestedApps />
                </div>
              }
            />
            <Route
              path="/capabilities"
              element={
                <div className="pro-page-wrap">
                  <Capabilities />
                  <QAStandards />
                  <QATestedApps limit={4} />
                </div>
              }
            />
            <Route
              path="/about"
              element={
                <div className="pro-page-wrap">
                  <About />
                  <Journey />
                </div>
              }
            />
            <Route
              path="/contact"
              element={
                <div className="pro-page-wrap">
                  <Contact />
                </div>
              }
            />
            <Route path="*" element={<HomePage onCopyEmail={handleCopyEmail} />} />
          </Routes>
        </main>

        <Footer />

        <TerminalModal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
        />

        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onCopyEmail={handleCopyEmail}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {toastMsg && (
          <div className="pro-toast" role="status" aria-live="polite">
            <Check size={15} />
            <span>{toastMsg}</span>
          </div>
        )}
      </DataProvider>
    </HashRouter>
  );
}
