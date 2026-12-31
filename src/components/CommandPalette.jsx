import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  FolderGit2,
  Cpu,
  Briefcase,
  User,
  Mail,
  Terminal,
  FileDown,
  Copy,
  ShieldCheck,
  Github,
  X,
  Home,
  Box,
  Film,
} from 'lucide-react';
import { useData } from '../context/DataContext';

export default function CommandPalette({ isOpen, onClose, onOpenTerminal, onCopyEmail, theme, onToggleTheme }) {
  const navigate = useNavigate();
  const { personalInfo, projects } = useData();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const commands = useMemo(() => {
    const navCommands = [
      {
        id: 'nav-home',
        group: 'Pages',
        label: 'Go to Home Page',
        hint: '/',
        icon: Home,
        action: () => {
          navigate('/');
          onClose();
        },
      },
      {
        id: 'nav-work',
        group: 'Pages',
        label: 'Go to All Projects Page',
        hint: '/projects',
        icon: FolderGit2,
        action: () => {
          navigate('/projects');
          onClose();
        },
      },
      {
        id: 'nav-videos',
        group: 'Pages',
        label: 'Go to AI & Video Studio Page',
        hint: '/videos',
        icon: Film,
        action: () => {
          navigate('/videos');
          onClose();
        },
      },
      {
        id: 'nav-capabilities',
        group: 'Pages',
        label: 'Go to Capabilities & QA Page',
        hint: '/capabilities',
        icon: Cpu,
        action: () => {
          navigate('/capabilities');
          onClose();
        },
      },
      {
        id: 'nav-qa-tested',
        group: 'Pages',
        label: 'Go to QA Tested Websites & Apps',
        hint: '/qa',
        icon: ShieldCheck,
        action: () => {
          navigate('/qa');
          onClose();
        },
      },
      {
        id: 'nav-about',
        group: 'Pages',
        label: 'Go to About & Journey Page',
        hint: '/about',
        icon: User,
        action: () => {
          navigate('/about');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'Pages',
        label: 'Go to Contact & Book Call Page',
        hint: '/contact',
        icon: Mail,
        action: () => {
          navigate('/contact');
          onClose();
        },
      },
    ];

    const actionCommands = [
      {
        id: 'act-toggle-theme',
        group: 'Quick Actions',
        label: theme === 'minecraft' ? 'Switch to BF Monochrome Theme' : 'Switch to Minecraft Edition Theme',
        hint: 'Theme',
        icon: Box,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${personalInfo.email})`,
        hint: 'Clipboard',
        icon: Copy,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-cv',
        group: 'Quick Actions',
        label: 'Download Curriculum Vitae (PDF)',
        hint: 'Resume',
        icon: FileDown,
        action: () => {
          const link = document.createElement('a');
          link.href = personalInfo.resumeUrl;
          link.download = personalInfo.resumeDownloadName;
          link.target = '_blank';
          link.click();
          onClose();
        },
      },
      {
        id: 'act-terminal',
        group: 'Quick Actions',
        label: 'Open Developer Shell',
        hint: 'CLI',
        icon: Terminal,
        action: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'External',
        icon: Github,
        action: () => {
          window.open(personalInfo.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectCommands = (projects || []).slice(0, 6).map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.liveUrl ? 'Open Live' : 'View in Work',
      icon: FolderGit2,
      action: () => {
        if (p.liveUrl) {
          window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
        } else {
          navigate('/projects');
        }
        onClose();
      },
    }));

    const all = [...actionCommands, ...navCommands, ...projectCommands];
    if (!query.trim()) return all;
    const q = query.toLowerCase();
    return all.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [query, personalInfo, projects, navigate, onClose, onOpenTerminal, onCopyEmail]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (commands.length ? (prev + 1) % commands.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          commands.length ? (prev - 1 + commands.length) % commands.length : 0
        );
      } else if (e.key === 'Enter' && commands[activeIndex]) {
        e.preventDefault();
        commands[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, commands, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cmdk-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command Palette">
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-row">
          <Search size={16} className="cmdk-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="cmdk-esc-btn" onClick={onClose} aria-label="Close">
            <X size={14} />
            <span>ESC</span>
          </button>
        </div>

        <div className="cmdk-list">
          {commands.length === 0 ? (
            <div className="cmdk-empty">No matching commands found for "{query}"</div>
          ) : (
            commands.map((cmd, idx) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className={`cmdk-item ${idx === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={cmd.action}
                >
                  <div className="cmdk-item-left">
                    <Icon size={15} />
                    <span>{cmd.label}</span>
                  </div>
                  <span className="cmdk-item-hint">{cmd.hint}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
