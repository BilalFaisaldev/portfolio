import React from 'react';
import { useData } from '../context/DataContext';
import { Github, Phone, Copy, MapPin, FileText, Instagram } from 'lucide-react';

export default function Hero({ onCopyEmail }) {
  const { personalInfo, stats } = useData();
  return (
    <section className="hero pro-hero" id="home">
      <div className="pro-status-pill">
        <span className="pro-status-dot" />
        <span>Available for Full Stack &amp; QA Engineering</span>
      </div>

      <h1 className="pro-hero-title">
        {personalInfo.firstName} {personalInfo.lastName}
      </h1>

      <div className="pro-hero-subtitle">
        <strong>{personalInfo.primaryTitle}</strong>
        <span aria-hidden="true">·</span>
        <span>{personalInfo.secondaryTitle}</span>
      </div>

      <p className="pro-hero-tagline">{personalInfo.tagline}</p>

      <div className="pro-hero-actions">
        <a
          className="pro-btn-primary"
          href={personalInfo.resumeUrl}
          download={personalInfo.resumeDownloadName}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileText size={16} />
          <span>Download CV</span>
        </a>

        <a
          className="pro-btn-secondary"
          href={personalInfo.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={15} />
          <span>GitHub</span>
        </a>

        <a
          className="pro-btn-secondary"
          href={personalInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Phone size={15} />
          <span>WhatsApp</span>
        </a>

        {personalInfo.instagramUrl && (
          <a
            className="pro-btn-secondary"
            href={personalInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={15} />
            <span>Instagram</span>
          </a>
        )}

        <button type="button" className="pro-btn-secondary pro-copy-btn" onClick={onCopyEmail}>
          <Copy size={15} />
          <span>Copy Email</span>
        </button>

        <span className="pro-location-chip">
          <MapPin size={14} />
          <span>{personalInfo.location}</span>
        </span>
      </div>

      <div className="stats-banner">
        {stats.map((s, idx) => (
          <div className="stat-item" key={idx}>
            <h4>{s.value}</h4>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
