import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  centralConfig,
  personalInfo as defaultPersonalInfo,
  stats as defaultStats,
  projects as defaultProjects,
  projectCategories as defaultCategories,
  capabilities as defaultCapabilities,
  journey as defaultJourney,
} from '../data/portfolioData';

const DataContext = createContext(null);

const STORAGE_KEY = 'mbf_portfolio_custom_data_v1';
const INQUIRIES_KEY = 'mbf_portfolio_inquiries_v1';
const ADMIN_AUTH_KEY = 'mbf_admin_auth_session';

export function DataProvider({ children }) {
  // Load saved state or fall back to defaults from portfolioData.js
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          personalInfo: { ...defaultPersonalInfo, ...parsed.personalInfo },
          stats: parsed.stats || defaultStats,
          projects: parsed.projects || defaultProjects,
          projectCategories: parsed.projectCategories || defaultCategories,
          capabilities: parsed.capabilities || defaultCapabilities,
          journey: parsed.journey || defaultJourney,
        };
      }
    } catch (e) {
      console.warn('Could not load custom data from localStorage:', e);
    }
    return {
      personalInfo: defaultPersonalInfo,
      stats: defaultStats,
      projects: defaultProjects,
      projectCategories: defaultCategories,
      capabilities: defaultCapabilities,
      journey: defaultJourney,
    };
  });

  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Keep project count synced in stats automatically if desired
  useEffect(() => {
    setData((prev) => {
      const count = prev.projects.length.toString();
      const currentStats = prev.stats || [];
      const updatedStats = currentStats.map((s) =>
        s.label.toLowerCase().includes('project')
          ? { ...s, value: count }
          : s
      );
      return { ...prev, stats: updatedStats };
    });
  }, [data.projects.length]);

  // Persist data whenever it changes
  const persist = (newData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error('Error saving data to localStorage:', e);
    }
  };

  // Auth actions
  const loginAdmin = (password) => {
    // Default master password: mbf2026 or bilal2026
    if (password === 'mbf2026' || password === 'bilal2026' || password === 'admin') {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } catch {}
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {}
  };

  // Check URL hash on load for #admin
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Keyboard shortcut Ctrl+Shift+A for opening Admin
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Project Mutations
  const addProject = (project) => {
    const newProject = {
      ...project,
      id: project.id || `proj-${Date.now()}`,
      featured: project.featured !== undefined ? project.featured : true,
    };
    const updatedProjects = [newProject, ...data.projects];
    persist({ ...data, projects: updatedProjects });
  };

  const updateProject = (id, updatedFields) => {
    const updatedProjects = data.projects.map((p) =>
      p.id === id ? { ...p, ...updatedFields } : p
    );
    persist({ ...data, projects: updatedProjects });
  };

  const deleteProject = (id) => {
    const updatedProjects = data.projects.filter((p) => p.id !== id);
    persist({ ...data, projects: updatedProjects });
  };

  const moveProject = (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= data.projects.length) return;
    const newProjects = [...data.projects];
    const [moved] = newProjects.splice(index, 1);
    newProjects.splice(newIdx, 0, moved);
    persist({ ...data, projects: newProjects });
  };

  // Personal Info Mutations
  const updatePersonalInfo = (updated) => {
    persist({
      ...data,
      personalInfo: { ...data.personalInfo, ...updated },
    });
  };

  // Stats Mutations
  const updateStats = (newStats) => {
    persist({ ...data, stats: newStats });
  };

  // Capabilities Mutations
  const addCapability = (capability) => {
    const newCap = {
      ...capability,
      id: capability.id || `cap-${Date.now()}`,
      tags: capability.tags || [],
    };
    persist({ ...data, capabilities: [...data.capabilities, newCap] });
  };

  const updateCapability = (id, updated) => {
    const newCaps = data.capabilities.map((c) =>
      c.id === id ? { ...c, ...updated } : c
    );
    persist({ ...data, capabilities: newCaps });
  };

  const deleteCapability = (id) => {
    const newCaps = data.capabilities.filter((c) => c.id !== id);
    persist({ ...data, capabilities: newCaps });
  };

  // Journey Mutations
  const addJourneyItem = (item) => {
    persist({ ...data, journey: [item, ...data.journey] });
  };

  const updateJourneyItem = (index, updated) => {
    const newJourney = [...data.journey];
    newJourney[index] = { ...newJourney[index], ...updated };
    persist({ ...data, journey: newJourney });
  };

  const deleteJourneyItem = (index) => {
    const newJourney = data.journey.filter((_, i) => i !== index);
    persist({ ...data, journey: newJourney });
  };

  // Inquiries (Contact messages)
  const addInquiry = (inquiry) => {
    const newInquiry = {
      id: Date.now().toString(),
      ...inquiry,
      receivedAt: new Date().toISOString(),
    };
    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
    } catch {}
  };

  const deleteInquiry = (id) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiries(updated);
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
    } catch {}
  };

  const clearAllInquiries = () => {
    setInquiries([]);
    try {
      localStorage.removeItem(INQUIRIES_KEY);
    } catch {}
  };

  // Backup / Reset / Import
  const resetToDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setData({
      personalInfo: defaultPersonalInfo,
      stats: defaultStats,
      projects: defaultProjects,
      projectCategories: defaultCategories,
      capabilities: defaultCapabilities,
      journey: defaultJourney,
    });
  };

  const exportBackupJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importBackupJson = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.projects && parsed.personalInfo) {
        persist(parsed);
        return { success: true };
      }
      return { success: false, error: 'Invalid JSON schema: missing projects or personalInfo' };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const value = {
    // Data
    personalInfo: data.personalInfo,
    stats: data.stats,
    projects: data.projects,
    projectCategories: data.projectCategories,
    capabilities: data.capabilities,
    journey: data.journey,
    inquiries,

    // Admin UI State
    isAdminOpen,
    setIsAdminOpen,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,

    // Mutations
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    updatePersonalInfo,
    updateStats,
    addCapability,
    updateCapability,
    deleteCapability,
    addJourneyItem,
    updateJourneyItem,
    deleteJourneyItem,
    addInquiry,
    deleteInquiry,
    clearAllInquiries,

    // Backup & Sync
    resetToDefaults,
    exportBackupJson,
    importBackupJson,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
