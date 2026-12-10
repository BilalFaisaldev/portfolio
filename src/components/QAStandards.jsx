import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { qaStandards } from '../data/portfolioData';

export default function QAStandards() {
  return (
    <section id="qa-standards">
      <div className="pro-section-eyebrow">
        <ShieldCheck size={14} />
        <span>ENGINEERING &amp; QA PIPELINE</span>
      </div>
      <h2 className="section-title">
        Zero-Regression <span>Delivery</span>
      </h2>

      <div className="qa-grid">
        {qaStandards.map((item) => (
          <div className="qa-card" key={item.step}>
            <div className="qa-card-top">
              <span className="qa-step-num">{item.step}</span>
              <span className="qa-step-badge">{item.badge}</span>
            </div>
            <h3 className="qa-card-title">{item.title}</h3>
            <p className="qa-card-desc">{item.description}</p>
            <ul className="qa-checks-list">
              {item.checks.map((check, i) => (
                <li key={i}>
                  <CheckCircle2 size={14} />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
