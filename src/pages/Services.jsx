import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { services, trustBadges } from '../data';

function Services() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Services"
        title="A complete solar service stack"
        text="From rooftop solar EPC to long-term maintenance, the service structure is organized to help visitors quickly understand what the company delivers and how the work is handled."
      />

      <section className="trust-strip" aria-label="Service trust badges">
        {trustBadges.slice(0, 6).map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </section>

      <div className="card-grid service-grid">
        {services.map((service) => (
          <article className="info-card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
