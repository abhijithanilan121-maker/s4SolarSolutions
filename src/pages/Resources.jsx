import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { resources } from '../data';

function Resources() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Resources"
        title="Helpful content for buyers who want clarity"
        text="The reference sites invest heavily in education; this version keeps the same energy with a cleaner structure."
      />

      <div className="card-grid service-grid">
        {resources.map((item) => (
          <article className="info-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Resources;
