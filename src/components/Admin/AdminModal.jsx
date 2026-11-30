import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import {
  X,
  Lock,
  Unlock,
  FolderGit2,
  User,
  Cpu,
  Milestone,
  BarChart3,
  Mail,
  Download,
  Upload,
  RefreshCw,
  Plus,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Github,
  Check,
  AlertCircle,
  Eye,
  LogOut,
} from 'lucide-react';

export default function AdminModal() {
  const {
    isAdminOpen,
    setIsAdminOpen,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
    personalInfo,
    updatePersonalInfo,
    projects,
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    capabilities,
    addCapability,
    updateCapability,
    deleteCapability,
    journey,
    addJourneyItem,
    updateJourneyItem,
    deleteJourneyItem,
    stats,
    updateStats,
    inquiries,
    deleteInquiry,
    clearAllInquiries,
    resetToDefaults,
    exportBackupJson,
    importBackupJson,
  } = useData();

  const [activeTab, setActiveTab] = useState('projects');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Project Form State
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Full Stack & MERN',
    description: '',
    tech: '',
    metric: '',
    metricLabel: '',
    liveUrl: '',
    githubUrl: '',
  });

  // Profile Form State
  const [profileForm, setProfileForm] = useState({ ...personalInfo });

  // Capability Form State
  const [editingCap, setEditingCap] = useState(null);
  const [capForm, setCapForm] = useState({
    header: '',
    title: '',
    tags: '',
  });

  // Journey Form State
  const [editingJourney, setEditingJourney] = useState(null);
  const [journeyForm, setJourneyForm] = useState({
    year: '',
    role: '',
    company: '',
    description: '',
  });

  // Stats Form State
  const [statsForm, setStatsForm] = useState([...stats]);

  // Status message
  const [statusMsg, setStatusMsg] = useState('');

  const flashMessage = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  if (!isAdminOpen) return null;

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginAdmin(passwordInput)) {
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Incorrect Admin Passcode. Please try again.');
    }
  };

  // Close & reset hash
  const handleClose = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  };

  // Project Submissions
  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const techArray = typeof projectForm.tech === 'string'
      ? projectForm.tech.split(',').map((t) => t.trim()).filter(Boolean)
      : projectForm.tech;

    const payload = {
      ...projectForm,
      tech: techArray,
      liveUrl: projectForm.liveUrl.trim() || null,
      githubUrl: projectForm.githubUrl.trim() || null,
    };

    if (editingProject) {
      updateProject(editingProject.id, payload);
      flashMessage(`Project "${payload.title}" updated successfully!`);
    } else {
      addProject(payload);
      flashMessage(`New project "${payload.title}" added to portfolio!`);
    }

    setEditingProject(null);
    setProjectForm({
      title: '',
      category: 'Full Stack & MERN',
      description: '',
      tech: '',
      metric: '',
      metricLabel: '',
      liveUrl: '',
      githubUrl: '',
    });
  };

  const startEditProject = (proj) => {
    setEditingProject(proj);
    setProjectForm({
      title: proj.title || '',
      category: proj.category || 'Full Stack & MERN',
      description: proj.description || '',
      tech: Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech || '',
      metric: proj.metric || '',
      metricLabel: proj.metricLabel || '',
      liveUrl: proj.liveUrl || '',
      githubUrl: proj.githubUrl || '',
    });
  };

  // Save Profile Info
  const handleSaveProfile = (e) => {
    e.preventDefault();
    updatePersonalInfo(profileForm);
    flashMessage('Personal info & bio updated successfully across the entire site!');
  };

  // Save Stats
  const handleSaveStats = (e) => {
    e.preventDefault();
    updateStats(statsForm);
    flashMessage('Statistics & experience numbers updated successfully!');
  };

  // Save Capability
  const handleSaveCapability = (e) => {
    e.preventDefault();
    const tagArray = typeof capForm.tags === 'string'
      ? capForm.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : capForm.tags;

    const payload = {
      header: capForm.header,
      title: capForm.title,
      tags: tagArray,
    };

    if (editingCap) {
      updateCapability(editingCap.id, payload);
      flashMessage('Capability updated!');
    } else {
      addCapability(payload);
      flashMessage('New capability category added!');
    }
    setEditingCap(null);
    setCapForm({ header: '', title: '', tags: '' });
  };

  // Save Journey
  const handleSaveJourney = (e) => {
    e.preventDefault();
    if (editingJourney !== null) {
      updateJourneyItem(editingJourney, journeyForm);
      flashMessage('Journey milestone updated!');
    } else {
      addJourneyItem(journeyForm);
      flashMessage('New milestone added to career journey!');
    }
    setEditingJourney(null);
    setJourneyForm({ year: '', role: '', company: '', description: '' });
  };

  return (
    <div className="admin-overlay" onClick={handleClose}>
      <div className="admin-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="admin-header">
          <div className="admin-title-wrap">
            <div className="admin-status-dot" />
            <h2 className="admin-title">MBF COMMAND CENTER // ADMIN CMS</h2>
          </div>
          <div className="admin-header-actions">
            {isAdminAuthenticated && (
              <button
                type="button"
                onClick={logoutAdmin}
                className="admin-logout-btn"
                title="Log Out of Admin Panel"
              >
                <LogOut size={14} />
                <span>Lock</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="admin-close-btn"
              aria-label="Close Admin Modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Status Toast */}
        {statusMsg && (
          <div className="admin-toast">
            <Check size={16} />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Lock Screen if not authenticated */}
        {!isAdminAuthenticated ? (
          <div className="admin-auth-screen">
            <div className="admin-lock-card">
              <div className="admin-lock-icon">
                <Lock size={32} />
              </div>
              <h3>Administrator Authentication</h3>
              <p>Enter your master security passcode to access the full portfolio content management system.</p>
              <form onSubmit={handleLogin} className="admin-auth-form">
                <input
                  type="password"
                  className="admin-input-pw"
                  placeholder="Enter Master PIN (Default: mbf2026)"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                  required
                />
                {authError && <div className="admin-auth-error">{authError}</div>}
                <button type="submit" className="admin-btn-primary">
                  <Unlock size={16} />
                  <span>Authenticate & Unlock</span>
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="admin-body">
            {/* Sidebar Navigation */}
            <div className="admin-sidebar">
              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => setActiveTab('projects')}
              >
                <FolderGit2 size={16} />
                <span>Projects ({projects.length})</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => {
                  setProfileForm({ ...personalInfo });
                  setActiveTab('profile');
                }}
              >
                <User size={16} />
                <span>Bio & Personal Info</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'capabilities' ? 'active' : ''}`}
                onClick={() => setActiveTab('capabilities')}
              >
                <Cpu size={16} />
                <span>Skills & Tech ({capabilities.length})</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'journey' ? 'active' : ''}`}
                onClick={() => setActiveTab('journey')}
              >
                <Milestone size={16} />
                <span>Journey Timeline ({journey.length})</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'stats' ? 'active' : ''}`}
                onClick={() => {
                  setStatsForm([...stats]);
                  setActiveTab('stats');
                }}
              >
                <BarChart3 size={16} />
                <span>Stats & Metrics</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'inquiries' ? 'active' : ''}`}
                onClick={() => setActiveTab('inquiries')}
              >
                <Mail size={16} />
                <span>Inquiries ({inquiries.length})</span>
              </button>

              <button
                type="button"
                className={`admin-nav-item ${activeTab === 'sync' ? 'active' : ''}`}
                onClick={() => setActiveTab('sync')}
              >
                <Download size={16} />
                <span>Backup & Live Sync</span>
              </button>
            </div>

            {/* Content Area */}
            <div className="admin-content-area">
              {/* TAB 1: PROJECTS */}
              {activeTab === 'projects' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Manage Production Projects</h3>
                      <p>Add, edit, reorder, or delete any project displayed on the portfolio.</p>
                    </div>
                  </div>

                  {/* Project Form */}
                  <form onSubmit={handleSaveProject} className="admin-card-form">
                    <h4 className="form-subheading">
                      {editingProject ? '✏️ Edit Project' : '➕ Add New Project'}
                    </h4>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Project Title *</label>
                        <input
                          type="text"
                          placeholder="e.g. SyncScope — Client Portal & Scope Protection"
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Category *</label>
                        <select
                          value={projectForm.category}
                          onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                        >
                          <option value="Full Stack & MERN">Full Stack & MERN</option>
                          <option value="AI & Voice">AI & Voice</option>
                          <option value="Utilities & Tools">Utilities & Tools</option>
                          <option value="QA & Arcade">QA & Arcade</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description *</label>
                      <textarea
                        rows="3"
                        placeholder="Detailed project summary, value proposition, and key features..."
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Tech Stack (Comma-separated) *</label>
                      <input
                        type="text"
                        placeholder="Next.js 14, TypeScript, Node.js, Clerk Auth, TailwindCSS"
                        value={projectForm.tech}
                        onChange={(e) => setProjectForm({ ...projectForm, tech: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Metric Title (Top right card badge)</label>
                        <input
                          type="text"
                          placeholder="e.g. B2B SaaS, Wi-Fi Sync, 80% Compression"
                          value={projectForm.metric}
                          onChange={(e) => setProjectForm({ ...projectForm, metric: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>Metric Sublabel</label>
                        <input
                          type="text"
                          placeholder="e.g. Scope Protection, Zero-Config, Asset Optimizer"
                          value={projectForm.metricLabel}
                          onChange={(e) => setProjectForm({ ...projectForm, metricLabel: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Live URL (Leave blank if unlinked)</label>
                        <input
                          type="url"
                          placeholder="https://example.com"
                          value={projectForm.liveUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>GitHub Repository URL (Leave blank if private)</label>
                        <input
                          type="url"
                          placeholder="https://github.com/BilalFaisaldev/..."
                          value={projectForm.githubUrl}
                          onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="admin-btn-primary">
                        {editingProject ? 'Save Changes' : 'Add to Portfolio'}
                      </button>
                      {editingProject && (
                        <button
                          type="button"
                          className="admin-btn-secondary"
                          onClick={() => {
                            setEditingProject(null);
                            setProjectForm({
                              title: '',
                              category: 'Full Stack & MERN',
                              description: '',
                              tech: '',
                              metric: '',
                              metricLabel: '',
                              liveUrl: '',
                              githubUrl: '',
                            });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  {/* Project List */}
                  <div className="admin-list-container">
                    <h4 className="form-subheading">Current Live Projects ({projects.length})</h4>
                    {projects.map((p, idx) => (
                      <div className="admin-list-item" key={p.id}>
                        <div className="item-order-controls">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveProject(idx, -1)}
                            title="Move Up"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <span className="order-number">#{idx + 1}</span>
                          <button
                            type="button"
                            disabled={idx === projects.length - 1}
                            onClick={() => moveProject(idx, 1)}
                            title="Move Down"
                          >
                            <ArrowDown size={14} />
                          </button>
                        </div>

                        <div className="item-details">
                          <div className="item-top-row">
                            <span className="item-badge">{p.category}</span>
                            {p.metric && <span className="item-metric">{p.metric} // {p.metricLabel}</span>}
                          </div>
                          <h4 className="item-title">{p.title}</h4>
                          <p className="item-desc">{p.description}</p>
                          <div className="item-tags">
                            {Array.isArray(p.tech) && p.tech.map((t, i) => (
                              <span key={i} className="mini-tag">{t}</span>
                            ))}
                          </div>
                          <div className="item-links">
                            {p.liveUrl && (
                              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="mini-link live">
                                <ExternalLink size={12} /> Live Link
                              </a>
                            )}
                            {p.githubUrl && (
                              <a href={p.githubUrl} target="_blank" rel="noreferrer" className="mini-link code">
                                <Github size={12} /> Source Code
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="item-actions">
                          <button
                            type="button"
                            className="item-btn edit"
                            onClick={() => startEditProject(p)}
                            title="Edit Project"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            type="button"
                            className="item-btn delete"
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete "${p.title}"?`)) {
                                deleteProject(p.id);
                                flashMessage(`Deleted "${p.title}"`);
                              }
                            }}
                            title="Delete Project"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: PROFILE & PERSONAL INFO */}
              {activeTab === 'profile' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Bio & Personal Information</h3>
                      <p>Update canonical name, roles, contact methods, social profiles, and bio text.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveProfile} className="admin-card-form">
                    <div className="form-grid-3">
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          value={profileForm.name || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>First Name</label>
                        <input
                          type="text"
                          value={profileForm.firstName || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Last Name</label>
                        <input
                          type="text"
                          value={profileForm.lastName || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Primary Title *</label>
                        <input
                          type="text"
                          value={profileForm.primaryTitle || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, primaryTitle: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Secondary Title *</label>
                        <input
                          type="text"
                          value={profileForm.secondaryTitle || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, secondaryTitle: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Hero Tagline *</label>
                      <textarea
                        rows="2"
                        value={profileForm.tagline || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-grid-3">
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          value={profileForm.email || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>WhatsApp Phone Number *</label>
                        <input
                          type="text"
                          value={profileForm.phone || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Location *</label>
                        <input
                          type="text"
                          value={profileForm.location || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>GitHub Profile URL</label>
                        <input
                          type="url"
                          value={profileForm.githubUrl || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Instagram Profile URL</label>
                        <input
                          type="url"
                          value={profileForm.instagramUrl || ''}
                          onChange={(e) => setProfileForm({ ...profileForm, instagramUrl: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="admin-btn-primary">
                        Save Personal Information
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 3: SKILLS & CAPABILITIES */}
              {activeTab === 'capabilities' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Skills & Technical Capabilities</h3>
                      <p>Manage the four core capability columns displayed in the Capabilities section.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveCapability} className="admin-card-form">
                    <h4 className="form-subheading">
                      {editingCap ? '✏️ Edit Skill Category' : '➕ Add Skill Category'}
                    </h4>

                    <div className="form-grid-2">
                      <div className="form-group">
                        <label>Header Tag (e.g. "01 // Front-End & Modern UI")</label>
                        <input
                          type="text"
                          value={capForm.header}
                          onChange={(e) => setCapForm({ ...capForm, header: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Subtitle / Headline</label>
                        <input
                          type="text"
                          value={capForm.title}
                          onChange={(e) => setCapForm({ ...capForm, title: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Tech Skills / Tags (Comma-separated)</label>
                      <input
                        type="text"
                        placeholder="React 18, Next.js 14, TypeScript, TailwindCSS, Vite"
                        value={capForm.tags}
                        onChange={(e) => setCapForm({ ...capForm, tags: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="admin-btn-primary">
                        {editingCap ? 'Save Changes' : 'Add Category'}
                      </button>
                      {editingCap && (
                        <button
                          type="button"
                          className="admin-btn-secondary"
                          onClick={() => {
                            setEditingCap(null);
                            setCapForm({ header: '', title: '', tags: '' });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="admin-list-container">
                    {capabilities.map((c) => (
                      <div className="admin-list-item" key={c.id}>
                        <div className="item-details">
                          <span className="item-badge">{c.header}</span>
                          <h4 className="item-title">{c.title}</h4>
                          <div className="item-tags">
                            {c.tags.map((t, idx) => (
                              <span key={idx} className="mini-tag">{t}</span>
                            ))}
                          </div>
                        </div>
                        <div className="item-actions">
                          <button
                            type="button"
                            className="item-btn edit"
                            onClick={() => {
                              setEditingCap(c);
                              setCapForm({
                                header: c.header,
                                title: c.title,
                                tags: c.tags.join(', '),
                              });
                            }}
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            type="button"
                            className="item-btn delete"
                            onClick={() => {
                              if (window.confirm(`Delete category "${c.header}"?`)) {
                                deleteCapability(c.id);
                                flashMessage(`Deleted "${c.header}"`);
                              }
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: JOURNEY */}
              {activeTab === 'journey' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Career Journey Timeline</h3>
                      <p>Manage the professional milestones displayed in the Journey section.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveJourney} className="admin-card-form">
                    <h4 className="form-subheading">
                      {editingJourney !== null ? '✏️ Edit Milestone' : '➕ Add Milestone'}
                    </h4>

                    <div className="form-grid-3">
                      <div className="form-group">
                        <label>Period / Year (e.g. DEC 2025 — PRES)</label>
                        <input
                          type="text"
                          value={journeyForm.year}
                          onChange={(e) => setJourneyForm({ ...journeyForm, year: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Role</label>
                        <input
                          type="text"
                          value={journeyForm.role}
                          onChange={(e) => setJourneyForm({ ...journeyForm, role: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Company / Organization</label>
                        <input
                          type="text"
                          value={journeyForm.company}
                          onChange={(e) => setJourneyForm({ ...journeyForm, company: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        rows="2"
                        value={journeyForm.description}
                        onChange={(e) => setJourneyForm({ ...journeyForm, description: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="admin-btn-primary">
                        {editingJourney !== null ? 'Save Changes' : 'Add Milestone'}
                      </button>
                      {editingJourney !== null && (
                        <button
                          type="button"
                          className="admin-btn-secondary"
                          onClick={() => {
                            setEditingJourney(null);
                            setJourneyForm({ year: '', role: '', company: '', description: '' });
                          }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="admin-list-container">
                    {journey.map((j, idx) => (
                      <div className="admin-list-item" key={idx}>
                        <div className="item-details">
                          <span className="item-badge">{j.year}</span>
                          <h4 className="item-title">{j.role} // <span style={{ color: 'var(--accent2)' }}>{j.company}</span></h4>
                          <p className="item-desc">{j.description}</p>
                        </div>
                        <div className="item-actions">
                          <button
                            type="button"
                            className="item-btn edit"
                            onClick={() => {
                              setEditingJourney(idx);
                              setJourneyForm({ ...j });
                            }}
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            type="button"
                            className="item-btn delete"
                            onClick={() => {
                              if (window.confirm(`Delete milestone "${j.role}"?`)) {
                                deleteJourneyItem(idx);
                                flashMessage('Milestone deleted');
                              }
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: STATS */}
              {activeTab === 'stats' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Statistics & Metrics</h3>
                      <p>Modify the highlight numbers displayed in the Hero and About sections.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveStats} className="admin-card-form">
                    {statsForm.map((s, idx) => (
                      <div className="form-grid-2" key={idx} style={{ marginBottom: '1.2rem' }}>
                        <div className="form-group">
                          <label>Stat #{idx + 1} Value</label>
                          <input
                            type="text"
                            value={s.value}
                            onChange={(e) => {
                              const newS = [...statsForm];
                              newS[idx] = { ...newS[idx], value: e.target.value };
                              setStatsForm(newS);
                            }}
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Stat #{idx + 1} Label</label>
                          <input
                            type="text"
                            value={s.label}
                            onChange={(e) => {
                              const newS = [...statsForm];
                              newS[idx] = { ...newS[idx], label: e.target.value };
                              setStatsForm(newS);
                            }}
                            required
                          />
                        </div>
                      </div>
                    ))}

                    <div className="form-actions">
                      <button type="submit" className="admin-btn-primary">
                        Save Statistics
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 6: INQUIRIES */}
              {activeTab === 'inquiries' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Contact Inquiries</h3>
                      <p>View messages submitted by visitors through the on-site contact form.</p>
                    </div>
                    {inquiries.length > 0 && (
                      <button
                        type="button"
                        className="admin-btn-secondary"
                        onClick={() => {
                          if (window.confirm('Clear all inquiries?')) {
                            clearAllInquiries();
                            flashMessage('All inquiries cleared');
                          }
                        }}
                      >
                        <Trash2 size={14} /> Clear All
                      </button>
                    )}
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="admin-empty-state">
                      <Mail size={40} opacity={0.4} />
                      <p>No client inquiries received yet.</p>
                    </div>
                  ) : (
                    <div className="admin-list-container">
                      {inquiries.map((inq) => (
                        <div className="admin-list-item" key={inq.id}>
                          <div className="item-details">
                            <div className="item-top-row">
                              <span className="item-badge">{inq.name}</span>
                              <span className="item-metric">{new Date(inq.receivedAt).toLocaleString()}</span>
                            </div>
                            <h4 className="item-title">Email: <a href={`mailto:${inq.email}`}>{inq.email}</a></h4>
                            <p className="item-desc" style={{ whiteSpace: 'pre-wrap', marginTop: '0.5rem' }}>
                              {inq.message}
                            </p>
                          </div>
                          <div className="item-actions">
                            <button
                              type="button"
                              className="item-btn delete"
                              onClick={() => deleteInquiry(inq.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 7: BACKUP & SYNC */}
              {activeTab === 'sync' && (
                <div className="admin-tab-pane">
                  <div className="admin-pane-header">
                    <div>
                      <h3>Backup, Restore & Live Export</h3>
                      <p>Export your updated portfolio data, restore from backup, or reset to factory defaults.</p>
                    </div>
                  </div>

                  <div className="admin-card-form">
                    <h4 className="form-subheading">1-Click JSON Backup</h4>
                    <p style={{ color: '#888', fontSize: '0.88rem', marginBottom: '1.2rem' }}>
                      Download the complete current state of your portfolio (all projects, personal bio, skills, and timeline) as a standalone JSON file.
                    </p>
                    <button
                      type="button"
                      className="admin-btn-primary"
                      onClick={exportBackupJson}
                    >
                      <Download size={16} />
                      <span>Download Portfolio Backup (.json)</span>
                    </button>
                  </div>

                  <div className="admin-card-form" style={{ marginTop: '1.5rem' }}>
                    <h4 className="form-subheading">Restore from Backup</h4>
                    <p style={{ color: '#888', fontSize: '0.88rem', marginBottom: '1.2rem' }}>
                      Upload a previously exported JSON file to restore all content instantly.
                    </p>
                    <input
                      type="file"
                      accept=".json"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const res = importBackupJson(event.target.result);
                            if (res.success) {
                              flashMessage('Backup restored successfully!');
                            } else {
                              alert('Error restoring backup: ' + res.error);
                            }
                          };
                          reader.readAsText(file);
                        }
                      }}
                      className="admin-file-input"
                    />
                  </div>

                  <div className="admin-card-form" style={{ marginTop: '1.5rem', borderColor: 'rgba(255, 42, 95, 0.3)' }}>
                    <h4 className="form-subheading" style={{ color: '#ff2a5f' }}>Reset to Factory Defaults</h4>
                    <p style={{ color: '#888', fontSize: '0.88rem', marginBottom: '1.2rem' }}>
                      Clears browser-saved modifications and reverts the site to the original verified production source code.
                    </p>
                    <button
                      type="button"
                      className="admin-btn-secondary danger"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to revert all custom edits and reset to factory defaults?')) {
                          resetToDefaults();
                          flashMessage('Reset to factory defaults successfully!');
                        }
                      }}
                    >
                      <RefreshCw size={16} />
                      <span>Reset to Factory Defaults</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
