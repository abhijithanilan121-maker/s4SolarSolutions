import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { locations, siteConfig } from '../data';

function Locations() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Locations"
        title="Service coverage across key regions"
        text="Use this page to reinforce local presence and build confidence in the company's operational reach."
      />

      <div className="location-grid">
        {locations.map((location) => (
          <article className="location-card" key={location}>
            <strong>{location}</strong>
            <p>Consultation, installation, and support availability.</p>
          </article>
        ))}
      </div>

      <article className="copy-card accent-card">
        <h3>Office details</h3>
        <p>{siteConfig.address}</p>
        <p>
          {siteConfig.phone} · {siteConfig.email}
        </p>
      </article>
    </section>
  );
}

export default Locations;
