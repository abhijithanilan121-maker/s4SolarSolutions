import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data';

function Testimonials() {
  return (
    <section className="content-page">
      <SectionHeading
        eyebrow="Testimonials"
        title="Social proof that supports the sale"
        text="These testimonial cards keep the page focused while still feeling premium and easy to scan."
      />
      <div className="card-grid testimonial-grid">
        {testimonials.map((item) => (
          <article className="quote-card" key={item.name}>
            <p>{item.quote}</p>
            <strong>{item.name}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
