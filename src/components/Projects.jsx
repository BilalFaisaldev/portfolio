import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ExternalLink, Github, Search, Layers, X, ShieldCheck, Cpu, Target, ArrowRight } from 'lucide-react';

export default function Projects({ limit = null }) {
  const { projects, projectCategories } = useData();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    const list = projects.filter((p) => {
      const matchesCategory =
        activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
    return limit ? list.slice(0, limit) : list;
  }, [projects, activeCategory, searchTerm, limit]);

  return (
    <section id="work" className={limit ? '' : 'pro-page-section'}>
      <h2 className="section-title">
        {limit ? 'Featured' : 'Selected'} <span>Work</span>
      </h2>

      {/* Category Tabs & Search Bar (hidden in compact Home preview) */}
      {!limit && (
        <div className="project-controls">
        <div className="category-tabs">
          {projectCategories.map((cat) => {
            const count =
              cat === 'All'
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div className="search-input-wrap">
          <Search className="search-icon-inside" />
          <input
            type="text"
            placeholder="Search projects or stack..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      )}

      {/* Projects List */}
      <div className="work-grid">
        {filteredProjects.length === 0 ? (
          <div
            style={{
              padding: '3rem',
              textAlign: 'center',
              color: '#888',
              background: 'var(--surface)',
              borderRadius: '20px',
              border: '1px solid var(--border)',
              gridColumn: '1 / -1',
            }}
          >
            No projects found matching "{searchTerm}". Try a different search term or category.
          </div>
        ) : (
          filteredProjects.map((p) => (
            <div className="work-item" key={p.id}>
              <div className="work-content">
                <span className="work-category-badge">{p.category}</span>
                <h3 className="work-title">{p.title}</h3>
                <div className="work-desc">{p.description}</div>

                <div className="work-tech">
                  {p.tech.map((t, i) => (
                    <span className="tech-pill" key={i}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="work-links">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-btn"
                    >
                      <ExternalLink size={15} />
                      Live Platform
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={15} />
                      Source Code
                    </a>
                  )}
                  <button
                    type="button"
                    className="case-study-btn"
                    onClick={() => setSelectedProject(p)}
                  >
                    <Layers size={15} />
                    Case Study
                  </button>
                </div>
              </div>

              <div className="work-metric">
                <span className="metric-val">{p.metric}</span>
                <span className="metric-label">{p.metricLabel}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {limit && projects.length > limit && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
          <Link to="/projects" className="pro-btn-primary">
            <span>View All {projects.length} Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="case-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project Case Study"
        >
          <div className="case-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="case-modal-header">
              <div>
                <span className="work-category-badge" style={{ marginBottom: '0.5rem' }}>
                  {selectedProject.category} · {selectedProject.metric}
                </span>
                <h3 className="case-modal-title">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="case-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <p className="case-modal-summary">{selectedProject.description}</p>

            <div className="case-modal-sections">
              <div className="case-detail-block">
                <div className="case-detail-label">
                  <Target size={15} />
                  <span>Problem &amp; Objective</span>
                </div>
                <p>
                  {selectedProject.caseStudy?.problem ||
                    `Designed to solve real-world workflow bottlenecks with a fast, reliable, and user-centric ${selectedProject.category} solution.`}
                </p>
              </div>

              <div className="case-detail-block">
                <div className="case-detail-label">
                  <Cpu size={15} />
                  <span>System Architecture</span>
                </div>
                <p>
                  {selectedProject.caseStudy?.architecture ||
                    `Engineered using ${selectedProject.tech.join(', ')} with modular components, clean state boundaries, and responsive UI tokens.`}
                </p>
              </div>

              <div className="case-detail-block">
                <div className="case-detail-label">
                  <ShieldCheck size={15} />
                  <span>QA &amp; Verification Strategy</span>
                </div>
                <p>
                  {selectedProject.caseStudy?.qaStrategy ||
                    'Verified across mobile, tablet, and desktop viewports with end-to-end functional flows, zero console errors, and edge-case validation.'}
                </p>
              </div>
            </div>

            <div className="case-modal-stack">
              {selectedProject.tech.map((t, i) => (
                <span className="tech-pill" key={i}>
                  {t}
                </span>
              ))}
            </div>

            <div className="case-modal-footer">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pro-btn-primary"
                >
                  <ExternalLink size={15} />
                  <span>Visit Live Platform</span>
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pro-btn-secondary"
                >
                  <Github size={15} />
                  <span>View Source</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
