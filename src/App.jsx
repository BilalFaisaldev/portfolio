import React, { useState, useEffect, useCallback } from 'react';
import { DataProvider } from './context/DataContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import QAStandards from './components/QAStandards';
import Journey from './components/Journey';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TerminalModal from './components/Terminal';
import CommandPalette from './components/CommandPalette';
import AdminModal from './components/Admin/AdminModal';
import { centralConfig } from './data/portfolioData';
import { Check } from 'lucide-react';

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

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
    <DataProvider>
      <div className="pro-grid-bg" aria-hidden="true" />
      <div className="pro-spotlight" aria-hidden="true" />
      <Navbar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenPalette={() => setIsPaletteOpen(true)}
      />

      <main>
        <Hero onCopyEmail={handleCopyEmail} />
        <Marquee />
        <Projects />
        <Capabilities />
        <QAStandards />
        <Journey />
        <About />
        <Contact />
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
      />

      <AdminModal />

      {toastMsg && (
        <div className="pro-toast" role="status" aria-live="polite">
          <Check size={15} />
          <span>{toastMsg}</span>
        </div>
      )}
    </DataProvider>
  );
}
