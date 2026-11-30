import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function About() {
  const { personalInfo, stats } = useData();
  const [photoLoaded, setPhotoLoaded] = useState(false);

  return (
    <section id="about">
      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-content">
        <figure className="about-photo">
          {personalInfo.photo ? (
            <img
              src={personalInfo.photo}
              alt={personalInfo.name}
              style={{
                display: photoLoaded ? 'block' : 'none',
                width: '100%',
                aspectRatio: '4 / 5',
                objectFit: 'cover',
                borderRadius: '20px',
                border: '1px solid var(--border)',
              }}
              onLoad={() => setPhotoLoaded(true)}
              onError={() => setPhotoLoaded(false)}
            />
          ) : null}

          {(!photoLoaded || !personalInfo.photo) && (
            <div className="avatar-card">
              <div className="avatar-badge">
                <img
                  src="./logo-icon-transparent.png"
                  alt={personalInfo.name}
                  className="avatar-logo-emblem"
                />
              </div>
              <div className="avatar-name">{personalInfo.name}</div>
              <div className="avatar-role">Full Stack & QA Lead</div>
            </div>
          )}

          <figcaption>
            {personalInfo.name} // {personalInfo.location}
          </figcaption>
        </figure>

        <div className="about-info">
          <div className="about-text">
            <span className="highlight">
              Zero-Defect Engineering & High-Performance Web Architectures
            </span>
            <p>
              I am a Full Stack Engineer and QA Automation Specialist based in Karachi,
              Pakistan, available for remote collaborations worldwide. I bridge the gap
              between creative, fluid frontend experiences and bulletproof, high-performance
              backend architectures.
            </p>
            <p>
              With commercial development experience across Next.js 14, Node.js,
              TypeScript, PHP, Laravel, and databases, I build production systems with automated
              QA testing pipelines (Playwright & Jest) to guarantee robust reliability and
              zero-regression deployments.
            </p>
          </div>

          <div className="stats-banner" style={{ marginTop: '3.5rem' }}>
            {stats.map((s, idx) => (
              <div className="stat-item" key={idx}>
                <h4>{s.value}</h4>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
