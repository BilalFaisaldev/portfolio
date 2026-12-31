import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  ExternalLink,
  Lock,
  ArrowRight,
  ClipboardCheck,
} from 'lucide-react';
import { qaTestedApps, qaCategories } from '../data/qaData';

export default function QATestedApps({ limit = null }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const summary = useMemo(() => {
    const scopeSet = new Set();
    const toolSet = new Set();
    qaTestedApps.forEach((item) => {
      item.testingTypes.forEach((t) => scopeSet.add(t));
      item.tools.forEach((t) => toolSet.add(t));
    });
    return {
      totalApps: qaTestedApps.length,
      livePublic: qaTestedApps.filter((i) => Boolean(i.url)).length,
      testingScopes: scopeSet.size,
      toolsCount: toolSet.size,
    };
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = qaTestedApps.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.testingTypes.some((t) => t.toLowerCase().includes(q)) ||
        item.tools.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, searchTerm, limit]);

  return (
    <section id="qa-tested" className={limit ? '' : 'pro-page-section'}>
      <div className="pro-section-eyebrow">
        <ClipboardCheck size={14} />
        <span>VERIFIED QA &amp; TESTING LOG</span>
      </div>
      <h2 className="section-title">
        Websites &amp; Apps <span>Tested</span>
      </h2>
      <p className="qa-tested-subtitle">
        Real web applications, SaaS platforms, utilities, and client builds where I handled manual QA,
        API verification, Playwright E2E checks, and live production regression audits.
      </p>

      {!limit && (
        <div className="qa-summary-strip">
          <div className="qa-summary-item">
            <span className="qa-summary-val">{summary.totalApps}</span>
            <span className="qa-summary-label">Verified Apps &amp; Sites</span>
          </div>
          <div className="qa-summary-item">
            <span className="qa-summary-val">{summary.livePublic}</span>
            <span className="qa-summary-label">Live Public URLs</span>
          </div>
          <div className="qa-summary-item">
            <span className="qa-summary-val">{summary.testingScopes}</span>
            <span className="qa-summary-label">Testing Disciplines</span>
          </div>
          <div className="qa-summary-item">
            <span className="qa-summary-val">{summary.toolsCount}</span>
            <span className="qa-summary-label">QA Tools &amp; Methods</span>
          </div>
        </div>
      )}

      {!limit && (
        <div className="project-controls">
          <div className="category-tabs">
            {qaCategories.map((cat) => {
              const count =
                cat === 'All'
                  ? qaTestedApps.length
                  : qaTestedApps.filter((a) => a.category === cat).length;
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
              id="qa-search-input"
              name="qa-search"
              type="text"
              aria-label="Search tested websites and apps"
              placeholder="Search sites, tools, or QA..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="qa-tested-grid">
        {filteredApps.length === 0 ? (
          <div className="qa-empty-box">
            No tested websites or apps found matching "{searchTerm}".
          </div>
        ) : (
          filteredApps.map((item) => (
            <article className="qa-tested-card" key={item.id}>
              <div className="qa-tested-top">
                <span className="work-category-badge" style={{ marginBottom: 0 }}>
                  {item.category}
                </span>
                <span className="qa-status-pill">
                  <ShieldCheck size={12} />
                  <span>{item.status}</span>
                </span>
              </div>

              <div className="qa-tested-heading">
                <h3 className="work-title">{item.title}</h3>
                <div className="qa-tested-meta-row">
                  <span>{item.platform}</span>
                  <span className="qa-meta-dot">•</span>
                  <span>{item.role}</span>
                </div>
              </div>

              <p className="work-desc" style={{ marginBottom: '0.25rem' }}>
                {item.summary}
              </p>

              <ul className="qa-checks-list qa-tested-checks">
                {item.checks.map((check, i) => (
                  <li key={i}>
                    <CheckCircle2 size={14} />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>

              <div className="qa-tested-tags">
                {item.testingTypes.map((t, i) => (
                  <span className="tech-pill qa-type-pill" key={`type-${i}`}>
                    {t}
                  </span>
                ))}
                {item.tools.map((tool, i) => (
                  <span className="tech-pill" key={`tool-${i}`}>
                    {tool}
                  </span>
                ))}
              </div>

              <div className="qa-tested-footer">
                <span className="qa-domain-label">{item.domainLabel}</span>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qa-visit-btn"
                  >
                    <span>Visit Site</span>
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <span className="qa-private-pill">
                    <Lock size={12} />
                    <span>Private / NDA</span>
                  </span>
                )}
              </div>
            </article>
          ))
        )}

        {!limit && (
          <div className="qa-tested-card qa-nda-card">
            <div className="qa-nda-inner">
              <div className="qa-nda-icon">
                <ShieldCheck size={22} />
              </div>
              <div className="qa-nda-copy">
                <span className="work-category-badge" style={{ marginBottom: 0 }}>
                  CLIENT &amp; NDA BUILDS
                </span>
                <h3 className="work-title" style={{ marginTop: '0.1rem' }}>
                  Need QA for Your Website or App?
                </h3>
                <p className="work-desc" style={{ marginBottom: 0 }}>
                  Additional private client dashboards and staging builds are tested under NDA. Reach
                  out for a live QA audit, bug report sample, or Playwright regression setup.
                </p>
              </div>
              <Link to="/contact" className="pro-btn-secondary">
                <span>Request QA Audit</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>

      {limit && qaTestedApps.length > limit && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.25rem' }}>
          <Link to="/qa" className="pro-btn-primary">
            <span>View Full QA Testing Log</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </section>
  );
}
