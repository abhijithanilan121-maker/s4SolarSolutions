import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { siteConfig, stats, trustBadges, whyChoose, locations } from '../data';

function About() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="About"
        title="A corporate solar partner for long-term projects"
        text="The company profile is positioned around trust, technical discipline, and clear delivery, similar to the strongest reference solar websites but with a cleaner presentation."
      />

      <div className="split-section">
        <article className="copy-card">
          <h3>{siteConfig.name}</h3>
          <p>
            We focus on rooftop solar EPC, system design, installation, and maintenance for residential, commercial,
            and industrial customers.
          </p>
          <p>
            Our approach is practical and transparent: survey the site, size the system correctly, use quality
            components, complete the installation safely, and stay available after commissioning.
          </p>
        </article>
        <aside className="copy-card accent-card">
          <h3>What customers can expect</h3>
          <ul className="check-list">
            {whyChoose.slice(0, 6).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="stats-grid content-section">
        {stats.map((item) => (
          <article className="stat-card" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>

      <div className="split-section">
        <article className="copy-card accent-card">
          <h3>Delivery principles</h3>
          <ul className="check-list">
            <li>Proposal-led planning and clear scope definition</li>
            <li>Quality-focused procurement and installation</li>
            <li>Safety checks, commissioning, and handover support</li>
            <li>Responsive maintenance and warranty assistance</li>
          </ul>
        </article>
        <article className="copy-card">
          <h3>Service coverage</h3>
          <p>
            We support customers across multiple locations and project types, with a service model built for both new
            installations and long-term upkeep.
          </p>
          <p>{locations.slice(0, 6).join(' | ')}</p>
        </article>
      </div>

      <section className="trust-strip" aria-label="Trust badges">
        {trustBadges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </section>
    </section>
  );
}

export default About;
