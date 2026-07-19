import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { careers } from '../data';

function Careers() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Careers"
        title="Join a team building clean-energy projects"
        text="A concise careers page helps the brand feel real, growing, and worth joining."
      />

      <div className="card-grid service-grid">
        {careers.map((role) => (
          <article className="info-card" key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Careers;
